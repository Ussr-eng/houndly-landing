import { describe, expect, it } from 'vitest';
import {
  completeCard,
  firstSentence,
  headlineParts,
  headlineSize,
  ogImagePath,
  parseCard,
} from '../src/lib/og/card';

describe('ogImagePath', () => {
  it.each([
    ['', '/', '/og/home.png'],
    ['de', '/', '/og/de/home.png'],
    ['', '/pricing/', '/og/pricing.png'],
    ['fr', '/opsgenie-import/', '/og/fr/opsgenie-import.png'],
    ['', '/guides/opsgenie-migration/', '/og/guides/opsgenie-migration.png'],
    ['', '/404/', '/og/404.png'],
  ])('(%s, %s) -> %s', (prefix, neutral, expected) => {
    expect(ogImagePath(prefix, neutral)).toBe(expected);
  });
});

describe('firstSentence', () => {
  it('keeps the first sentence', () => {
    expect(firstSentence('Opsgenie shuts down on 5 April 2027. The dates and options.')).toBe(
      'Opsgenie shuts down on 5 April 2027.',
    );
  });
  it('adds the second when the first is very short', () => {
    expect(firstSentence('Free. No card needed for the first month. More.')).toBe(
      'Free. No card needed for the first month.',
    );
  });
  it('returns text without a full stop as is', () => {
    expect(firstSentence('  Report templates and checklists ')).toBe(
      'Report templates and checklists',
    );
  });
});

describe('headlineParts', () => {
  it('colours the given part', () => {
    expect(headlineParts('On-call for the whole team. One price.', 'One price.')).toEqual([
      { text: 'On-call for the whole team. ', accent: false },
      { text: 'One price.', accent: true },
    ]);
  });
  it('colours the part after a colon when nothing is given', () => {
    expect(headlineParts('Within24 vs Opsgenie: an honest comparison')).toEqual([
      { text: 'Within24 vs Opsgenie: ', accent: false },
      { text: 'an honest comparison', accent: true },
    ]);
  });
  it('handles the French space before the colon', () => {
    expect(headlineParts('Within24 vs Opsgenie : une comparaison honnête')[1]).toEqual({
      text: 'une comparaison honnête',
      accent: true,
    });
  });
  it('ignores a highlight that is not in the headline', () => {
    expect(headlineParts('Pricing', '€49')).toEqual([{ text: 'Pricing', accent: false }]);
  });
});

describe('headlineSize', () => {
  it('shrinks as the headline grows', () => {
    const sizes = [20, 40, 60, 80, 120].map((n) => headlineSize('x'.repeat(n)));
    expect(sizes).toEqual([...sizes].sort((a, b) => b - a));
    expect(sizes[0]).toBe(96);
  });
});

describe('completeCard and parseCard', () => {
  it('fills gaps from the page and survives a round trip through JSON', () => {
    const card = completeCard(
      { highlight: 'One price.' },
      {
        title: 'A title',
        description: 'This first part is long enough to stand alone. Second part.',
        kicker: 'Pricing',
      },
    );
    expect(card).toMatchObject({
      kicker: 'Pricing',
      headline: 'A title',
      sub: 'This first part is long enough to stand alone.',
    });
    expect(parseCard(JSON.stringify(card))).toEqual({ ...card, accent: 'blue' });
  });
  it('rejects malformed cards', () => {
    expect(parseCard('{')).toBeNull();
    expect(parseCard('{"headline": 1}')).toBeNull();
  });
});
