// The poster drawn for each link preview (see card.ts), as a satori element tree: plain
// objects shaped like React elements, so no React or JSX is needed at build time.
// Colours are the site's night palette (src/styles/tokens.css).

import { headlineParts, headlineSize, OG_HEIGHT, OG_WIDTH, type OgCard } from './card.ts';

interface El {
  type: string;
  props: { style: Style; children?: unknown; [key: string]: unknown };
}

type Style = Record<string, string | number>;

const el = (type: string, style: Style, children?: unknown, extra = {}): El => ({
  type,
  props: { style, children, ...extra },
});

const C = {
  bg: '#0b0d12',
  text: '#eceef3',
  muted: '#a3a8b4',
  border: '#262c3a',
  amber: '#f2b64b',
  blue: '#a3b5ff',
};

const ACCENT_BLUE = 'linear-gradient(90deg, #8aa8ff 0%, #c3b5ff 100%)';

export function poster(card: OgCard, logoDataUri: string, fontFamily: string): El {
  const size = headlineSize(card.headline);
  const parts = headlineParts(card.headline, card.highlight);
  const amber = card.accent === 'amber';
  // A gradient reads well on a few words; over a long phrase each word would restart it.
  const accentText = parts.find((p) => p.accent)?.text ?? '';
  const gradient = accentText.trim().split(/\s+/).length <= 3;

  const headline = el(
    'div',
    {
      display: 'flex',
      flexWrap: 'wrap',
      fontSize: size,
      fontWeight: 700,
      letterSpacing: '-0.04em',
      lineHeight: 1.02,
      color: C.text,
      maxWidth: 1056,
    },
    parts.flatMap((p) =>
      // One span per word: satori wraps between flex items, so words keep their own colour.
      p.text
        .split(/(?<= )/)
        .filter(Boolean)
        .map((word) =>
          el(
            'span',
            !p.accent
              ? { whiteSpace: 'pre' }
              : amber
                ? { color: C.amber, whiteSpace: 'pre' }
                : gradient
                  ? {
                      backgroundImage: ACCENT_BLUE,
                      backgroundClip: 'text',
                      color: 'transparent',
                      whiteSpace: 'pre',
                    }
                  : { color: C.blue, whiteSpace: 'pre' },
            word,
          ),
        ),
    ),
  );

  return el(
    'div',
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      backgroundColor: C.bg,
      fontFamily,
      color: C.text,
    },
    [
      // Blue glow across the lower half and a violet one top right, like the home page.
      el('div', {
        position: 'absolute',
        left: -200,
        top: 120,
        width: 1600,
        height: 900,
        backgroundImage:
          'radial-gradient(closest-side, rgba(70,100,245,0.34), rgba(53,99,240,0.10) 55%, rgba(11,13,18,0) 100%)',
      }),
      el('div', {
        position: 'absolute',
        left: 640,
        top: -420,
        width: 900,
        height: 900,
        backgroundImage:
          'radial-gradient(closest-side, rgba(150,120,255,0.30), rgba(90,110,255,0.12) 55%, rgba(11,13,18,0) 100%)',
      }),
      el('div', {
        position: 'absolute',
        left: 0,
        top: 0,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        backgroundImage:
          'radial-gradient(circle, rgba(255,255,255,0.07) 1.4px, rgba(0,0,0,0) 1.4px)',
        backgroundSize: '26px 26px',
      }),
      // Top row: brand and label.
      el(
        'div',
        {
          position: 'absolute',
          left: 72,
          right: 72,
          top: 58,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        [
          el('div', { display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 700 }, [
            el('img', { width: 48, height: 48, marginRight: 12 }, undefined, {
              src: logoDataUri,
              width: 48,
              height: 48,
            }),
            'Within24',
          ]),
          el(
            'div',
            {
              display: 'flex',
              fontSize: 22,
              color: C.muted,
              maxWidth: 640,
              textAlign: 'right',
            },
            card.kicker,
          ),
        ],
      ),
      // The headline, centred in the space between the rows.
      el(
        'div',
        {
          position: 'absolute',
          left: 72,
          right: 72,
          top: 140,
          bottom: 132,
          display: 'flex',
          alignItems: 'center',
        },
        headline,
      ),
      // Bottom row: line and domain, over a hairline.
      el(
        'div',
        {
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: `1px solid ${C.border}`,
          paddingTop: 22,
        },
        [
          el(
            'div',
            {
              display: 'flex',
              fontSize: 22,
              lineHeight: 1.35,
              color: C.muted,
              maxWidth: 840,
              lineClamp: 2,
            },
            card.sub,
          ),
          el(
            'div',
            { display: 'flex', fontSize: 22, fontWeight: 600, color: '#ffffff' },
            'within24.app',
          ),
        ],
      ),
    ],
  );
}
