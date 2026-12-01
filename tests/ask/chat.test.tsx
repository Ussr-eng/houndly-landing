// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AskApi, AskReply } from '../../src/lib/ask/api';

vi.mock('../../src/lib/analytics', () => ({ track: vi.fn() }));
const { track } = await import('../../src/lib/analytics');
const { AskError, OPEN_CRA_CHECK, chatLocale, httpAskApi } = await import('../../src/lib/ask/api');
const { default: AskChat } = await import('../../src/components/ask/AskChat');

const EN = { languages: ['en-GB'], stored: null };

function reply(answer: string, extra: Partial<AskReply> = {}): AskReply {
  return {
    conversation_token: 'conv-token-1234567890',
    kind: 'answer',
    answer,
    questions_left: 9,
    questions_per_day: 10,
    ...extra,
  };
}

function fakeApi(...answers: (AskReply | Error)[]) {
  const ask = vi.fn<AskApi['ask']>();
  for (const a of answers) {
    if (a instanceof Error) ask.mockRejectedValueOnce(a);
    else ask.mockResolvedValueOnce(a);
  }
  return { ask };
}

beforeEach(() => {
  vi.mocked(track).mockClear();
  window.history.replaceState(null, '', '/pricing/');
});
afterEach(cleanup);

async function open(api: AskApi, props: Record<string, unknown> = {}) {
  const user = userEvent.setup();
  render(<AskChat apiOrigin="https://api.test" api={api} browser={EN} {...props} />);
  await user.click(screen.getByRole('button', { name: 'Open the chat with our AI' }));
  return user;
}

