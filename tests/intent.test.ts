// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { signupSource, withSource } from '../src/lib/signup-source';

describe('signupSource', () => {
  it('takes the page, place, utm parameters, gclid and an outside referrer', () => {
    expect(
      signupSource(
        'header',
        '/opsgenie-end-of-support/',
        '?utm_source=google&utm_medium=cpc&utm_campaign=og&gclid=Cj0&email=a@b.io',
        'https://www.google.com/',
        'within24.app',
      ),
    ).toEqual({
      page: '/opsgenie-end-of-support/',
      place: 'header',
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'og',
      gclid: 'Cj0',
      ref: 'www.google.com',
    });
  });

  it('leaves out our own pages as referrer, broken referrers and empty values', () => {
    const own = signupSource(
      'hero',
      '/',
      '?utm_term=',
      'https://within24.app/pricing/',
      'within24.app',
    );
    expect(own).toEqual({ page: '/', place: 'hero' });
    const sub = signupSource('hero', '/', '', 'https://app.within24.app/', 'within24.app');
    expect(sub.ref).toBeUndefined();
    expect(signupSource('hero', '/', '', 'not a url', 'within24.app').ref).toBeUndefined();
  });

  it('cuts long values', () => {
    const got = signupSource('x', '/', `?utm_campaign=${'a'.repeat(500)}`, '', 'within24.app');
    expect(got.utm_campaign).toHaveLength(200);
  });
});

describe('withSource', () => {
  it('adds the source to the query and keeps lang and the email hash', () => {
    const url = withSource('https://app.within24.app/login?lang=de#email=a%40b.io', {
      page: '/de/',
      place: 'hero-form',
      utm_source: 'google',
    });
    const u = new URL(url);
    expect(u.searchParams.get('lang')).toBe('de');
    expect(u.searchParams.get('page')).toBe('/de/');
    expect(u.searchParams.get('place')).toBe('hero-form');
    expect(u.searchParams.get('utm_source')).toBe('google');
    expect(u.hash).toBe('#email=a%40b.io');
    expect(u.search).not.toContain('a%40b.io');
  });
});

describe('intent events', () => {
  let tracked: [string, Record<string, string> | undefined][];

  beforeEach(() => {
    vi.resetModules();
    tracked = [];
    window.umami = { track: (e, p) => tracked.push([e, p]) };
  });

  afterEach(() => {
    delete window.umami;
    document.body.innerHTML = '';
  });

  it('counts each question opened once and ignores menus', async () => {
    document.body.innerHTML = `
      <header><details class="dd" data-menu><summary>Product</summary></details></header>
      <main><details class="faq__item"><summary>  Do you   import from Opsgenie? </summary><p>Yes</p></details></main>`;
    const { enhanceIntent } = await import('../src/scripts/intent');
    enhanceIntent();
    const [menu, faq] = [...document.querySelectorAll('details')];
    if (!menu || !faq) throw new Error('markup');
    for (const d of [menu, faq, faq]) {
      d.open = false;
      d.open = true;
      d.dispatchEvent(new Event('toggle'));
    }
    expect(tracked).toEqual([['faq_opened', { q: 'Do you import from Opsgenie?', page: '/' }]]);
  });

  it('counts menu links, outside links and language switches, not sign-ups', async () => {
    document.body.innerHTML = `
      <header>
        <a id="nav" href="/pricing/">Pricing</a>
        <a id="up" href="https://app.within24.app/login" data-signup="header">Start free</a>
        <details class="lang" data-menu><ul><li><a id="de" href="/de/" data-set-language="de">Deutsch</a></li></ul></details>
      </header>
      <main><a id="out" href="https://eur-lex.europa.eu/x">CRA</a></main>`;
    const { enhanceIntent } = await import('../src/scripts/intent');
    enhanceIntent();
    for (const id of ['nav', 'up', 'de', 'out']) {
      const a = document.getElementById(id);
      if (!a) throw new Error(id);
      a.addEventListener('click', (e) => e.preventDefault());
      a.click();
    }
    expect(tracked).toEqual([
      ['nav_clicked', { to: '/pricing/', where: 'header', page: '/' }],
      ['language_switched', { to: 'de', page: '/' }],
      ['outbound_clicked', { host: 'eur-lex.europa.eu', page: '/' }],
    ]);
  });

  it('turns scroll position into read depths', async () => {
    const { depthsReached } = await import('../src/scripts/intent');
    expect(depthsReached(0, 1000)).toEqual([]);
    expect(depthsReached(510, 1000)).toEqual([25, 50]);
    expect(depthsReached(980, 1000)).toEqual([25, 50, 75, 100]);
    expect(depthsReached(10, 0)).toEqual([]);
  });
});
