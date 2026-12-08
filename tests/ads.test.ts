// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { conversionTarget, denyAds, loadAds, reportConversion } from '../src/lib/ads';
import {
  CONSENT_MAX_AGE_DAYS,
  CONSENT_VERSION,
  parseConsent,
  serializeConsent,
} from '../src/lib/consent';
import { buildCsp } from '../src/lib/csp';
import { googleAdsCspHosts, parseGoogleAds } from '../src/config/site';

const setup = { id: 'AW-123', signupLabel: 'sign', leadLabel: 'lead' };

describe('parseGoogleAds', () => {
  const base = { signupLabel: ' sign ', leadLabel: undefined, prod: true };
  it('is off without a valid AW- id or outside production', () => {
    expect(parseGoogleAds({ ...base, id: undefined })).toBeNull();
    expect(parseGoogleAds({ ...base, id: 'G-123' })).toBeNull();
    expect(parseGoogleAds({ ...base, id: 'AW-123', prod: false })).toBeNull();
  });
  it('reads the id and the labels', () => {
    expect(parseGoogleAds({ ...base, id: ' AW-123 ' })).toEqual({
      id: 'AW-123',
      signupLabel: 'sign',
      leadLabel: null,
    });
  });
});

describe('conversionTarget', () => {
  it('maps sign-up and lead events to their labels', () => {
    expect(conversionTarget(setup, 'signup_clicked')).toBe('AW-123/sign');
    expect(conversionTarget(setup, 'waitlist_submitted')).toBe('AW-123/lead');
    expect(conversionTarget(setup, 'kit_requested')).toBe('AW-123/lead');
    expect(conversionTarget(setup, 'calculator_opened')).toBeNull();
    expect(conversionTarget({ ...setup, leadLabel: null }, 'kit_requested')).toBeNull();
  });
});

describe('consent storage', () => {
  const now = new Date('2026-12-03T12:00:00Z');
  it('round-trips a fresh answer', () => {
    expect(parseConsent(serializeConsent('granted', now), now)).toBe('granted');
    expect(parseConsent(serializeConsent('denied', now), now)).toBe('denied');
  });
  it('asks again when the answer is old, from another version or broken', () => {
    const old = new Date(now.getTime() - (CONSENT_MAX_AGE_DAYS + 1) * 86_400_000);
    expect(parseConsent(serializeConsent('granted', old), now)).toBeNull();
    expect(
      parseConsent(JSON.stringify({ v: CONSENT_VERSION + 1, choice: 'granted', at: now }), now),
    ).toBeNull();
    expect(parseConsent('{', now)).toBeNull();
    expect(parseConsent(null, now)).toBeNull();
  });
});

describe('loading the tag', () => {
  afterEach(() => {
    delete window.w24Ads;
    delete window.gtag;
    delete window.dataLayer;
    document.head.innerHTML = '';
  });

  it('sends nothing before consent', () => {
    reportConversion('signup_clicked');
    expect(window.dataLayer).toBeUndefined();
    expect(document.querySelector('script')).toBeNull();
  });

  it('starts denied, grants ad storage only, then reports conversions', () => {
    loadAds(setup, 'https://www.googletagmanager.com/gtag/js');
    const calls = (window.dataLayer ?? []).map((a) => [...(a as IArguments)]);
    expect(calls[0]).toEqual([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ]);
    expect(calls[1]).toEqual([
      'consent',
      'update',
      { ad_storage: 'granted', ad_user_data: 'granted' },
    ]);
    expect(document.querySelector('script')?.getAttribute('src')).toBe(
      'https://www.googletagmanager.com/gtag/js?id=AW-123',
    );
    const gtag = vi.fn();
    window.gtag = gtag;
    reportConversion('signup_clicked');
    expect(gtag).toHaveBeenCalledWith('event', 'conversion', {
      send_to: 'AW-123/sign',
      transport_type: 'beacon',
    });
    denyAds();
    gtag.mockClear();
    reportConversion('signup_clicked');
    expect(gtag).not.toHaveBeenCalledWith('event', 'conversion', expect.anything());
  });
});

describe('withdrawing consent', () => {
  it('removes the Google tag’s cookies and leaves the others', () => {
    document.cookie = '_gcl_au=1.1.123; path=/';
    document.cookie = '_gcl_aw=GCL.1.abc; path=/';
    document.cookie = 'other=keep; path=/';
    denyAds();
    expect(document.cookie).toBe('other=keep');
    document.cookie = 'other=; Max-Age=0; path=/';
  });
});

describe('CSP with Google Ads', () => {
  it('lists the Google hosts in each directive', () => {
    const ads = googleAdsCspHosts();
    const csp = buildCsp({
      scriptHashes: [],
      scriptHosts: ads.script,
      connectHosts: ads.connect,
      frameHosts: ads.frame,
      imgHosts: ads.img,
    });
    expect(csp).toMatch(/script-src [^;]*https:\/\/www\.googletagmanager\.com/);
    expect(csp).toMatch(/img-src 'self' data: [^;]*https:\/\/googleads\.g\.doubleclick\.net/);
    expect(csp).toMatch(/connect-src [^;]*https:\/\/www\.google\.de/);
    expect(csp).toContain('frame-src https://www.googletagmanager.com');
  });
});
