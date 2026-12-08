// /llms.txt for AI assistants (see src/lib/llms.ts). English only; nothing while indexing is off.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { plans } from '../config/pricing';
import { allowIndexing, site, siteUrl } from '../config/site';
import { fill, t } from '../i18n';
import { og } from '../i18n/opsgenie';
import { publishedGuides } from '../lib/guides';
import { llmsTxt } from '../lib/llms';

export const GET: APIRoute = async () => {
  const headers = { 'Content-Type': 'text/plain; charset=utf-8' };
  if (!allowIndexing()) return new Response(`# ${site.name}\n`, { headers });

  const s = t('en');
  const opsgenie = og('en');
  const url = (path: string) => siteUrl() + path;
  const page = (path: string, text: { title: string; description: string }) => ({
    title: text.title,
    url: url(path),
    description: text.description,
  });

  const planFacts = plans
    .filter((plan) => plan.price > 0 && plan.peopleOnCall !== null && plan.callsPerMonth !== null)
    .map((plan) => {
      const size = fill(s.pricing.planSize, {
        people: plan.peopleOnCall ?? 0,
        calls: plan.callsPerMonth ?? 0,
      });
      return `${s.pricing.plans[plan.id].name}: €${plan.price} a month for the whole team. ${size}.`;
    });

  const guides = publishedGuides(await getCollection('guides'))
    .filter((g) => g.data.locale === 'en')
    .sort((a, b) => a.data.title.localeCompare(b.data.title, 'en'))
    .map((g) => page(`/guides/${g.data.slug}/`, g.data));

  const body = llmsTxt({
    name: site.name,
    summary: s.home.description,
    facts: [...planFacts, s.pricing.noPayment, s.pricing.oncallOnly],
    sections: [
      {
        title: 'Product',
        links: [
          page('/', s.home),
          page('/on-call/', s.oncall),
          page('/pricing/', { title: s.pricing.metaTitle, description: s.pricing.description }),
          page('/cra/', s.cra),
          page('/faq/', s.faqPage),
        ],
      },
      {
        title: 'Moving from Opsgenie',
        links: [
          page('/opsgenie-alternative/', s.opsgenieAlt),
          page('/opsgenie-end-of-support/', opsgenie.end),
          page('/opsgenie-import/', opsgenie.import),
          page('/opsgenie-vs-within24/', opsgenie.vs),
        ],
      },
      { title: 'Free tools', links: [page('/deadlines/', s.deadlinesPage)] },
      { title: 'Guides', links: guides },
    ],
  });
  return new Response(body, { headers });
};
