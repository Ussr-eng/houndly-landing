import { describe, expect, it } from 'vitest';
import { daysUntilOpsgenieEnd } from '../src/lib/opsgenie';

describe('daysUntilOpsgenieEnd', () => {
  it('counts whole days to 5 April 2027', () => {
    expect(daysUntilOpsgenieEnd(new Date('2026-12-04T15:00:00Z'))).toBe(122);
  });

  it('is 1 the day before and 0 on the day', () => {
    expect(daysUntilOpsgenieEnd(new Date('2027-04-04T23:59:00Z'))).toBe(1);
    expect(daysUntilOpsgenieEnd(new Date('2027-04-05T00:00:00Z'))).toBe(0);
  });

  it('counts in the given zone, across the March clock change', () => {
    // 4 April 22:30 UTC is already 5 April in Berlin (UTC+2 after 29 March 2027).
    expect(daysUntilOpsgenieEnd(new Date('2027-04-04T22:30:00Z'), 'Europe/Berlin')).toBe(0);
    expect(daysUntilOpsgenieEnd(new Date('2027-03-28T12:00:00Z'), 'Europe/Berlin')).toBe(8);
  });

  it('goes negative after the date', () => {
    expect(daysUntilOpsgenieEnd(new Date('2027-04-07T12:00:00Z'))).toBe(-2);
  });
});

import { og } from '../src/i18n/opsgenie';
import { locales } from '../src/i18n/config';
import { DESCRIPTION_MAX, TITLE_MAX } from '../src/lib/seo/build';

describe('Opsgenie page strings', () => {
  for (const locale of locales) {
    for (const page of ['end', 'import', 'vs'] as const) {
      it(`${locale} ${page}: title and description fit`, () => {
        const s = og(locale)[page];
        expect(s.title.length).toBeLessThanOrEqual(TITLE_MAX);
        expect(s.description.length).toBeLessThanOrEqual(DESCRIPTION_MAX);
      });
    }
  }
});

describe('Opsgenie pages: the offer near the top', () => {
  for (const locale of locales) {
    it(`${locale}: the line under the lead names the product and stays short`, () => {
      const short = og(locale).common.cta.short;
      expect(short).toContain('Within24');
      expect(short).toContain('Opsgenie');
      // Three lines at most on a 360px phone, so the button stays above the cookie bar.
      expect(short.length).toBeLessThanOrEqual(120);
    });

    it(`${locale}: the end-of-support page says what Within24 is in its sign-up box`, () => {
      const { heading, text } = og(locale).end.cta;
      expect(heading).toContain('Within24');
      expect(text).toContain('Opsgenie');
    });
  }
});
