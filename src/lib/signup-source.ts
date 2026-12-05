// Where a sign-up came from, carried in the "Start free" link to the web app, which sends it to
// the backend with the sign-in request; the workspace keeps it (houndly-backend
// app/milestones/source.py has the same keys). No cookie or storage: only what this page knows
// right now. The email stays in the hash and never goes here.

export const SOURCE_KEYS = [
  'page',
  'place',
  'ref',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
] as const;

export type SignupSource = Partial<Record<(typeof SOURCE_KEYS)[number], string>>;

const MAX = 200;

/** The source of a click on `place`, from the page's path, query and referrer. Pure. */
export function signupSource(
  place: string,
  pathname: string,
  search: string,
  referrer: string,
  ownHost: string,
): SignupSource {
  const out: SignupSource = { page: pathname, place };
  const params = new URLSearchParams(search);
  for (const key of SOURCE_KEYS) {
    if (!key.startsWith('utm_') && key !== 'gclid') continue;
    const value = params.get(key)?.trim();
    if (value) out[key] = value;
  }
  try {
    const host = referrer ? new URL(referrer).hostname : '';
    // Another site only: our own pages say nothing about where the visit started.
    if (host && host !== ownHost && !host.endsWith(`.${ownHost}`)) out.ref = host;
  } catch {
    // A referrer that is not a URL: leave it out.
  }
  for (const key of SOURCE_KEYS) {
    const value = out[key];
    if (value !== undefined) out[key] = value.slice(0, MAX);
  }
  return out;
}

/** `url` (the web app's sign-in page) with the source added to its query. Keeps the hash. */
export function withSource(url: string, source: SignupSource): string {
  const u = new URL(url);
  for (const key of SOURCE_KEYS) {
    const value = source[key];
    if (value) u.searchParams.set(key, value);
  }
  return u.toString();
}

/** The source of a click on this page. */
export function currentSource(place: string): SignupSource {
  return signupSource(
    place,
    window.location.pathname,
    window.location.search,
    document.referrer,
    window.location.hostname,
  );
}
