// Opsgenie's end of support, as Atlassian announced it (checked 2026-12-04): access is shut off
// on 5 April 2027. Used for the countdown on /opsgenie-end-of-support/.
import { DateTime } from 'luxon';

/** The day Atlassian switches Opsgenie off (ISO date). */
export const OPSGENIE_END_OF_SUPPORT = '2027-04-05';

/**
 * Whole calendar days from `now` until the end of support, counted in `zone`. The day itself
 * counts as 0; after it the result is negative.
 */
export function daysUntilOpsgenieEnd(now: Date, zone = 'UTC'): number {
  const today = DateTime.fromJSDate(now, { zone }).startOf('day');
  const end = DateTime.fromISO(OPSGENIE_END_OF_SUPPORT, { zone }).startOf('day');
  return Math.round(end.diff(today, 'days').days);
}

export type OpsgeniePageId = 'end' | 'import' | 'vs';

/** The three Opsgenie pages (locale-neutral paths). */
export const opsgeniePaths: Record<OpsgeniePageId, string> = {
  end: '/opsgenie-end-of-support/',
  import: '/opsgenie-import/',
  vs: '/opsgenie-vs-within24/',
};