describe('AskChat', () => {
  it('shows the call to action in the corner, rendered on the server too', () => {
    const html = renderToString(<AskChat apiOrigin="https://api.test" browser={EN} />);
    expect(html).toContain('Questions?');
    expect(html).toContain('Ask our AI');
  });

  it('answers a question without email and keeps the conversation', async () => {
    const api = fakeApi(reply('No. You pay per team.'), reply('Yes, the first month.'));
    const user = await open(api);
    expect(track).toHaveBeenCalledWith('ask_opened');
    await user.type(screen.getByLabelText('Your question'), 'Do we pay per person?{Enter}');
    expect(await screen.findByText('No. You pay per team.')).toBeTruthy();
    expect(api.ask).toHaveBeenCalledWith({
      question: 'Do we pay per person?',
      page: '/pricing/',
      language: 'en',
      conversationToken: null,
      turnstileToken: '',
    });
    await user.type(screen.getByLabelText('Your question'), 'Free trial?{Enter}');
    await screen.findByText('Yes, the first month.');
    expect(api.ask.mock.calls[1]?.[0].conversationToken).toBe('conv-token-1234567890');
    expect(track).toHaveBeenCalledWith('ask_answered', { kind: 'answer' });
  });

  it('shows answers as text, never as HTML', async () => {
    const evil = '<img src=x onerror="alert(1)"><b>bold</b>';
    const api = fakeApi(reply(evil));
    const user = await open(api);
    await user.type(screen.getByLabelText('Your question'), '<script>x</script>{Enter}');
    expect(await screen.findByText(evil)).toBeTruthy();
    expect(screen.getByText('<script>x</script>')).toBeTruthy();
    expect(document.querySelector('img, script, b')).toBeNull();
  });

  it('shows its own text for off-topic questions, not the model’s', async () => {
    const api = fakeApi(reply('', { kind: 'off_topic' }));
    const user = await open(api);
    await user.type(screen.getByLabelText('Your question'), 'Write me a poem{Enter}');
    expect(await screen.findByText(/I can only help with Within24/)).toBeTruthy();
  });

  it('sends a suggestion with one click', async () => {
    const api = fakeApi(reply('From EUR 49 a month.'));
    const user = await open(api);
    await user.click(screen.getByRole('button', { name: 'How much does it cost?' }));
    await screen.findByText('From EUR 49 a month.');
    expect(api.ask.mock.calls[0]?.[0].question).toBe('How much does it cost?');
  });

  it('opens the CRA check when it is on the page', async () => {
    const api = fakeApi();
    const opened = vi.fn();
    window.addEventListener(OPEN_CRA_CHECK, opened);
    const user = await open(api, { craCheck: true });
    await user.click(screen.getByRole('button', { name: 'Does the CRA apply to my product?' }));
    expect(opened).toHaveBeenCalledOnce();
    expect(api.ask).not.toHaveBeenCalled();
    window.removeEventListener(OPEN_CRA_CHECK, opened);
  });

  it('gives the question back and explains when the limit is reached', async () => {
    const api = fakeApi(new AskError(429));
    const user = await open(api);
    await user.type(screen.getByLabelText('Your question'), 'One more?{Enter}');
    expect((await screen.findByRole('alert')).textContent).toBe(
      'That is the limit for today. Please come back tomorrow.',
    );
    expect((screen.getByLabelText('Your question') as HTMLTextAreaElement).value).toBe('One more?');
  });

  it('shows how many questions are left near the limit', async () => {
    const api = fakeApi(reply('Sure.', { questions_left: 2 }));
    const user = await open(api);
    await user.type(screen.getByLabelText('Your question'), 'Hi{Enter}');
    expect(await screen.findByText('2 of 10 questions left today')).toBeTruthy();
  });

  it('does not send an empty question', async () => {
    const api = fakeApi();
    const user = await open(api);
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(screen.getByRole('alert').textContent).toBe('Write your question first.');
    expect(api.ask).not.toHaveBeenCalled();
  });

  it('closes with Escape and starts over with a new chat', async () => {
    const api = fakeApi(reply('Hello.'), reply('Again.'));
    const user = await open(api);
    await user.type(screen.getByLabelText('Your question'), 'Hi{Enter}');
    await screen.findByText('Hello.');
    await user.click(screen.getByRole('button', { name: 'Start a new chat' }));
    expect(screen.queryByText('Hello.')).toBeNull();
    await user.type(screen.getByLabelText('Your question'), 'Hi{Enter}');
    await screen.findByText('Again.');
    expect(api.ask.mock.calls[1]?.[0].conversationToken).toBeNull();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('speaks the browser’s language on an English page', async () => {
    const api = fakeApi(reply('Ja.'));
    const user = userEvent.setup();
    render(
      <AskChat
        apiOrigin="https://api.test"
        api={api}
        browser={{ languages: ['de-AT', 'en'], stored: null }}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Chat mit unserer KI öffnen' }));
    await user.type(screen.getByLabelText('Ihre Frage'), 'Preis?{Enter}');
    await screen.findByText('Ja.');
    expect(api.ask.mock.calls[0]?.[0].language).toBe('de');
  });
});

describe('chatLocale', () => {
  it('keeps the page language on a translated page', () => {
    expect(chatLocale('pl', ['de'], 'fr')).toBe('pl');
  });
  it('prefers the language picked in the switcher, then the browser', () => {
    expect(chatLocale('en', ['de-DE'], 'fr')).toBe('fr');
    expect(chatLocale('en', ['it-IT', 'fr-CA', 'de'], null)).toBe('fr');
    expect(chatLocale('en', ['it', 'es'], null)).toBe('en');
    expect(chatLocale('en', ['de'], 'xx')).toBe('de');
  });
});

describe('httpAskApi', () => {
  it('posts to /public/ask and reports the status on failure', async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(JSON.stringify(reply('ok')), { status: 200 }))
      .mockResolvedValueOnce(new Response('{}', { status: 503 }));
    const api = httpAskApi('https://api.test/', fetchImpl);
    const input = {
      question: 'Q',
      page: '/',
      language: 'en' as const,
      conversationToken: null,
      turnstileToken: 't',
    };
    expect((await api.ask(input)).answer).toBe('ok');
    const [url, init] = fetchImpl.mock.calls[0] ?? [];
    expect(url).toBe('https://api.test/public/ask');
    expect(JSON.parse(String(init?.body))).toEqual({
      site: 'within24',
      page: '/',
      language: 'en',
      question: 'Q',
      turnstile_token: 't',
    });
    await expect(api.ask(input)).rejects.toMatchObject({ status: 503 });
  });
});
