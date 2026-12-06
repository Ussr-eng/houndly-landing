// Plans (/pricing/, the home page, /on-call/, /opsgenie-alternative/). Prices are a hypothesis the owner may
// change; plan names, descriptions and features are copy and live in src/i18n/en.ts under pricing.plans.
// Early access is free: paid plans open sign-up in the web app (owner decision, 2026-11-29).
// No Product/Offer structured data: these prices cannot be bought yet.

export type PlanId = 'free' | 'starter' | 'team';

export interface Plan {
  id: PlanId;
  /** Whole euros per period; 0 for free. */
  price: number;
  period: 'month' | null;
  highlighted: boolean;
  /** 'signup' opens sign-up in the web app; 'calculator' links to the calculator. */
  action: 'signup' | 'calculator';
  /** How many people can be on call (the plan's size line in en.ts pricing.planSize). */
  peopleOnCall: number | null;
  /** Phone calls a month included (the same size line). */
  callsPerMonth: number | null;
}

export const plans: readonly Plan[] = [
  {
    id: 'free',
    price: 0,
    period: null,
    highlighted: false,
    action: 'calculator',
    peopleOnCall: null,
    callsPerMonth: null,
  },
  {
    id: 'starter',
    price: 49,
    period: 'month',
    highlighted: false,
    action: 'signup',
    peopleOnCall: 5,
    callsPerMonth: 100,
  },
  {
    id: 'team',
    price: 149,
    period: 'month',
    highlighted: true,
    action: 'signup',
    peopleOnCall: 20,
    callsPerMonth: 500,
  },
];

export const paidPlanIds = plans.filter((p) => p.action === 'signup').map((p) => p.id);

export function isPaidPlanId(value: string): value is PlanId {
  return (paidPlanIds as string[]).includes(value);
}

/** The starter plan, used for the "per team, not per person" line on /pricing/ and /on-call/. */
export const starterPlan: Plan = (() => {
  const plan = plans.find((p) => p.id === 'starter');
  if (!plan) throw new Error('pricing: the starter plan is missing');
  return plan;
})();

/**
 * What a team would pay on an on-call tool that charges per person: the home page compares it
 * with our price per team. A common list price for one responder, in US dollars a month billed
 * yearly (Better Stack Responder, read on 2026-11-29). The site does not name the tool.
 */
export const perPersonReference = { pricePerPerson: 29, currency: 'USD' } as const;
