import type { OpsgenieStrings } from './types';

export const en: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Opsgenie end of support',
    toc: 'On this page',
    faqHeading: 'Questions',
    relatedHeading: 'More on leaving Opsgenie',
    links: {
      end: 'Opsgenie end of support: dates and options',
      import: 'How the Opsgenie import works',
      vs: 'Within24 vs Opsgenie',
      plan: 'A one-week migration plan',
      pricing: 'Pricing',
    },
    cta: {
      heading: 'Try the import on your own account',
      text: 'Sign up with your work email, then open “Import from Opsgenie” in the app. You can undo the import.',
      price: '€49 a month for up to 5 people, not per person. Phone calls included.',
      short:
        'Within24 is on-call for teams of 3 to 20. Import your Opsgenie setup, first month free.',
      button: 'Start for free',
    },
    sources: 'Sources',
  },
  end: {
    title: 'Opsgenie end of support: what to do before 5 April 2027',
    description:
      'Opsgenie shuts down on 5 April 2027 and unmoved data is deleted. The dates, what changes, your options, and how to move your on-call setup in time.',
    breadcrumb: 'Opsgenie end of support',
    heading: 'Opsgenie end of support: what changes on 5 April 2027',
    ogHighlight: '5 April 2027',
    ogAccent: 'amber',
    lead: 'Atlassian is shutting Opsgenie down. Sales stopped on 4 June 2025, and on 5 April 2027 the product is switched off and any data you have not moved is deleted. Here is what that means for an on-call team, and how to move in time.',
    checked:
      'Last checked on 4 December 2026 against Atlassian’s announcement, migration page and licensing page.',
    cta: {
      heading: 'Move your on-call to Within24',
      text: 'On-call for teams of 3 to 20, hosted in the EU. Your people, schedules and escalation policies come over from Opsgenie in one step, and you can undo it.',
    },
    stats: {
      sale: { value: '4 June 2025', label: 'End of sale' },
      support: { value: '5 April 2027', label: 'End of support' },
      left: { label: 'days left', over: 'Opsgenie has been switched off' },
    },
    sections: [
      {
        id: 'announcement',
        heading: 'What Atlassian announced',
        blocks: [
          {
            kind: 'p',
            text: 'In March 2025 Atlassian announced that Opsgenie would no longer be sold and would later be shut down. Opsgenie customers are asked to move their alerting and on-call to Jira Service Management, Atlassian’s own service desk product.',
          },
          {
            kind: 'p',
            text: 'Atlassian calls the last day “end of support”. You will also see it called Opsgenie’s end of life, or EOL. It is the same day: 5 April 2027.',
          },
        ],
      },
      {
        id: 'end-of-sale',
        heading: 'What already changed on 4 June 2025',
        blocks: [
          {
            kind: 'list',
            items: [
              'Opsgenie can no longer be bought by new customers.',
              'Existing customers can no longer upgrade or downgrade their edition.',
              'Renewals are still allowed, as long as the subscription term ends before 5 April 2027.',
            ],
          },
        ],
      },
      {
        id: 'end-of-support',
        heading: 'What happens on 5 April 2027',
        blocks: [
          {
            kind: 'list',
            items: [
              'Access to Opsgenie is shut off. Nobody can sign in, and the product is no longer available.',
              'Any data in Opsgenie that has not been moved is deleted: users, teams, schedules, escalation policies and alert history.',
              'Every monitoring tool that still sends alerts to an Opsgenie integration needs a new destination before then, or those alerts will reach nobody.',
            ],
          },
          {
            kind: 'note',
            text: 'Waiting until March 2027 leaves little room for a parallel run and a night-time test. The move itself fits into a week, so there is no reason to cut it close.',
          },
        ],
      },
      {
        id: 'options',
        heading: 'Your three options',
        blocks: [
          {
            kind: 'cards',
            ours: 2,
            cards: [
              {
                title: 'Jira Service Management',
                text: 'Atlassian’s path. A migration tool copies most of your setup, and you can keep Opsgenie for 120 days alongside. A good fit if your company already runs on Jira.',
              },
              {
                title: 'Another on-call tool',
                text: 'Most charge for every person on call, so the bill grows with the team. Check how schedules and escalation policies would get there before you sign.',
              },
              {
                title: 'Within24',
                text: 'On-call for teams of 3 to 20, at one price for the team, hosted in the EU. Your Opsgenie setup comes over in one step, and you can undo it.',
              },
            ],
          },
        ],
      },
      {
        id: 'jsm',
        heading: 'Moving to Jira Service Management',
        blocks: [
          { kind: 'p', text: 'This is what Atlassian says about its own migration path:' },
          {
            kind: 'list',
            items: [
              'An automated, in-product migration tool moves your on-call schedules, escalation policies and incident workflows.',
              'Atlassian syncs most of your Opsgenie data and configuration on a date you choose.',
              'Depending on your setup, you may need to finish some steps by hand.',
              'You can keep using Opsgenie for 120 days in parallel while you set up.',
              'You can try a 14-day demo of the migration workflow before moving your own data.',
            ],
          },
          {
            kind: 'p',
            text: 'Jira Service Management is a service desk with on-call built in. It suits teams that already work in Jira and want incidents next to their tickets. If you only used Opsgenie to wake the right person, compare it with a simpler on-call tool first.',
          },
        ],
      },
      {
        id: 'other-tool',
        heading: 'Moving to another on-call tool: what to check',
        blocks: [
          {
            kind: 'list',
            items: [
              'Schedules: can it hold your rotations, hand-off times, time zones and overrides? Does it support on-call only at certain hours?',
              'Escalation: how many steps, who can be a target (a person, a rota, a team), and what stops the escalation.',
              'Channels: phone calls, SMS, a mobile app, chat. Check which ones are included in the price and which cost extra.',
              'Integrations: every tool that sends alerts today needs a new URL or connector.',
              'Moving your data: is there an import from Opsgenie, or do you rebuild schedules by hand?',
              'Price: per person on call or per team, and what happens to the bill when the team grows.',
              'Hosting: where alerts, phone numbers and incident history are stored.',
            ],
          },
        ],
      },
      {
        id: 'within24',
        heading: 'Moving to Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 reads your Opsgenie account with a read-only API key and creates people, teams, schedules, escalation policies and alert sources in one step. Afterwards you see a short list of what carried over differently, and you can undo the whole import.',
          },
          {
            kind: 'list',
            ordered: true,
            items: [
              'Make a read-only API key in Opsgenie and paste it into Within24.',
              'Check the imported schedules and policies, and send a test alert.',
              'Point your alerts at the new alert URLs, run both tools for a week, then switch Opsgenie off.',
            ],
          },
          {
            kind: 'links',
            links: [
              { label: 'How the Opsgenie import works', href: '/opsgenie-import/' },
              { label: 'Within24 vs Opsgenie', href: '/opsgenie-vs-within24/' },
            ],
          },
        ],
      },
      {
        id: 'timeline',
        heading: 'A timeline for the move',
        blocks: [
          {
            kind: 'table',
            columns: ['When', 'What to do'],
            rows: [
              [
                'Day 1',
                'List what Opsgenie does for you: schedules, escalation policies, integrations, the channels each person relies on, heartbeats.',
              ],
              ['Day 1', 'Pick the new tool and move the setup there.'],
              [
                'Days 2 to 7',
                'Send every alert to both tools. Compare what arrives, how fast, and who gets woken.',
              ],
              [
                'One night',
                'Trigger a test alert with the real on-call person. Let it escalate to the second person.',
              ],
              ['After a quiet week', 'Remove the Opsgenie integrations and cancel the renewal.'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Can I keep using Opsgenie until April 2027?',
        a: 'Yes. Renewals are allowed as long as the term ends before 5 April 2027. After that date the product is gone.',
      },
      {
        q: 'What happens to my data if I do nothing?',
        a: 'Atlassian deletes Opsgenie data that has not been moved when it switches the product off on 5 April 2027.',
      },
      {
        q: 'Do I have to move to Jira Service Management?',
        a: 'No. It is the path Atlassian offers, not a requirement. You can move to any on-call tool.',
      },
      {
        q: 'Is my Opsgenie API key stored by Within24?',
        a: 'No. It is used to read your account during the import and then dropped. You can delete the key in Opsgenie afterwards.',
      },
    ],
  },
  import: {
    title: 'How to import your Opsgenie setup into Within24',
    description:
      'Step by step: a read-only Opsgenie API key, what gets imported, what carries over differently, new alert URLs, and how to undo the import.',
    breadcrumb: 'Opsgenie import',
    heading: 'How to import your Opsgenie setup into Within24',
    ogHighlight: 'into Within24',
    lead: 'The import reads your Opsgenie account once and creates people, teams, schedules, escalation policies and alert sources in one step. It usually takes under a minute, and you can undo it.',
    checked: 'Last checked on 27 December 2026 against the current version of the app.',
    sections: [
      {
        id: 'before',
        heading: 'What you need',
        blocks: [
          {
            kind: 'cards',
            cards: [
              { title: 'A Within24 workspace', text: 'Only a workspace owner can run the import.' },
              {
                title: 'An Opsgenie API key',
                text: 'With Read and Configuration access. It does not need Create, Update or Delete.',
              },
              {
                title: 'Your Opsgenie region',
                text: 'EU (app.eu.opsgenie.com) or US (app.opsgenie.com).',
              },
            ],
          },
        ],
      },
      {
        id: 'key',
        heading: 'Step 1. Make a read-only key in Opsgenie',
        blocks: [
          {
            kind: 'list',
            ordered: true,
            items: [
              'In Opsgenie, open Settings → API key management.',
              'Add a new API key with Read and Configuration access.',
              'Copy the key. In Within24, open “Import from Opsgenie”, paste it and choose your region.',
            ],
          },
          {
            kind: 'note',
            text: 'The key is used once to read your account and then forgotten. We do not store it. You can delete it in Opsgenie when you are done.',
          },
        ],
      },
      {
        id: 'run',
        heading: 'Step 2. Run the import',
        blocks: [
          {
            kind: 'p',
            text: 'Press “Import from Opsgenie”. People, teams, schedules, escalation policies and alert sources come over one after another, and you see each step finish. A large account can take a few minutes; keep the page open.',
          },
          {
            kind: 'p',
            text: 'If a step fails, nothing is changed in Within24. Our team is told at once, and we keep a copy of what Opsgenie sent, never the key, for 14 days to find the problem.',
          },
        ],
      },
      {
        id: 'what',
        heading: 'What gets imported',
        blocks: [
          {
            kind: 'table',
            columns: ['In Opsgenie', 'In Within24', 'Notes'],
            rows: [
              [
                'Users',
                'People',
                'Blocked users and users without an email address are left out. An unknown time zone becomes UTC.',
              ],
              ['Teams', 'Teams', 'With their members.'],
              [
                'Schedules',
                'Schedules',
                'With their rotations and hours, up to 6 rotations in a schedule. Turned-off schedules and ended rotations are left out.',
              ],
              [
                'Overrides',
                'Overrides',
                'Only overrides for a person, for the whole schedule and shorter than a year.',
              ],
              [
                'Escalation policies',
                'Escalation policies',
                'Up to 10 steps and 5 repeats. A wait longer than a day becomes 24 hours.',
              ],
              [
                'Integrations',
                'Alert sources (services)',
                'Each gets a new alert URL, shown once.',
              ],
              ['Heartbeats', 'Not imported', 'Set them up again under Heartbeats.'],
            ],
          },
        ],
      },
      {
        id: 'differences',
        heading: 'What carries over differently',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie and Within24 do not match one to one. After the import you see a list of everything that changed on the way. The most common cases:',
          },
          {
            kind: 'table',
            columns: ['In Opsgenie', 'In Within24'],
            rows: [
              [
                'A schedule with several rotations',
                'One schedule with the same rotations. Where two overlap, only one person is on call',
              ],
              [
                'On call only at certain hours',
                'Kept. Hours that cannot be read become around the clock',
              ],
              ['“Next” or “previous” on call', 'Whoever is on call at that moment'],
              ['“Team admins” in a policy', 'Every member of the team'],
              [
                '“If not closed” steps',
                'Stop when someone acknowledges, like “if not acknowledged”',
              ],
              ['Several routing rules for a team', 'The default rule'],
              ['An integration to another Opsgenie account (MSP)', 'Not imported'],
            ],
          },
        ],
      },
      {
        id: 'alerts',
        heading: 'Step 3. Point your alerts at Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Each alert source gets a new alert URL. Copy it straight away, because it is shown only once, and paste it into Grafana, Sentry, CloudWatch or whatever sent alerts to Opsgenie. Lost one? Services → New alert URL makes a new one.',
          },
          {
            kind: 'p',
            text: 'Imported people get alerts by email until they link Telegram in their profile. Phone calls use the number from Opsgenie where there was one.',
          },
        ],
      },
      {
        id: 'parallel',
        heading: 'Step 4. Run both for a week',
        blocks: [
          {
            kind: 'p',
            text: 'Keep Opsgenie running and send every alert to both tools. Compare what arrives and who gets woken. Trigger one test alert at night with the real on-call person, and let it escalate to the second person. Switch Opsgenie off after a quiet week.',
          },
        ],
      },
      {
        id: 'undo',
        heading: 'Undo and import again',
        blocks: [
          {
            kind: 'p',
            text: '“Undo import” deletes the people, teams, schedules, policies and services that import created. What was in your workspace before stays. If something from the import is already in use, for example a service with incidents, nothing is deleted and you see what to change first.',
          },
          {
            kind: 'p',
            text: 'Changed something in Opsgenie since? Press “Read Opsgenie again”: only what is new is created.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Is my API key stored?',
        a: 'No. It is used to read your account during the import and then dropped.',
      },
      {
        q: 'Can I import into a workspace that already has people?',
        a: 'Yes. Existing people and teams stay. Undo removes only what that import created.',
      },
      {
        q: 'What if Opsgenie does not let you read everything?',
        a: 'You see which part was missing. Check the key’s access rights and read Opsgenie again.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs Opsgenie: on-call priced per team',
    description:
      'An honest comparison for a team of 3 to 20: schedules, escalation, phone calls, integrations, price per team, EU hosting, and what we do not have yet.',
    breadcrumb: 'Within24 vs Opsgenie',
    heading: 'Within24 vs Opsgenie: an honest comparison',
    lead: 'Opsgenie does a lot and shuts down on 5 April 2027. Within24 does what a team of 3 to 20 uses every night, at one price for the team. Here is where they match, where they do not, and what we do not have yet.',
    checked:
      'Last checked on 4 December 2026. Opsgenie facts come from Atlassian’s pages; Within24 facts describe the app today.',
    sections: [
      {
        id: 'short',
        heading: 'The short answer',
        blocks: [
          {
            kind: 'cards',
            ours: 1,
            cards: [
              {
                title: 'Atlassian’s path fits if',
                text: 'Your company already runs on Jira and wants on-call inside it, or you need SMS, a mobile app or dozens of ready-made integrations today.',
              },
              {
                title: 'Within24 fits if',
                text: 'You are 3 to 20 people on call, want one bill for the team, want your setup moved in a minute, and want your data in the EU.',
              },
            ],
          },
        ],
      },
      {
        id: 'table',
        heading: 'Side by side',
        blocks: [
          {
            kind: 'table',
            columns: ['', 'Opsgenie', 'Within24'],
            win: [2],
            rows: [
              ['Available after 5 April 2027', 'No', 'Yes'],
              [
                'Schedules and rotations',
                'Yes, with time restrictions',
                'Rotations with set hours, swaps and overrides, edited on a calendar',
              ],
              [
                'Escalation policies',
                'Yes',
                'Steps to a person, a rota or a team, with a check of what will happen',
              ],
              ['Phone calls', 'Yes', 'Yes, in the person’s language, on every paid plan'],
              ['SMS', 'Yes', 'Not yet'],
              ['Mobile app', 'Yes', 'Not yet; Telegram, Slack and email instead'],
              ['Heartbeats', 'Yes', 'Yes'],
              [
                'Integrations',
                'Many ready-made ones',
                'Set-up for the common monitoring tools, a webhook for the rest, issues in Jira and Linear',
              ],
              [
                'EU reporting clocks (CRA, NIS2, GDPR)',
                'No',
                'Yes, when an incident must be reported',
              ],
              ['How you pay', 'Per responder user', 'One price for the team'],
              [
                'Moving in',
                'Atlassian’s tool moves you to Jira Service Management',
                'One-step import from Opsgenie, with undo',
              ],
            ],
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Schedules and escalation',
        blocks: [
          {
            kind: 'p',
            text: 'Both tools cover the basics: a weekly rotation, overrides when someone is away, and escalation to a second person if nobody answers.',
          },
          {
            kind: 'p',
            text: 'Both can limit a rotation to certain hours and combine several rotations in one schedule, up to six in Within24. Within24 also shows gaps before the night comes. You move hand-offs by dragging them on a calendar, and you can check who would be woken at any moment before you save a policy.',
          },
        ],
      },
      {
        id: 'channels',
        heading: 'How people are woken',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie offers phone calls, SMS, email and a mobile app. Within24 calls the person in their own language and sends Telegram, Slack and email. The escalation stops the moment someone presses “I’m on it”.',
          },
          {
            kind: 'p',
            text: 'We do not have SMS or a mobile app yet. If your team depends on them, say so in the app: it decides what we build next.',
          },
        ],
      },
      {
        id: 'integrations',
        heading: 'Integrations',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie has many ready-made integrations. Within24 has fewer: it understands alerts from Grafana, Prometheus Alertmanager, Zabbix, Sentry, Datadog, Amazon CloudWatch and Uptime Kuma, and anything else can send JSON to the alert URL. Repeated alerts are grouped into one incident. Incidents can appear in Slack and Microsoft Teams and open issues in Jira or Linear.',
          },
        ],
      },
      {
        id: 'price',
        heading: 'Price',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie charges per responder user, so the bill grows with every person on the rota. Within24 charges per team: Starter covers up to 5 people on call for €49 a month in total, Team covers up to 20 for €149. Phone calls are included.',
          },
          { kind: 'links', links: [{ label: 'Compare plans', href: '/pricing/' }] },
        ],
      },
      {
        id: 'reporting',
        heading: 'EU reporting clocks',
        blocks: [
          {
            kind: 'p',
            text: 'If you sell software or devices in the EU, some incidents must be reported to the authorities within hours under the Cyber Resilience Act, NIS2 or GDPR. In Within24 you mark an incident as reportable and the clocks start next to the paging. Opsgenie has nothing like this.',
          },
          {
            kind: 'links',
            links: [{ label: 'Calculate your reporting deadlines', href: '/deadlines/' }],
          },
        ],
      },
      {
        id: 'moving',
        heading: 'Moving from Opsgenie',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 imports your people, teams, schedules, escalation policies and alert sources in one step with a read-only key. Afterwards you see what carried over differently, and you can undo it.',
          },
          {
            kind: 'links',
            links: [{ label: 'How the Opsgenie import works', href: '/opsgenie-import/' }],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Can I try Within24 while Opsgenie still runs?',
        a: 'Yes. Import, point your alerts at both tools for a week, and switch Opsgenie off when nothing differs.',
      },
      {
        q: 'Where is my data?',
        a: 'On servers in the EU.',
      },
      {
        q: 'Does Within24 work for a team larger than 20?',
        a: 'The plans cover up to 20 people on call. Write to us if you are larger.',
      },
    ],
  },
};
