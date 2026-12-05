// Home page scripts: forwarding old calculator links, the Start field, screens, sizes, cards.
//
// The calculator moved from / to /deadlines/. Links copied before the move carry the calculator
// state in the query (see src/lib/calculator/query.ts); forward them with the query intact.

import { track } from '../lib/analytics';
import { currentSource, withSource } from '../lib/signup-source';

const CALCULATOR_KEYS = ['aware', 'country', 'events', 'fix', 'sub', 'rules'];

export function calculatorTarget(search: string): string | null {
  const params = new URLSearchParams(search);
  return CALCULATOR_KEYS.some((key) => params.has(key)) ? `/deadlines/${search}` : null;
}

export function forwardCalculatorLink(): void {
  const target = calculatorTarget(window.location.search);
  if (target) window.location.replace(target);
}

/**
 * The web app's sign-in page with the typed address in the hash (#email=), so it fills the
 * field there but never reaches a server log. An empty address opens the page as it is.
 */
export function startUrl(action: string, lang: string, email: string): string {
  const url = new URL(action);
  url.searchParams.set('lang', lang);
  const address = email.trim();
  if (address) url.hash = `email=${encodeURIComponent(address)}`;
  return url.toString();
}

/** "Start for free" email field (home hero, Opsgenie articles): count the click and open sign-up with the address filled in. */
export function enhanceStart(place = 'hero-form'): void {
  const form = document.querySelector<HTMLFormElement>('[data-start]');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = form.querySelector<HTMLInputElement>('input[type="email"]')?.value ?? '';
    const lang = form.querySelector<HTMLInputElement>('input[name="lang"]')?.value ?? 'en';
    track('signup_clicked', { place });
    let url = startUrl(form.action, lang, email);
    try {
      url = withSource(url, currentSource(place));
    } catch {
      // Never stop the sign-up: the plain address still works.
    }
    window.location.assign(url);
  });
}

/** The product screens in the hero: arrows, the thin bars and the counter. No auto-play. */
export function enhanceShowcase(): void {
  const root = document.querySelector<HTMLElement>('[data-showcase]');
  if (!root) return;
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const captions = [...root.querySelectorAll<HTMLElement>('[data-caption]')];
  const pips = [...root.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  const count = root.querySelector<HTMLElement>('[data-count]');
  let current = Math.max(
    0,
    slides.findIndex((s) => !s.hidden),
  );
  const show = (next: number) => {
    current = (next + slides.length) % slides.length;
    slides.forEach((s, i) => (s.hidden = i !== current));
    captions.forEach((c, i) => (c.hidden = i !== current));
    pips.forEach((p, i) =>
      i === current ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current'),
    );
    if (count) count.textContent = String(current + 1).padStart(2, '0');
  };
  root.querySelector('[data-prev]')?.addEventListener('click', () => show(current - 1));
  root.querySelector('[data-next]')?.addEventListener('click', () => show(current + 1));
  pips.forEach((p, i) => p.addEventListener('click', () => show(i)));
}

interface CompareCost {
  people: number;
  oursText: string;
  theirsText: string;
  label: string;
  share: number;
}

/** The team-size switch in the price comparison. The server put every size's values in data-costs. */
export function enhanceCompare(): void {
  const card = document.querySelector<HTMLElement>('[data-compare]');
  if (!card) return;
  let costs: CompareCost[];
  try {
    costs = JSON.parse(card.dataset['costs'] ?? '[]') as CompareCost[];
  } catch {
    return;
  }
  const buttons = [...card.querySelectorAll<HTMLButtonElement>('[data-size]')];
  const set = (sel: string, text: string) => {
    const el = card.querySelector<HTMLElement>(sel);
    if (el) el.textContent = text;
  };
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const cost = costs.find((c) => String(c.people) === button.dataset['size']);
      if (!cost) return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      set('[data-theirs]', cost.theirsText);
      set('[data-ours]', cost.oursText);
      set('[data-plan]', cost.label);
      const bar = card.querySelector<HTMLElement>('[data-bar]');
      if (bar) bar.style.width = `${(cost.share * 100).toFixed(1)}%`;
    });
  }
}

/** The feature cards: arrows scroll the row by one card and switch off at either end. */
export function enhanceRail(): void {
  const rail = document.querySelector<HTMLElement>('[data-rail]');
  const track = rail?.querySelector<HTMLElement>('[data-rail-track]');
  const prev = rail?.querySelector<HTMLButtonElement>('[data-rail-prev]');
  const next = rail?.querySelector<HTMLButtonElement>('[data-rail-next]');
  if (!track || !prev || !next) return;
  const step = () => {
    const card = track.querySelector<HTMLElement>('li');
    return card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (dir: 1 | -1) =>
    track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
