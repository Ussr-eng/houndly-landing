// "Start free with {plan}" links open sign-up in the web app. Count which plan was clicked
// (buy_clicked {plan}) before the browser follows the link; signup_clicked is sent too, by
// src/scripts/signup.ts. Where the early-access form is shown, ?plan= preselects its plan.

import { track } from '../lib/analytics';
import { isPaidPlanId } from '../config/pricing';

export function enhancePlanButtons(): void {
  const fromUrl = new URLSearchParams(window.location.search).get('plan');
  const sel = document.querySelector<HTMLSelectElement>('select[data-plan-select]');
  if (sel && fromUrl && isPaidPlanId(fromUrl)) sel.value = fromUrl;

  document.querySelectorAll<HTMLAnchorElement>('a[data-choose-plan]').forEach((link) => {
    link.addEventListener('click', () => {
      const plan = link.dataset['choosePlan'] ?? '';
      if (isPaidPlanId(plan)) track('buy_clicked', { plan });
    });
  });
}
