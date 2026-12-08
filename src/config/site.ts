// Brand and site identity. Change the brand here only.

import { parseAllowIndexing } from './indexing.ts';

/**
 * Fallback origin when PUBLIC_SITE_URL is not set. Deliberately invalid (.invalid TLD):
 * scripts/check-dist.ts refuses an indexable build that still uses it.
 * The real value will be https://<project>.pages.dev, set as PUBLIC_SITE_URL.
 */
export const PLACEHOLDER_SITE_URL = 'https://site-url-not-set.invalid';

export const site = {
  name: 'Within24',
  // Other ways people type the name; told to search engines on the home page (WebSite JSON-LD).
  alternateNames: ['Within 24'],
  // Square mark for Organization JSON-LD (the same file phones use as the home-screen icon).
  logoPath: '/apple-touch-icon.png',
  tagline: 'EU incident reporting deadlines, calculated',
  defaultDescription:
    'Calculate CRA, NIS2 and GDPR incident reporting deadlines in your time zone. Free, no sign-up.',
  twitterHandle: null as string | null,
  // Shown in Article JSON-LD on guides.
  author: { name: 'Within24', url: null as string | null, type: 'Organization' as const },
  // Legal notice (/legal/). TODO(verify) before taking real payments: whether a postal
  // address and further details are required.
  operator: {
    // The company's legal name and country follow later; until then the legal notice uses
    // a general statement (en.legal.companyGeneral).
    name: null as string | null,
    country: null as string | null,
    email: 'hello@within24.app' as string | null,
  },
  analytics: {
    // Provider is swappable: see src/lib/analytics.ts and src/components/Analytics.astro.
    // TODO(verify): Umami Cloud EU hosting and free-tier limits.
    provider: 'umami',
    scriptSrc: 'https://cloud.umami.is/script.js',
    // Hosts the script sends data to, for the CSP connect-src.
    // Seen on the live site 2026-12-08 (EU region): script.js posts events to
    // gateway.umami.is/api/send, and the CSP blocked it while only cloud.umami.is was listed.
    connectSrc: ['https://cloud.umami.is', 'https://gateway.umami.is'],
  },
  // Google Ads conversion tag (gtag.js). It loads only after the visitor allows ad cookies in
  // the consent banner (Consent Mode v2, basic mode), and only when PUBLIC_GOOGLE_ADS_ID is set.
  // Hosts from Google's CSP guide (developers.google.com/tag-platform/security/guides/csp,
  // "Google Ads"). google.<TLD> must be listed one by one: the EU countries we advertise in.
  googleAds: {
    scriptSrc: 'https://www.googletagmanager.com/gtag/js',
    scriptHosts: [
      'https://www.googletagmanager.com',
      'https://www.googleadservices.com',
      'https://www.google.com',
    ],
    connectHosts: [
      'https://www.googletagmanager.com',
      'https://www.googleadservices.com',
      'https://googleads.g.doubleclick.net',
      'https://pagead2.googlesyndication.com',
      'https://ad.doubleclick.net',
      'https://www.google.com',
    ],
    frameHosts: ['https://www.googletagmanager.com'],
    googleTlds: [
      'de',
      'fr',
      'pl',
      'nl',
      'be',
      'at',
      'ch',
      'es',
      'it',
      'ie',
      'pt',
      'se',
      'dk',
      'fi',
      'cz',
      'lu',
      'co.uk',
    ],
  },
  turnstile: {
    scriptSrc: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',
    origin: 'https://challenges.cloudflare.com',
  },
} as const;

export function siteUrl(): string {
  const fromEnv = import.meta.env?.PUBLIC_SITE_URL as string | undefined;
  return (fromEnv || PLACEHOLDER_SITE_URL).replace(/\/+$/, '');
}

/**
 * Origin of the backend API (houndly-backend), e.g. https://api.within24.app. The CRA check
 * chat appears on every page only when PUBLIC_API_URL is set; unset means no chat.
 */
export function apiOrigin(): string | null {
  const fromEnv = (import.meta.env?.PUBLIC_API_URL as string | undefined)?.trim();
  return fromEnv ? new URL(fromEnv).origin : null;
}

/**
 * The web app (houndly-app), where people sign up and sign in. PUBLIC_APP_URL overrides it
 * (e.g. a local app); the default is production.
 */
export function appOrigin(): string {
  const fromEnv = (import.meta.env?.PUBLIC_APP_URL as string | undefined)?.trim();
  return new URL(fromEnv || 'https://app.within24.app').origin;
}

/**
 * The app's sign-in page, which is also sign-up: an email link creates the workspace on first
 * use. `?lang=` carries the site's language over, since the app is another origin and does not
 * see the language saved here.
 */
export function appSignInUrl(locale: string): string {
  return `${appOrigin()}/login?lang=${encodeURIComponent(locale)}`;
}

/** PUBLIC_ALLOW_INDEXING=true turns indexing on (launch, L5). Anything else means off. */
export function allowIndexing(): boolean {
  return parseAllowIndexing(import.meta.env?.PUBLIC_ALLOW_INDEXING as string | undefined);
}

export interface GoogleAdsConfig {
  /** The Google Ads tag ID, e.g. AW-123456789. */
  id: string;
  /** Conversion label for "Start free" (sign-up), or null when not set up. */
  signupLabel: string | null;
  /** Conversion label for leads (early access, Incident Kit, AI analysis, CRA check), or null. */
  leadLabel: string | null;
}

/**
 * Google Ads, on only in production builds with PUBLIC_GOOGLE_ADS_ID set (AW-…). With it unset
 * there is no consent banner, no tag and no extra CSP hosts.
 */
export function googleAds(): GoogleAdsConfig | null {
  const env = import.meta.env ?? {};
  return parseGoogleAds({
    id: env.PUBLIC_GOOGLE_ADS_ID as string | undefined,
    signupLabel: env.PUBLIC_GOOGLE_ADS_SIGNUP_LABEL as string | undefined,
    leadLabel: env.PUBLIC_GOOGLE_ADS_LEAD_LABEL as string | undefined,
    prod: !!env.PROD,
  });
}

export function parseGoogleAds(raw: {
  id: string | undefined;
  signupLabel: string | undefined;
  leadLabel: string | undefined;
  prod: boolean;
}): GoogleAdsConfig | null {
  const id = raw.id?.trim();
  if (!raw.prod || !id || !/^AW-\d+$/.test(id)) return null;
  const label = (v: string | undefined) => {
    const x = v?.trim();
    return x && /^[\w-]+$/.test(x) ? x : null;
  };
  return { id, signupLabel: label(raw.signupLabel), leadLabel: label(raw.leadLabel) };
}

/** Every host the Google Ads tag needs, per CSP directive. */
export function googleAdsCspHosts(): {
  script: string[];
  connect: string[];
  img: string[];
  frame: string[];
} {
  const g = site.googleAds;
  const tlds = g.googleTlds.map((tld) => `https://www.google.${tld}`);
  return {
    script: [...g.scriptHosts],
    connect: [...g.connectHosts, ...tlds],
    img: [...g.connectHosts.filter((h) => h !== 'https://ad.doubleclick.net'), ...tlds],
    frame: [...g.frameHosts],
  };
}
