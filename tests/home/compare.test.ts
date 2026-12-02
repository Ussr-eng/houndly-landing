import { describe, expect, it } from 'vitest';
import { compareSizes, defaultCompareSize, teamCost } from '../../src/lib/home/compare';

describe('teamCost', () => {
  it('picks the smallest plan that covers the team', () => {
    expect(teamCost(5)).toMatchObject({ plan: 'starter', ours: 49, theirs: 145 });
    expect(teamCost(6)).toMatchObject({ plan: 'team', ours: 149, theirs: 174 });
    expect(teamCost(20)).toMatchObject({ plan: 'team', ours: 149, theirs: 580 });
  });

  it('keeps our bar visible and never longer than theirs', () => {
    expect(teamCost(20).share).toBeCloseTo(149 / 580);
    expect(teamCost(1).share).toBe(1);
  });

  it('refuses team sizes no plan covers', () => {
    expect(() => teamCost(21)).toThrow(RangeError);
    expect(() => teamCost(0)).toThrow(RangeError);
  });

  it('offers only sizes a plan covers, the default among them', () => {
    for (const n of compareSizes) expect(() => teamCost(n)).not.toThrow();
    expect(compareSizes).toContain(defaultCompareSize);
  });
});
