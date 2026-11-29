// Links into the web app's sign-up (data-signup="<place>"): count the click, then follow the link.
// One listener on the document, so links anywhere on the page (header, hero, plans) are covered.

import { track } from '../lib/analytics';

let ready = false;

export function enhanceSignupLinks(): void {
  if (ready) return;
  ready = true;
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-signup]');
    if (link) track('signup_clicked', { place: link.dataset['signup'] ?? 'unknown' });
  });
}
