// Consent for Google Ads cookies. The choice lives in localStorage (not a cookie) under
// CONSENT_KEY, with the date, so we ask again after CONSENT_MAX_AGE_DAYS. Nothing Google
// loads before the visitor presses "Allow" (Consent Mode v2, basic mode).

export const CONSENT_KEY = 'w24-consent';
/** Bump when the banner asks for something new: older answers are asked again. */
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_DAYS = 180;

export type ConsentChoice = 'granted' | 'denied';

export interface StoredConsent {
  v: number;
  choice: ConsentChoice;
  /** ISO time of the answer. */
  at: string;
}

/** The stored answer if it is still valid at `now`, else null (ask again). */
export function parseConsent(raw: string | null, now: Date): ConsentChoice | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<StoredConsent>;
    if (data.v !== CONSENT_VERSION) return null;
    if (data.choice !== 'granted' && data.choice !== 'denied') return null;
    const at = Date.parse(String(data.at));
    if (Number.isNaN(at)) return null;
    const age = now.getTime() - at;
    if (age < 0 || age > CONSENT_MAX_AGE_DAYS * 86_400_000) return null;
    return data.choice;
  } catch {
    return null;
  }
}

export function serializeConsent(choice: ConsentChoice, now: Date): string {
  const data: StoredConsent = { v: CONSENT_VERSION, choice, at: now.toISOString() };
  return JSON.stringify(data);
}

export function readConsent(now = new Date()): ConsentChoice | null {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY), now);
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice, now = new Date()): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, serializeConsent(choice, now));
  } catch {
    // Private mode or blocked storage: the banner simply shows again next time.
  }
}
