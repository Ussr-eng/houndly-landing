// Google Ads conversions through gtag.js. The tag is loaded only after the visitor allowed ad
// cookies (see src/lib/consent.ts and src/scripts/consent.ts); before that, and when Google Ads
// is off, every function here does nothing.

import type { AnalyticsEvent } from './analytics';

export interface AdsSetup {
  id: string;
  signupLabel: string | null;
  leadLabel: string | null;
}

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    /** Set once the tag has loaded with consent; conversions go only then. */
    w24Ads?: AdsSetup;
  }
}

/** Which analytics events count as a Google Ads conversion, and of which kind. */
export const conversionKinds: Partial<Record<AnalyticsEvent, 'signup' | 'lead'>> = {
  signup_clicked: 'signup',
  waitlist_submitted: 'lead',
  kit_requested: 'lead',
  fit_check_emailed: 'lead',
  cra_check_started: 'lead',
};

/** The gtag send_to for this event, or null when it is not a conversion or has no label. */
export function conversionTarget(setup: AdsSetup, event: string): string | null {
  const kind = conversionKinds[event as AnalyticsEvent];
  if (!kind) return null;
  const label = kind === 'signup' ? setup.signupLabel : setup.leadLabel;
  return label ? `${setup.id}/${label}` : null;
}

/** Report a conversion for this event if the visitor allowed ad cookies. Never throws. */
export function reportConversion(event: string): void {
  try {
    if (typeof window === 'undefined') return;
    const setup = window.w24Ads;
    if (!setup || typeof window.gtag !== 'function') return;
    const sendTo = conversionTarget(setup, event);
    // Beacon: the "Start free" links leave the page right after the click.
    if (sendTo) window.gtag('event', 'conversion', { send_to: sendTo, transport_type: 'beacon' });
  } catch {
    // Ads must never break the page.
  }
}

/**
 * Load gtag.js with Consent Mode v2: everything denied by default, then ad storage and ad
 * user data granted (the visitor allowed them). Ad personalisation and analytics stay denied:
 * we measure which ads bring sign-ups, nothing more.
 */
export function loadAds(setup: AdsSetup, scriptSrc: string): void {
  if (window.w24Ads) return;
  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  const gtag: Gtag = function () {
    // gtag.js reads the arguments object, not an array.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' });
  gtag('js', new Date());
  gtag('config', setup.id, { allow_ad_personalization_signals: false });
  window.w24Ads = setup;
  const script = document.createElement('script');
  script.async = true;
  script.src = `${scriptSrc}?id=${encodeURIComponent(setup.id)}`;
  document.head.appendChild(script);
}

/** After "Don't allow" or withdrawing: tell a loaded tag to stop and send no more conversions. */
export function denyAds(): void {
  try {
    window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied' });
    delete window.w24Ads;
  } catch {
    // Ads must never break the page.
  }
}
