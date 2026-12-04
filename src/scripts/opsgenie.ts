// The countdown on /opsgenie-end-of-support/: the build wrote the number of days; this brings it
// up to date in the visitor's own time zone. Changes once a day at most, so nothing is announced.
import { daysUntilOpsgenieEnd } from '../lib/opsgenie';

export function enhanceCountdown(): void {
  const box = document.querySelector<HTMLElement>('[data-countdown]');
  const number = box?.querySelector<HTMLElement>('[data-count-n]');
  if (!box || !number) return;
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const days = daysUntilOpsgenieEnd(new Date(), zone);
  if (days > 0) {
    number.textContent = String(days);
    return;
  }
  const value = number.parentElement;
  if (value) value.textContent = box.dataset.over ?? '';
}
