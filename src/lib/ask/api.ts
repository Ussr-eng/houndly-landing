// Client for the backend's "Ask our AI" chat (houndly-backend, POST /public/ask). The
// conversation lives on the server under a token the chat holds in memory only; nothing is
// kept in the browser. One small interface, so the chat can be tested with a fake.

import { isLocale, type Locale } from '../../i18n/config';
import { primaryLanguage } from '../../scripts/language';

/** The "Ask our AI" chat fires this on window to open the CRA check chat. */
export const OPEN_CRA_CHECK = 'w24:open-cra-check';

export interface AskReply {
  conversation_token: string;
  /** off_topic: the chat shows its own fixed text; answer is empty. */
  kind: 'answer' | 'off_topic';
  answer: string;
  questions_left?: number;
  questions_per_day?: number;
}

export interface AskApi {
  ask(input: {
    question: string;
    page: string;
    language: Locale;
    conversationToken: string | null;
    turnstileToken: string;
  }): Promise<AskReply>;
}

/** A failed call. status 0 means the network failed. */
export class AskError extends Error {
  constructor(readonly status: number) {
    super(`ask failed: ${status}`);
  }
}

export function httpAskApi(origin: string, fetchImpl: typeof fetch = fetch): AskApi {
  const base = origin.replace(/\/+$/, '');
  return {
    async ask({ question, page, language, conversationToken, turnstileToken }) {
      let res: Response;
      try {
        res = await fetchImpl(`${base}/public/ask`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            site: 'within24',
            page,
            language,
            question,
            ...(conversationToken ? { conversation_token: conversationToken } : {}),
            turnstile_token: turnstileToken,
          }),
        });
      } catch {
        throw new AskError(0);
      }
      if (!res.ok) throw new AskError(res.status);
      return (await res.json()) as AskReply;
    },
  };
}

/**
 * The chat's language. A page in another language keeps its own. On an English page the
 * language the person picked in the switcher wins, then the first browser language we speak.
 */
export function chatLocale(
  page: Locale,
  browser: readonly string[],
  stored: string | null,
): Locale {
  if (page !== 'en') return page;
  if (stored && isLocale(stored)) return stored;
  for (const tag of browser) {
    const lang = primaryLanguage(tag);
    if (isLocale(lang)) return lang;
  }
  return 'en';
}
