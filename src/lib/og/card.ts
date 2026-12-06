// Link previews (og:image): one 1200×630 PNG per page, drawn at build time by
// scripts/og-images.ts from the card each page describes (owner pick 2026-12-06: the "poster"
// look). Brand top left, a short label top right, the headline in big type with one part in
// colour, a short line and the domain at the bottom.
//
// The page puts its card in a <meta name="w24-og-card"> tag; the post-build script draws the
// image and removes the tag, so nothing of it ships. Plain TypeScript (no Astro imports): the
// build script runs it with Node directly.

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const OG_CARD_META = 'w24-og-card';

export type OgAccent = 'blue' | 'amber';

export interface OgCard {
  /** Short label top right: the section or the offer in a few words. */
  kicker: string;
  /** The big text. */
  headline: string;
  /** Part of the headline drawn in colour. Without it, the part after ": " is. */
  highlight?: string | undefined;
  /** Blue-violet gradient (default) or amber, for a date that matters. */
  accent?: OgAccent | undefined;
  /** One or two short lines at the bottom. */
  sub: string;
}

/**
 * Image path for a page. `prefix` is the locale prefix ("" for English, "de" for German),
 * `neutral` the locale-neutral path: ("", "/") → "/og/home.png",
 * ("de", "/opsgenie-import/") → "/og/de/opsgenie-import.png".
 */
export function ogImagePath(prefix: string, neutral: string): string {
  const name = neutral.replace(/^\/+|\/+$/g, '') || 'home';
  return `/og/${prefix ? `${prefix}/` : ''}${name}.png`;
}

/** The first sentence, or the first two when the first is very short. */
export function firstSentence(text: string): string {
  const parts = text
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);
  const [first = '', second] = parts;
  return first.length < 30 && second ? `${first} ${second}` : first;
}

export interface HeadlinePart {
  text: string;
  accent: boolean;
}

/** Splits the headline into plain and coloured parts. */
export function headlineParts(headline: string, highlight?: string): HeadlinePart[] {
  const text = headline.trim();
  let start = -1;
  let length = 0;
  if (highlight && text.includes(highlight)) {
    start = text.indexOf(highlight);
    length = highlight.length;
  } else {
    const colon = text.indexOf(': ');
    if (colon > 0 && colon < text.length - 2) {
      start = colon + 2;
      length = text.length - start;
    }
  }
  if (start < 0) return [{ text, accent: false }];
  return [
    { text: text.slice(0, start), accent: false },
    { text: text.slice(start, start + length), accent: true },
    { text: text.slice(start + length), accent: false },
  ].filter((p) => p.text.length > 0);
}

/** Font size for the headline: big for short ones, smaller so long ones fit in three lines. */
export function headlineSize(headline: string): number {
  const n = headline.trim().length;
  if (n <= 34) return 96;
  if (n <= 48) return 84;
  if (n <= 64) return 72;
  if (n <= 84) return 62;
  return 54;
}

/** Fills the gaps of a page's card from its title and description. */
export function completeCard(
  card: Partial<OgCard> | undefined,
  fallback: { title: string; description: string; kicker: string },
): OgCard {
  return {
    kicker: card?.kicker ?? fallback.kicker,
    headline: card?.headline ?? fallback.title,
    highlight: card?.highlight,
    accent: card?.accent,
    sub: card?.sub ?? firstSentence(fallback.description),
  };
}

/** Parses the card a page put in its meta tag; null when it is missing or malformed. */
export function parseCard(json: string): OgCard | null {
  try {
    const v = JSON.parse(json) as Partial<OgCard>;
    if (typeof v.headline !== 'string' || typeof v.sub !== 'string' || typeof v.kicker !== 'string')
      return null;
    return {
      kicker: v.kicker,
      headline: v.headline,
      highlight: typeof v.highlight === 'string' ? v.highlight : undefined,
      accent: v.accent === 'amber' ? 'amber' : 'blue',
      sub: v.sub,
    };
  } catch {
    return null;
  }
}
