// What visitors look at, as anonymous analytics events (Umami, no cookies): which questions they
// open, which parts of a page they reach, how far they read an article, which menu links and
// outside links they follow, and which language they switch to. Never what they type.
// Each event at most once per page view, so a page sends a handful of events, not a stream.

import { track } from '../lib/analytics';
import { appOrigin } from '../config/site';

const sent = new Set<string>();

function once(key: string, send: () => void): void {
  if (sent.has(key)) return;
  sent.add(key);
  send();
}

/** Read depth thresholds for articles, in percent of the article's height. */
export const DEPTHS = [25, 50, 75, 100] as const;

/** The thresholds passed when `seen` of `total` pixels of an article are above the fold. Pure. */
export function depthsReached(seen: number, total: number): number[] {
  if (total <= 0) return [];
  const ratio = seen / total;
  // 100 means the end is on screen, with a little slack for margins.
  return DEPTHS.filter((d) => ratio >= (d === 100 ? 0.97 : d / 100));
}

/** The question's text, short enough for an analytics property. Pure. */
export function questionLabel(text: string): string {
  return text.replace(/\s+/g, ' ').trim().slice(0, 80);
}

function onToggle(event: Event): void {
  const details = event.target;
  if (!(details instanceof HTMLDetailsElement) || !details.open) return;
  if (details.hasAttribute('data-menu')) return; // header menus and the language list
  const q = questionLabel(details.querySelector('summary')?.textContent ?? '');
  if (q) once(`faq:${q}`, () => track('faq_opened', { q, page: location.pathname }));
}

function onClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.hasAttribute('data-signup')) return; // sign-ups are counted on their own
  let url: URL;
  try {
    url = new URL(link.href, location.href);
  } catch {
    return;
  }
  if (link.closest('details.lang')) {
    const to = link.dataset['setLanguage'] ?? link.getAttribute('hreflang') ?? 'unknown';
    track('language_switched', { to, page: location.pathname });
    return;
  }
  if (url.host !== location.host) {
    if (url.origin === appOrigin()) return; // into the web app: "Log in"
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      track('outbound_clicked', { host: url.hostname, page: location.pathname });
    }
    return;
  }
  const where = link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : null;
  if (where) track('nav_clicked', { to: url.pathname, where, page: location.pathname });
}

/** Sections with a heading (aria-labelledby) that come into view, once each. */
function watchSections(): void {
  if (!('IntersectionObserver' in window)) return;
  const sections = [...document.querySelectorAll<HTMLElement>('main section[aria-labelledby]')];
  if (sections.length === 0) return;
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const id = (e.target as HTMLElement).getAttribute('aria-labelledby') ?? '';
        seen.unobserve(e.target);
        if (id)
          once(`section:${id}`, () =>
            track('section_viewed', { section: id, page: location.pathname }),
          );
      }
    },
    { threshold: 0.4 },
  );
  sections.forEach((s) => seen.observe(s));
}

/** How far an article (guides, Opsgenie articles: an <article> element) has been read. */
function watchDepth(): void {
  const article = document.querySelector<HTMLElement>('main article');
  if (!article) return;
  let queued = false;
  const check = () => {
    queued = false;
    const box = article.getBoundingClientRect();
    const seen = Math.min(box.height, Math.max(0, window.innerHeight - box.top));
    for (const depth of depthsReached(seen, box.height)) {
      once(`depth:${depth}`, () =>
        track('article_read', { depth: String(depth), page: location.pathname }),
      );
    }
    if (sent.has('depth:100')) window.removeEventListener('scroll', onScroll);
  };
  const onScroll = () => {
    if (queued) return;
    queued = true;
    window.setTimeout(check, 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function enhanceIntent(): void {
  // Once per document, even if the script is bundled into several pages' chunks.
  const root = document.documentElement;
  if (root.dataset['intent']) return;
  root.dataset['intent'] = 'on';
  try {
    document.addEventListener('toggle', onToggle, true); // toggle does not bubble
    document.addEventListener('click', onClick);
    watchSections();
    watchDepth();
  } catch {
    // Analytics must never break the page.
  }
}
