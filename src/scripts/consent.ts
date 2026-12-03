// The cookie banner for Google Ads. Shown until the visitor answers; "Allow" loads the Google
// tag (src/lib/ads.ts), "Don't allow" loads nothing. "Cookie settings" in the footer asks again.

import { denyAds, loadAds, type AdsSetup } from '../lib/ads';
import { readConsent, saveConsent, type ConsentChoice } from '../lib/consent';

export function enhanceConsent(): void {
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  if (!banner) return; // Google Ads is off: no banner, no tag.
  const setup: AdsSetup = {
    id: banner.dataset['adsId'] ?? '',
    signupLabel: banner.dataset['signupLabel'] || null,
    leadLabel: banner.dataset['leadLabel'] || null,
  };
  const scriptSrc = banner.dataset['scriptSrc'] ?? '';
  if (!setup.id || !scriptSrc) return;

  const apply = (choice: ConsentChoice) => {
    if (choice === 'granted') loadAds(setup, scriptSrc);
    else denyAds();
  };
  const answer = (choice: ConsentChoice) => {
    saveConsent(choice);
    banner.hidden = true;
    apply(choice);
  };

  banner.querySelector('[data-consent-allow]')?.addEventListener('click', () => answer('granted'));
  banner.querySelector('[data-consent-deny]')?.addEventListener('click', () => answer('denied'));
  document.querySelectorAll('[data-consent-open]').forEach((button) =>
    button.addEventListener('click', () => {
      banner.hidden = false;
      banner.querySelector<HTMLButtonElement>('[data-consent-allow]')?.focus();
    }),
  );

  const stored = readConsent();
  if (stored) apply(stored);
  else banner.hidden = false;
}
