// "Ask our AI": a small chat in the bottom-right corner of every page. The visitor asks
// anything about Within24 and the backend's AI answers (houndly-backend POST /public/ask), with
// no email. Answers and questions are shown as text, never as HTML. The conversation token is
// held in memory only: nothing is kept in the browser, and a reload starts over.
// Phone (< 48rem): the chat opens full screen.

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { track } from '../../lib/analytics';
import { AskError, OPEN_CRA_CHECK, chatLocale, httpAskApi, type AskApi } from '../../lib/ask/api';
import { pagePath } from '../../lib/cra-check/api';
import { loadTurnstile } from '../../lib/turnstile';
import { LANGUAGE_KEY } from '../../scripts/language';
import { t } from '../../i18n';
import type { UiStrings } from '../../i18n/en';
import { htmlLang, type Locale } from '../../i18n/config';
import './ask-chat.css';

type Strings = UiStrings['askChat'];

interface Message {
  from: 'you' | 'ai';
  text: string;
}

interface Props {
  /** Backend origin, e.g. https://api.within24.app. */
  apiOrigin: string;
  turnstileSiteKey?: string | undefined;
  /** Language of the page. On English pages the chat follows the browser's language. */
  locale?: Locale;
  /** The CRA check chat is on this page: the CRA suggestion opens it instead of asking. */
  craCheck?: boolean;
  /** For tests. */
  api?: AskApi;
  /** For tests: the browser's languages and the language picked in the switcher. */
  browser?: { languages: readonly string[]; stored: string | null };
}

/** The longest question the backend accepts. */
const MAX_QUESTION = 500;
/** The character count shows from here on. */
const COUNT_FROM = 400;
/** The daily limit shows once a visitor has this many questions left. */
const SHOW_LEFT_FROM = 3;

/** Wait briefly for the Turnstile token; go on without it if it does not arrive. */
async function waitForToken(get: () => string, ms = 5000): Promise<string> {
  const started = Date.now();
  while (!get() && Date.now() - started < ms) {
    await new Promise((r) => setTimeout(r, 100));
  }
  return get();
}

function errorText(e: unknown, s: Strings): string {
  const status = e instanceof AskError ? e.status : -1;
  if (status === 0) return s.errors.network;
  if (status === 403) return s.errors.robot;
  if (status === 409) return s.errors.full;
  if (status === 422) return s.errors.empty;
  if (status === 429) return s.errors.tooMany;
  return s.errors.unavailable;
}

function fill(text: string, values: Record<string, number>): string {
  return text.replace(/\{(\w+)\}/g, (m, key: string) => String(values[key] ?? m));
}

function storedLanguage(): string | null {
  try {
    return window.localStorage.getItem(LANGUAGE_KEY);
  } catch {
    return null;
  }
}

function browserLanguage(): { languages: readonly string[]; stored: string | null } {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return { languages, stored: storedLanguage() };
}

const noSubscribe = () => () => {};

function ChatIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="ask-icon">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
      <path d="M9 10.5h6M9 13.5h4" />
    </svg>
  );
}

