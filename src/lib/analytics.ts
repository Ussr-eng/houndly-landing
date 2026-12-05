// Typed, provider-agnostic analytics. Safe to call anywhere: it does nothing on the server,
// in dev, or when the provider script is missing or blocked. Events sent before the script
// has loaded are queued (see enqueue) and sent once it loads. Some events also count as Google
// Ads conversions (src/lib/ads.ts), only once the visitor allowed ad cookies.

import { reportConversion } from './ads';

export interface AnalyticsEvents {
  calculator_opened: undefined;
  calculator_calculated: { regimes: string; event_type: string };
  ics_downloaded: { scope: 'single' | 'all' };
  link_copied: undefined;
  kit_requested: undefined;
  buy_clicked: { plan: string };
  /** interest: the answer to "What do you need first?", or "none". */
  waitlist_submitted: { interest: string };
  /** The CRA check chat: opened, email accepted, answer shown, problem sent. */
  cra_check_opened: undefined;
  cra_check_started: undefined;
  cra_check_answered: { verdict: string };
  /** choice: one of the offered problems, or "text" for a written one. */
  cra_check_pain: { choice: string };
  /** The AI guide on the home page: question sent, short answer shown, full analysis asked for. */
  fit_check_asked: undefined;
  fit_check_answered: { verdict: string };
  fit_check_emailed: undefined;
  /** The "Ask our AI" chat: opened, question sent, answer shown (kind: answer or off_topic). */
  ask_opened: undefined;
  ask_asked: undefined;
  ask_answered: { kind: string };
  /** A "Start free" link into the web app; place: header, hero, plan-starter, ... */
  signup_clicked: { place: string };
  /** What a visitor looks at (src/scripts/intent.ts), each at most once per page view. */
  faq_opened: { q: string; page: string };
  section_viewed: { section: string; page: string };
  /** depth: 25, 50, 75 or 100 (percent of the article above the bottom of the screen). */
  article_read: { depth: string; page: string };
  nav_clicked: { to: string; where: string; page: string };
  outbound_clicked: { host: string; page: string };
  language_switched: { to: string; page: string };
}

export type AnalyticsEvent = keyof AnalyticsEvents;

export const analyticsEvents = [
  'calculator_opened',
  'calculator_calculated',
  'ics_downloaded',
  'link_copied',
  'kit_requested',
  'buy_clicked',
  'waitlist_submitted',
  'cra_check_opened',
  'cra_check_started',
  'cra_check_answered',
  'cra_check_pain',
  'fit_check_asked',
  'fit_check_answered',
  'fit_check_emailed',
  'ask_opened',
  'ask_asked',
  'ask_answered',
  'signup_clicked',
  'faq_opened',
  'section_viewed',
  'article_read',
  'nav_clicked',
  'outbound_clicked',
  'language_switched',
] as const satisfies readonly AnalyticsEvent[];

type Props = Record<string, string>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Props) => void };
    plausible?: (event: string, options?: { props?: Props }) => void;
  }
}

/** One adapter per supported provider; the first whose script is present receives the event. */
const providers: ((w: Window, event: string, props: Props | undefined) => boolean)[] = [
  (w, event, props) => {
    if (typeof w.umami?.track !== 'function') return false;
    w.umami.track(event, props);
    return true;
  },
  (w, event, props) => {
    if (typeof w.plausible !== 'function') return false;
    w.plausible(event, props ? { props } : undefined);
    return true;
  },
];

/** Events sent before the provider script has loaded wait here, up to this many. */
export const MAX_QUEUED_EVENTS = 20;
let queue: [string, Props | undefined][] = [];
let waiting = false;

function deliver(event: string, props: Props | undefined): boolean {
  for (const send of providers) if (send(window, event, props)) return true;
  return false;
}

/** Wait for the analytics <script data-analytics> to load, then send queued events once. */
function enqueue(event: string, props: Props | undefined): void {
  const script = document.querySelector<HTMLScriptElement>('script[data-analytics]');
  if (!script) return; // Analytics is not on this page (dev, previews, turned off).
  if (queue.length < MAX_QUEUED_EVENTS) queue.push([event, props]);
  if (waiting) return;
  waiting = true;
  const done = () => {
    waiting = false;
    script.removeEventListener('load', onLoad);
    script.removeEventListener('error', onError);
  };
  const onLoad = () => {
    done();
    const pending = queue;
    queue = [];
    try {
      for (const [e, p] of pending) deliver(e, p);
    } catch {
      // Analytics must never break the page.
    }
  };
  const onError = () => {
    done();
    queue = []; // Blocked or failed: drop.
  };
  script.addEventListener('load', onLoad);
  script.addEventListener('error', onError);
}

type TrackArgs<E extends AnalyticsEvent> = AnalyticsEvents[E] extends undefined
  ? [event: E]
  : [event: E, props: AnalyticsEvents[E]];

export function track<E extends AnalyticsEvent>(...args: TrackArgs<E>): void {
  const [event, props] = args as [E, Props | undefined];
  try {
    if (typeof window === 'undefined') return;
    reportConversion(event);
    if (!deliver(event, props)) enqueue(event, props);
  } catch {
    // Analytics must never break the page.
  }
}
