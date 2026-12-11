// Price for a team on Within24 against a tool that charges per person (home page). Pure.

import { perPersonReference, plans, type PlanId } from '../../config/pricing';

export interface TeamCost {
  people: number;
  /** The smallest paid plan that covers this many people on call. */
  plan: PlanId;
  /** Within24, euros a month for the whole team. */
  ours: number;
  /** The per-person tool, dollars a month. */
  theirs: number;
  /** Our bar's width as a share of theirs, 0–1 (a sliver at least, so it stays visible). */
  share: number;
}

export function teamCost(people: number): TeamCost {
  if (!Number.isInteger(people) || people < 1) throw new RangeError('people must be 1 or more');
  // Paid plans only: the comparison is about what a team pays.
  const plan = plans.find((p) => p.price > 0 && people <= p.peopleOnCall);
  if (!plan) throw new RangeError(`no plan covers ${people} people`);
  const theirs = people * perPersonReference.pricePerPerson;
  return {
    people,
    plan: plan.id,
    ours: plan.price,
    theirs,
    share: Math.max(0.04, Math.min(1, plan.price / theirs)),
  };
}

/** The team sizes the home page offers. Each must be covered by a plan. */
export const compareSizes = [5, 10, 20] as const;
export const defaultCompareSize = 10;