export default function AskChat({
  apiOrigin,
  turnstileSiteKey,
  locale: pageLocale = 'en',
  craCheck = false,
  api: injected,
  browser,
}: Props) {
  // On an English page, speak the visitor's language (the one they picked, else the
  // browser's). The server, and so the first render, uses the page's language.
  const locale = useSyncExternalStore(
    noSubscribe,
    () => {
      const b = browser ?? browserLanguage();
      return chatLocale(pageLocale, b.languages, b.stored);
    },
    () => pageLocale,
  );
  const s = t(locale).askChat;
  const api = useRef<AskApi>(injected ?? httpAskApi(apiOrigin));
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [quota, setQuota] = useState<{ left: number; max: number } | null>(null);
  const conversation = useRef<string | null>(null);
  const turnstileToken = useRef('');
  const turnstileSlot = useRef<HTMLDivElement>(null);
  const turnstileStarted = useRef(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const opened = useRef(false);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) input.current?.focus();
    else if (wasOpen.current) launcher.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = log.current;
    if (el && typeof el.scrollTo === 'function') el.scrollTo({ top: el.scrollHeight });
  }, [messages, busy, error]);

  // Turnstile loads when the chat opens, not with the page.
  function startTurnstile() {
    if (!turnstileSiteKey || turnstileStarted.current) return;
    turnstileStarted.current = true;
    loadTurnstile()
      .then(() => {
        if (turnstileSlot.current) {
          window.turnstile?.render(turnstileSlot.current, {
            sitekey: turnstileSiteKey,
            callback: (value) => {
              turnstileToken.current = value;
            },
          });
        }
      })
      .catch(() => {
        turnstileStarted.current = false;
      });
  }

  function openChat() {
    setOpen(true);
    startTurnstile();
    if (!opened.current) {
      opened.current = true;
      track('ask_opened');
    }
  }

  async function send(question: string) {
    if (busy) return;
    const value = question.trim().slice(0, MAX_QUESTION);
    if (!value) {
      setError(s.errors.empty);
      input.current?.focus();
      return;
    }
    startTurnstile();
    setError('');
    setBusy(true);
    setText('');
    setMessages((m) => [...m, { from: 'you', text: value }]);
    track('ask_asked');
    try {
      const turnstile = turnstileSiteKey ? await waitForToken(() => turnstileToken.current) : '';
      // A Turnstile token works once: get a fresh one for the next question.
      turnstileToken.current = '';
      if (turnstile && turnstileSlot.current) window.turnstile?.reset(turnstileSlot.current);
      const reply = await api.current.ask({
        question: value,
        page: pagePath(window.location.pathname),
        language: locale,
        conversationToken: conversation.current,
        turnstileToken: turnstile,
      });
      conversation.current = reply.conversation_token;
      // Off topic: the chat's own text, never the model's.
      const answer = reply.kind === 'off_topic' ? s.offTopic : reply.answer;
      setMessages((m) => [...m, { from: 'ai', text: answer }]);
      if (typeof reply.questions_left === 'number' && typeof reply.questions_per_day === 'number') {
        setQuota({ left: reply.questions_left, max: reply.questions_per_day });
      }
      track('ask_answered', { kind: reply.kind });
    } catch (e) {
      setError(errorText(e, s));
      // Give the question back so it is not lost.
      setMessages((m) => m.slice(0, -1));
      setText(value);
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(text);
  }

  // Enter sends, Shift+Enter makes a new line.
  function onKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send(text);
    }
  }

  function askCra() {
    if (craCheck) {
      setOpen(false);
      window.dispatchEvent(new Event(OPEN_CRA_CHECK));
    } else {
      void send(s.cra);
    }
  }

  function restart() {
    conversation.current = null;
    setMessages([]);
    setError('');
    setText('');
    input.current?.focus();
  }

  const lang = htmlLang[locale];

  if (!open) {
    if (hidden) return null;
    return (
      <div className="ask-launcher" lang={lang}>
        <button
          ref={launcher}
          type="button"
          className="ask-launcher__open"
          onClick={openChat}
          aria-label={s.launcherOpen}
        >
          <span className="ask-launcher__text">
            <strong>{s.launcherStrong}</strong> {s.launcher}
          </span>
          <span className="ask-launcher__icon">
            <ChatIcon size={20} />
          </span>
        </button>
        <button
          type="button"
          className="ask-launcher__hide"
          onClick={() => setHidden(true)}
          aria-label={s.hideLauncher}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <section
      className="ask-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="ask-title"
      lang={lang}
    >
      <header className="ask-panel__head">
        <span className="ask-panel__avatar">
          <ChatIcon size={18} />
        </span>
        <div className="ask-panel__titles">
          <h2 id="ask-title">{s.title}</h2>
          <p>{s.subtitle}</p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            className="ask-panel__tool"
            onClick={restart}
            aria-label={s.restart}
            title={s.restart}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
            </svg>
          </button>
        )}
        <button
          type="button"
          className="ask-panel__tool"
          onClick={() => setOpen(false)}
          aria-label={s.close}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div className="ask-panel__log" ref={log} aria-live="polite" aria-relevant="additions">
        <p className="ask-msg ask-msg--ai">{s.greeting}</p>
        {messages.length === 0 && (
          <div className="ask-chips">
            {s.suggestions.map((q) => (
              <button key={q} type="button" className="ask-chip" onClick={() => void send(q)}>
                {q}
              </button>
            ))}
            <button type="button" className="ask-chip" onClick={askCra}>
              {s.cra}
            </button>
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`ask-msg ask-msg--${m.from}`}>
            <span className="visually-hidden">{m.from === 'you' ? s.you : s.ai}: </span>
            {m.text}
          </p>
        ))}
        {busy && (
          <p className="ask-typing">
            <span className="visually-hidden">{s.thinking}</span>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </p>
        )}
        {error && (
          <p className="ask-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <form className="ask-panel__form" onSubmit={onSubmit} noValidate>
        <label htmlFor="ask-question" className="visually-hidden">
          {s.label}
        </label>
        <textarea
          id="ask-question"
          ref={input}
          rows={1}
          value={text}
          maxLength={MAX_QUESTION}
          placeholder={s.placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          disabled={busy}
        />
        <button type="submit" className="ask-send" disabled={busy} aria-label={s.send}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
      <p className="ask-panel__note">
        {text.length >= COUNT_FROM
          ? fill(s.count, { n: text.length, max: MAX_QUESTION })
          : quota && quota.left <= SHOW_LEFT_FROM
            ? fill(s.left, { n: quota.left, max: quota.max })
            : s.note}
      </p>
      <div ref={turnstileSlot} className="ask-turnstile" />
    </section>
  );
}
