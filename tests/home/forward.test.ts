import { describe, expect, it } from 'vitest';
import { calculatorTarget, startUrl } from '../../src/scripts/home';

describe('calculatorTarget', () => {
  it('forwards an old calculator link with its query', () => {
    const search = '?aware=2026-10-01T09:00Z&country=be&events=cra.severe_incident&rules=v1';
    expect(calculatorTarget(search)).toBe(`/deadlines/${search}`);
  });

  it('keeps the home page for other queries', () => {
    expect(calculatorTarget('')).toBeNull();
    expect(calculatorTarget('?plan=team')).toBeNull();
  });
});

describe('startUrl', () => {
  it('puts the address in the hash, never in the query', () => {
    const url = startUrl('https://app.within24.app/login', 'de', ' anna+on-call@acme.io ');
    expect(url).toBe('https://app.within24.app/login?lang=de#email=anna%2Bon-call%40acme.io');
  });

  it('opens the sign-in page as it is when nothing was typed', () => {
    expect(startUrl('https://app.within24.app/login', 'en', '  ')).toBe(
      'https://app.within24.app/login?lang=en',
    );
  });
});
