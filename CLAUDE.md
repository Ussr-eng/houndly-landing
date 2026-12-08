# Within24 — landing site (folder `landing/`, own git repository)

Within24 (written exactly like that) is the brand; the domain is within24.app. Keep the brand in one
config file (`src/config/site.ts`) so it can be replaced in minutes. Infrastructure names (repository
`houndly-landing`, Cloudflare Pages project `houndly-landing`) keep the old codename.

## Goal

A marketing site for a SaaS that tracks EU regulatory reporting deadlines (Cyber Resilience Act, NIS2, GDPR)
and wakes the on-call person. The site has three jobs:

1. Bring search traffic with a free deadline calculator and helpful articles.
2. Turn readers into leads: the Incident Kit (report templates + checklists) in exchange for an email.
3. Measure purchase intent: public prices on `/pricing/` whose plan buttons open sign-up in the web app
   (`buy_clicked` with the plan).

The header's "Log in" and "Start free" lead to the web app's sign-in page (`appSignInUrl()`,
app.within24.app/login?lang=<locale>), which is also sign-up: the email link creates the workspace.

The home page (`/`) is the entry to the funnel and stays short: the offer (on-call
for the whole team at one price, EU reporting deadlines built in) with a "Start for free" email field
that opens the web app's sign-in with the address in `#email=`, product screens drawn in HTML, the tools
it works with, the price per team against a per-person tool, a row of feature cards, the AI guide and
folded questions. The calculator lives on `/deadlines/`.

Every page must be fully readable by Google without running JavaScript.

## Stack

- Astro (static output, SSG) + TypeScript (strict).
- React only as islands for interactive parts (the calculator, forms). Everything else is plain Astro components.
- Articles: Markdown/MDX in Astro content collections with a typed frontmatter schema (zod).
- Dates and time zones: Luxon (IANA zones, DST-safe). Never use raw `Date` arithmetic for deadlines.
- Tests: Vitest for the rules module and calculator logic.
- Styling: plain CSS with custom properties (design tokens in one file). No UI kit.
- Hosting: Cloudflare Pages. Analytics: a cookieless, privacy-friendly tool (Plausible or Umami).
- Google Ads (owner decision, 2026-12-03): conversion tag (gtag.js) only when `PUBLIC_GOOGLE_ADS_ID` is set,
  and only after the visitor presses "Allow" in the ad cookies banner (Consent Mode v2, basic mode:
  nothing from Google loads before consent; ad personalisation and analytics storage stay denied).
  Conversions: `signup_clicked` (sign-up label), `waitlist_submitted`, `kit_requested`, `fit_check_emailed`,
  `cra_check_started` (lead label). The banner and "Cookie settings" in the footer exist only while it is on.
- Package manager: pnpm. Pin exact dependency versions.

## SEO rules (non-negotiable)

1. Static HTML for every page. The calculator island renders its default state on the server
   (`client:load` or `client:visible`), so the form, labels and an example result table exist in the HTML.
2. Every page has a unique `<title>` (≤ 60 chars), meta description (≤ 155 chars), canonical URL, Open Graph
   and Twitter tags, and one `<h1>`.
3. Clean URLs: `/` (home), `/deadlines/` (calculator), `/guides/<slug>/`, `/pricing/`, `/incident-kit/`. Trailing slash, lowercase,
   English slugs. Locale prefix for future languages (`/de/...`); English has no prefix.
4. `sitemap.xml` (via @astrojs/sitemap) and `robots.txt`. `hreflang` tags once a second language exists.
5. JSON-LD: `WebApplication` on the calculator page, `Article` (with `datePublished`, `dateModified`, author)
   on guides, `BreadcrumbList` on guides, `WebSite` (name "Within24", other spellings) and
   `Organization` on the home page; the home page's `<title>` starts with the brand. Do not rely
   on FAQ rich results. `/llms.txt` (`src/pages/llms.txt.ts`) lists the main pages for AI
   assistants from the pages' own titles and descriptions; add a new key page there.
6. Internal links: every guide links to the calculator and to 2–3 related guides; the calculator page links
   to the main guides.
7. Performance budget: Lighthouse ≥ 95 for Performance, SEO and Accessibility on mobile. Self-host fonts,
   no layout shift, images as AVIF/WebP with width/height set.
