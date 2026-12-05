// Draws a link preview card to PNG: satori lays it out as SVG, resvg rasterises it.
// Build-time only (scripts/og-images.ts); never imported by pages.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { OG_HEIGHT, OG_WIDTH, type OgCard } from './card.ts';
import { poster } from './poster.ts';

const require = createRequire(import.meta.url);

/** The font family list for the poster: one name per subset, so satori falls back between them. */
export const FONT_FAMILY = 'Inter-latin, Inter-latin-ext, Inter-cyrillic';

/**
 * Inter (OFL) in the scripts the site uses: Latin, Latin extended (DE, FR, PL), Cyrillic. Each
 * subset gets its own family name: with one shared name satori would only use the first.
 */
function fonts() {
  const dir = join(require.resolve('@fontsource/inter/package.json'), '..', 'files');
  const subsets = ['latin', 'latin-ext', 'cyrillic'];
  const weights = [400, 600, 700] as const;
  return subsets.flatMap((subset) =>
    weights.map((weight) => ({
      name: `Inter-${subset}`,
      weight,
      style: 'normal' as const,
      data: readFileSync(join(dir, `inter-${subset}-${weight}-normal.woff`)),
    })),
  );
}

/** The site's mark (public/favicon.svg) without its dark tile, as a data URI. */
function logo(root: string): string {
  const svg = readFileSync(join(root, 'public', 'favicon.svg'), 'utf8').replace(
    /<rect\b[^>]*\/>/,
    '',
  );
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function createRenderer(root: string): (card: OgCard) => Promise<Buffer> {
  const loaded = fonts();
  const mark = logo(root);
  return async (card) => {
    const svg = await satori(poster(card, mark, FONT_FAMILY) as Parameters<typeof satori>[0], {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      fonts: loaded,
    });
    return new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } }).render().asPng();
  };
}
