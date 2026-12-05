// Links into the web app's sign-up (data-signup="<place>"): count the click, add where the visit
// came from to the link (src/lib/signup-source.ts), then follow it. One listener on the document,
// so links anywhere on the page (header, hero, plans) are covered.

import { track } from '../lib/analytics';
import { currentSource, withSource } from '../lib/signup-source';

let ready = false;

export function enhanceSignupLinks(): void {
  if (ready) return;
  ready = true;
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-signup]');
    if (!link) return;
    const place = link.dataset['signup'] ?? 'unknown';
    track('signup_clicked', { place });
    try {
      link.href = withSource(link.href, currentSource(place));
    } catch {
      // Never stop the click: the plain link still works.
    }
  });
}
