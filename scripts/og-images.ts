// Post-build: draws the link preview (og:image) of every page in dist/. Each page carries its
// card in a <meta name="w24-og-card"> tag (src/layouts/BaseLayout.astro); this script renders
// it to the PNG its og:image points at (src/lib/og/) and then removes the tag from the HTML.
// Runs before scripts/csp.ts; it never touches scripts, so the CSP hashes are unaffected.

import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { OG_CARD_META, parseCard } from '../src/lib/og/card.ts';
import { createRenderer } from '../src/lib/og/render.ts';

const ROOT = join(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith('.html') ? [full] : [];
  });
}

function decode(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** The tag and its content attribute, for a <meta> with the given name or property. */
function findMeta(html: string, key: 'name' | 'property', value: string) {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    if (!new RegExp(`\\s${key}="${value}"`).test(tag)) continue;
    const content = /\scontent="([^"]*)"/.exec(tag)?.[1];
    return { tag, content: content === undefined ? null : decode(content) };
  }
  return null;
}

const render = createRenderer(ROOT);
const drawn = new Set<string>();
const problems: string[] = [];

for (const file of htmlFiles(DIST)) {
  const page = '/' + relative(DIST, file).split(sep).join('/');
  let html = readFileSync(file, 'utf8');
  const meta = findMeta(html, 'name', OG_CARD_META);
  if (!meta) continue;
  html = html.replace(meta.tag, '');

  const card = meta.content === null ? null : parseCard(meta.content);
  const image = findMeta(html, 'property', 'og:image')?.content;
  if (!card || !image) {
    problems.push(`${page}: ${card ? 'no og:image' : 'unreadable link preview card'}`);
    continue;
  }
  const target = new URL(image).pathname;
  if (!drawn.has(target)) {
    const out = join(DIST, ...target.split('/').filter(Boolean));
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, await render(card));
    drawn.add(target);
  }
  writeFileSync(file, html);
}

if (problems.length) {
  console.error(`og-images: ${problems.length} problem(s)`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`og-images: ${drawn.size} link previews drawn`);
