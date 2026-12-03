// Post-build: add the Content-Security-Policy to dist/_headers with the sha256 hashes of every
// inline script in dist/. CSP_MODE=report writes Content-Security-Policy-Report-Only
// (pull-request previews); anything else enforces it.

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildCsp, inlineScripts, insertCsp, originOf } from '../src/lib/csp.ts';
import { googleAdsCspHosts, parseGoogleAds, site } from '../src/config/site.ts';

const DIST = join(import.meta.dirname, '..', 'dist');

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith('.html') ? [full] : [];
  });
}

const hashes = new Set<string>();
for (const file of htmlFiles(DIST)) {
  for (const body of inlineScripts(readFileSync(file, 'utf8'))) {
    hashes.add(createHash('sha256').update(body, 'utf8').digest('base64'));
  }
}

const turnstile = site.turnstile.origin;
// The CRA check chat calls the backend API.
const api = process.env['PUBLIC_API_URL']?.trim();
// The home page's "Start for free" field opens the web app's sign-in page.
const app = new URL(process.env['PUBLIC_APP_URL']?.trim() || 'https://app.within24.app').origin;
// Google Ads: hosts only when the tag is on (PUBLIC_GOOGLE_ADS_ID set; builds here are production).
const ads = parseGoogleAds({
  id: process.env['PUBLIC_GOOGLE_ADS_ID'],
  signupLabel: undefined,
  leadLabel: undefined,
  prod: true,
})
  ? googleAdsCspHosts()
  : { script: [], connect: [], img: [], frame: [] };
const mode = process.env['CSP_MODE'] === 'report' ? 'report' : 'enforce';
const policy = buildCsp({
  reportOnly: mode === 'report',
  scriptHashes: [...hashes],
  scriptHosts: [originOf(site.analytics.scriptSrc), turnstile, ...ads.script],
  connectHosts: [
    ...site.analytics.connectSrc,
    turnstile,
    ...(api ? [originOf(api)] : []),
    ...ads.connect,
  ],
  frameHosts: [turnstile, ...ads.frame],
  imgHosts: ads.img,
  formHosts: [app],
});
const header =
  mode === 'report' ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy';

const path = join(DIST, '_headers');
writeFileSync(path, insertCsp(readFileSync(path, 'utf8'), header, policy));
console.log(`csp: ${header} with ${hashes.size} inline script hash(es)`);