8. Every guide shows "Last verified: <date>" and a sources list with links to official texts
   (EUR-Lex, ENISA, European Commission, national authorities).
9. Link previews: every page in every language gets its own 1200×630 `og:image`, drawn after the
   build (`scripts/og-images.ts`, `src/lib/og/`) in the "poster" look (owner pick 2026-12-06):
   brand, a short label, the headline with one part in colour, a short line, the domain. A page
   describes its preview with BaseLayout's `ogCard` (gaps come from the title and description).
   Preview images are never committed.

## Deadline rules (shared with the backend)

- Until the backend is deployed, the source of truth for rules is this repository's `rules/`
  (`v1.json` + shared test cases in `rules/cases/`). Edit it here, then run `pnpm relock-rules` to
  record the new checksums. When the backend goes live, copy `rules/` into `../backend/rules/`; from
  then on the backend is the source again and `rules/` is updated only by `pnpm sync-rules`.
- A test checks that `rules/` matches its recorded checksum and `rule_version`; the calculator shows
  that version in the footer.
- Keep the JSON framework-neutral (no TypeScript-only constructs): the backend reads the same file.
- Each rule: `regime` (CRA | NIS2 | GDPR), `event_type`, `stage` (early_warning | notification | final_report),
  `anchor` (`aware_at` | `fix_available_at` | `notification_submitted_at`), `offset` (`{ "hours": 24 }` or
  `{ "months": 1 }`), `source_url`, `verified_at` (null until checked), `notes`.
- One pure function `computeDeadlines(input, rules)` — no side effects, no current time inside it
  (pass `now` in). Output matches the shared contract exactly (`rule_id`, `status`, `due_at` in UTC or
  `waiting_for`); a separate `presentDeadlines()` adds display values in the user's and the reporting zone.
- Anchors that are not known yet (fix not available, notification not submitted) produce a deadline with
  status "waiting for <anchor>". The UI shows a hint about what to enter — never a date or an estimate
  (as in `rules/README.md`).
- Conservative interpretation: hour offsets are exact (`aware_at + 24h`), no rounding or holiday extensions.
  Month offsets use calendar months; define and test the end-of-month rule (e.g. Jan 31 + 1 month).
- Every rule stays `TODO(verify)` until checked against the official legal text. The site footer shows the
  rules version and verification date.
- Tests: every regime/event/stage, DST transitions in at least Europe/Berlin and America/New_York,
  end-of-month, early submission of the notification moving the final-report deadline, invalid input.

## Calculator UX

- Inputs: "became aware at" (defaults to now) + time zone (defaults to browser zone, editable),
  event type, applicable regimes (checkboxes, with a 3-question helper), optional "fix available at"
  and "notification submitted at".
- Output: one row per deadline with local time, UTC, live countdown and overdue state;
  `.ics` download (per deadline and all); "Copy link" with state in the URL query (no personal data).
- Below the result: the bridge to the product ("Deadlines calculated. Who wakes up at 3 a.m.?") and the
  Incident Kit form.
- No "not legal advice" disclaimer on the site (owner decision, 2026-10-27). While any rule is unverified, the result shows the "rules not yet verified" notice.
- Accessible: real labels, keyboard usable, countdown not announced every second to screen readers.

## Forms and analytics

- Incident Kit form: email (required), company, product type, applicable laws. Double opt-in.
  Provider is an open decision — propose options in the plan; keep it behind one small adapter.
- Early-access form: no page shows it since 2026-12-07 (owner decision: sign-up is open, so
  `/early-access/` was removed and `public/_redirects` sends it to `/pricing/`). The form
  (`SubscribeForm list="waitlist"`) and its server handler stay: email, then one-click answers for
  what you ship, company size, on-call tool today and whether you sell in the EU, the plan, and an
  optional free-text note.
- Custom analytics events: `calculator_opened`, `calculator_calculated`, `ics_downloaded`, `link_copied`,
  `kit_requested`, `buy_clicked` (with plan), `waitlist_submitted`, and for the CRA check chat
  `cra_check_opened`, `cra_check_started`, `cra_check_answered` (with verdict), `cra_check_pain`, and for the AI guide on the home page
  `fit_check_asked`, `fit_check_answered` (with verdict), `fit_check_emailed`, for the "Ask our AI"
  chat `ask_opened`, `ask_asked`, `ask_answered` (with kind), and
  `signup_clicked` (with place) for "Start free" links into the web app, and for what visitors
  look at (each once per page view): `faq_opened` (question), `section_viewed`, `article_read`
  (depth 25/50/75/100), `nav_clicked`, `outbound_clicked` (host), `language_switched`.
- "Start free" links carry where the visit came from (`src/lib/signup-source.ts`: page, place,
  external referrer host, utm parameters, gclid) in the query to the web app's sign-in page; the
  backend keeps it with the new workspace. No cookie or storage for it.
- "Ask our AI" chat (every page, only when `PUBLIC_API_URL` is set): a "Questions? Ask our AI" pill in
  the corner opens a chat that answers any question about Within24 (houndly-backend
  `POST /public/ask`), with no email. On English pages its texts follow the browser's language.
  Answers and questions are rendered as text; off-topic questions get a fixed text; the
  conversation token lives in memory only. Its CRA suggestion opens the CRA check chat.
- CRA check chat (every page except home, only when `PUBLIC_API_URL` is set; opened from the
  "Ask our AI" chat, no launcher of its own): email first, then the
  AI check on the backend (houndly-backend `POST /public/cra-check/*`), then "what hurts most". The
  backend stores everything in its own PostgreSQL; the browser keeps nothing.
- AI guide on the home page (hero, only when `PUBLIC_API_URL` is set): the visitor describes their
  problem and gets a short answer with no email (houndly-backend `POST /public/fit-check`); the full
  analysis comes by email only when asked (`POST /public/fit-check/email`). Module cards light up
  when the answer names them; their ids and statuses match the backend's catalogue.
  Questions are at most 500 characters and 5 per visitor per day (the backend enforces both; the page
  shows the limit from the third question on);
  text that is not about the visitor's problem gets the `off_topic` verdict and a fixed text.
  Everything from the visitor or the model is rendered as text, never as HTML.
- No tracking cookies without consent, no third-party scripts beyond the analytics tool, the form provider
  (Turnstile) and the Google Ads tag after consent. The only other host the browser talks to is our backend API.

## Design direction

- Subject: incident response against legal clocks. The audience is a CTO or lead engineer at a small
  software/device company, possibly reading at night under stress. Clarity beats decoration.
- The one memorable element: the calculator result shown as parallel timelines (one lane per law),
  with "now" moving along them. Keep everything around it quiet.
- Avoid generic AI-site defaults: cream background + serif + terracotta, near-black + acid-green,
  identical rounded cards with soft shadows, all-caps eyebrow labels, "→" on every button.
- Copy: plain English, sentence case, active verbs, no hype. Buttons say exactly what happens.
- Responsive down to 360px, visible focus, `prefers-reduced-motion` respected.
- One dark palette for the whole site (owner decision, 2026-12-01): the home page's deep night, no light theme.
- Product screens (`src/components/home/ProductScreen.astro`) copy the web app: the same menu, page
  layouts, colours and words, filled with the example workspace "Acme" (owner, 2026-12-06: they must
  look like what people get in the app). Their words come from `src/i18n/app/*.json`, generated by
  `node scripts/app-words.mjs ../houndly-app` from the app's dictionaries; never edit those by hand.
  When an app page changes, update its screen and run the script again.

## Task order

L1 skeleton (Astro, layouts, SEO component, sitemap/robots, i18n-ready routing, analytics, deploy)
→ L2 rules module + calculator island + tests
→ L3 guides: content collection + first 4 pillar guides (texts are supplied; do not invent legal facts)
→ L4 Incident Kit page + pricing fake door + forms
→ L5 launch checklist (Search Console, sitemap submitted, Lighthouse, OG images).
Status lives in `TASKS.md`.

## Conventions

- One task at a time: show a plan first and wait for approval, then code, tests, commit, push.
- Never write legal facts from memory into content or rules. Mark anything unverified with `TODO(verify)`.
- This is a standalone git repository. Never modify files outside it (the backend lives in a sibling folder
  and is read only by `pnpm sync-rules`).
- Before finishing a task: `pnpm astro check && pnpm lint && pnpm test && pnpm build`.
