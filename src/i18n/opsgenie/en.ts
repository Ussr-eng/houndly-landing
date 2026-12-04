import type { OpsgenieStrings } from './types';

export const en: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Opsgenie end of support',
    faqHeading: 'Questions',
    relatedHeading: 'Leaving Opsgenie',
    links: {
      end: 'Opsgenie end of support: dates and options',
      import: 'How the Opsgenie import works',
      vs: 'Within24 vs Opsgenie',
      plan: 'A one-week migration plan',
      pricing: 'Pricing',
    },
    source: 'Source: Atlassian',
    checked: 'Dates checked against Atlassian’s announcement on {date}.',
    checkedDate: '4 December 2026',
  },
  end: {
    title: 'Opsgenie end of support: what to do before 5 April 2027',
    description:
      'Opsgenie shuts down on 5 April 2027 and unmoved data is deleted. The dates, your options, and how to move your on-call setup in one step.',
    breadcrumb: 'Opsgenie end of support',
    heading: 'Opsgenie shuts down on 5 April 2027.',
    headingMuted: 'Move your on-call before then.',
    intro:
      'Atlassian switches Opsgenie off on that day and deletes any data you have not moved. Within24 imports your people, teams, schedules and escalation policies in one step, and you can undo it.',
    perks: ['Import in one step', 'One price for the team', 'Hosted in the EU'],
    note: 'Then press “Import from Opsgenie” in the app. You need an Opsgenie API key.',
    countdown: {
      label: 'Days until Opsgenie is switched off',
      date: 'on 5 April 2027',
      over: 'Opsgenie has been switched off.',
    },
    dates: {
      heading: 'The dates',
      rows: [
        {
          date: '4 June 2025',
          what: 'End of sale. No new subscriptions or edition changes. Renewals are still allowed if the term ends before 5 April 2027.',
        },
        {
          date: '5 April 2027',
          what: 'End of support. Opsgenie is shut off, and data you have not moved is deleted.',
        },
      ],
      alias:
        'Atlassian calls the second date end of support. You will also see it called Opsgenie’s end of life, or EOL. It is the same day.',
    },
    ways: {
      heading: 'Three ways out',
      intro: 'Every Opsgenie team has to pick one before 5 April 2027.',
      cards: [
        {
          title: 'Jira Service Management',
          text: 'Atlassian’s own path. Its migration tool copies most of your setup, and you can keep using Opsgenie for 120 days alongside. Some setups need manual steps. A good fit if your company already runs on Jira.',
        },
        {
          title: 'Another on-call tool',
          text: 'Most charge for every person on call, so the bill grows with the team. Before you sign, check how your schedules and escalation policies would get there.',
        },
        {
          title: 'Within24',
          text: 'On-call for teams of 3 to 20, at one price for the team, hosted in the EU. Import your Opsgenie setup in one step and undo it if something looks wrong.',
        },
      ],
      ours: 2,
    },
    steps: {
      heading: 'Move in one step',
      intro: 'The import reads your Opsgenie account once and creates everything at the same time.',
      items: [
        {
          title: 'Paste your Opsgenie API key',
          text: 'A read-only key is enough. It is used for the import and not saved.',
        },
        {
          title: 'Watch each part come over',
          text: 'People, teams, schedules, escalation policies and alert sources. If something fails, nothing is changed.',
        },
        {
          title: 'Check and test',
          text: 'Look over the schedules, send a test alert, then point your alerts at Within24. Changed your mind? Undo the import.',
        },
      ],
      more: 'How the Opsgenie import works',
    },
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
        q: 'What does the Within24 import bring over?',
        a: 'People, teams, schedules (one per Opsgenie rotation), escalation policies and alert sources. Each alert source gets a new alert URL. Heartbeats and time restrictions are not imported.',
      },
      {
        q: 'Is my Opsgenie API key stored?',
        a: 'No. It is used to read your account during the import and then dropped. You can delete the key in Opsgenie afterwards.',
      },
      {
        q: 'How long does a move take?',
        a: 'The import itself usually takes under a minute. Plan a week: run both tools side by side, then test a night alert with the real on-call person.',
      },
    ],
  },
  import: {
    title: 'Import your Opsgenie setup into Within24 in one step',
    description:
      'Paste an Opsgenie API key and bring over people, teams, schedules, escalation policies and alert sources. See what carries over and how to undo it.',
    breadcrumb: 'Opsgenie import',
    heading: 'Bring your Opsgenie setup over',
    headingMuted: 'in one step.',
    intro:
      'Paste an API key, press “Import from Opsgenie”, and your people, teams, schedules, escalation policies and alert sources are created at once. If something looks wrong, undo the import.',
    perks: ['Read-only key', 'Usually under a minute', 'Undo any time'],
    note: 'The import is in the app under “Import from Opsgenie”. Only a workspace owner can run it.',
    steps: {
      heading: 'How it works',
      key: {
        title: 'Make a read-only key in Opsgenie',
        items: [
          'In Opsgenie, open Settings → API key management.',
          'Add a new API key with Read and Configuration access. It does not need Create, Update or Delete.',
          'Paste it into Within24 and choose where your account lives: EU (app.eu.opsgenie.com) or US (app.opsgenie.com).',
        ],
        after:
          'The key is used once to read your account and then forgotten. You can delete it in Opsgenie when you are done.',
      },
      watch: {
        title: 'Watch each part come over',
        text: 'People, teams, schedules, escalation policies and alert sources come over one after another. It usually takes under a minute, a few minutes for a large account. If a part fails, nothing is changed and our team is told at once.',
      },
      check: {
        title: 'Check what carried over differently',
        text: 'Opsgenie and Within24 do not match one to one. After the import you see a short list of what changed on the way, for example:',
        columns: ['In Opsgenie', 'In Within24'],
        rows: [
          ['A schedule with several rotations', 'One schedule per rotation'],
          ['On call only at certain hours', 'On call around the clock; you can change it'],
          ['“Next” or “previous” on call', 'Whoever is on call at that moment'],
          ['“Team admins” in a policy', 'Every member of the team'],
          ['Several routing rules for a team', 'The default rule'],
          ['An integration to another Opsgenie account (MSP)', 'Not imported'],
          ['Heartbeats', 'Not imported; set them up again under Heartbeats'],
        ],
      },
      point: {
        title: 'Point your alerts at Within24',
        text: 'Each alert source gets a new alert URL. Copy it straight away, because it is shown once, and paste it into Grafana, Sentry, CloudWatch or whatever sent alerts to Opsgenie. Keep Opsgenie running for a week, then switch it off.',
      },
    },
    undo: {
      title: 'Undo, if you need to',
      text: '“Undo import” deletes the people, teams, schedules, policies and services that import created. What was in your workspace before stays. Changed something in Opsgenie since? Read it again: only what is new is created.',
    },
    faq: [
      {
        q: 'Is my API key stored?',
        a: 'No. It is used to read your account during the import and then dropped.',
      },
      {
        q: 'What if Opsgenie does not let you read everything?',
        a: 'You see which part was missing. We keep a copy of what Opsgenie sent, never the key, for 14 days to find the problem.',
      },
      {
        q: 'Do people get alerts right away?',
        a: 'Yes, by email until they link Telegram. Phone calls use the number from Opsgenie where there was one.',
      },
      {
        q: 'Are there limits?',
        a: 'A policy keeps up to 10 steps and 5 repeats, and a rotation up to 100 people. Anything cut is listed after the import.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs Opsgenie: on-call for small teams',
    description:
      'How Within24 compares with Opsgenie for a team of 3 to 20: schedules, escalation, phone calls, price per team, EU hosting, and what we do not have yet.',
    breadcrumb: 'Within24 vs Opsgenie',
    heading: 'Within24 vs Opsgenie.',
    headingMuted: 'What a small team uses every night.',
    intro:
      'Opsgenie does a lot and shuts down on 5 April 2027. Within24 does what a small team needs at night, at one price for the team. Here is where they match and where they do not.',
    perks: ['Import from Opsgenie in one step', 'Phone calls included', 'Hosted in the EU'],
    note: 'Prefer to read first?',
    table: {
      heading: 'Side by side',
      intro:
        'What Opsgenie offers comes from Atlassian’s pages; what Within24 offers is in the app today.',
      columns: ['', 'Opsgenie', 'Within24'],
      rows: [
        { what: 'Available after 5 April 2027', them: 'No', us: 'Yes', usWins: true },
        {
          what: 'Schedules and rotations',
          them: 'Yes, with time restrictions',
          us: 'Weekly rotas, swaps and overrides, edited on a calendar',
        },
        {
          what: 'Escalation policies',
          them: 'Yes',
          us: 'Steps to a person, a rota or a team, with a check of what will happen',
        },
        {
          what: 'Phone calls',
          them: 'Yes',
          us: 'Yes, in the person’s language, on every paid plan',
        },
        { what: 'SMS', them: 'Yes', us: 'Not yet' },
        { what: 'Mobile app', them: 'Yes', us: 'Not yet; Telegram, Slack and email instead' },
        { what: 'Heartbeats', them: 'Yes', us: 'Yes' },
        {
          what: 'Integrations',
          them: 'Many ready-made ones',
          us: 'One alert webhook for anything that sends HTTP',
        },
        {
          what: 'EU reporting clocks (CRA, NIS2, GDPR)',
          them: 'No',
          us: 'Yes, when an incident must be reported',
          usWins: true,
        },
        { what: 'How you pay', them: 'Per user', us: 'One price for the team', usWins: true },
        {
          what: 'Moving in',
          them: 'Atlassian’s tool moves you to Jira Service Management',
          us: 'One-step import from Opsgenie, with undo',
          usWins: true,
        },
      ],
    },
    pick: {
      them: {
        title: 'Atlassian’s path fits if',
        items: [
          'Your company already runs on Jira and wants on-call inside it.',
          'You need SMS, a mobile app or dozens of ready-made integrations today.',
        ],
      },
      us: {
        title: 'Within24 fits if',
        items: [
          'You are 3 to 20 people on call and want one bill for the team.',
          'You want your setup moved in a minute, not in a project.',
          'You sell software in the EU and want the CRA, NIS2 and GDPR clocks next to the paging.',
          'You want your data in the EU.',
        ],
      },
    },
    faq: [
      {
        q: 'Can I try Within24 while Opsgenie still runs?',
        a: 'Yes. Import, point your alerts at both tools for a week, and switch Opsgenie off when nothing differs.',
      },
      {
        q: 'Will you add SMS and a mobile app?',
        a: 'They are on our list. Tell us in the app if you need them, and we will write when they are ready.',
      },
      {
        q: 'Where is my data?',
        a: 'On servers in the EU.',
      },
      {
        q: 'What does it cost?',
        a: 'Starter covers up to 5 people on call for €49 a month in total, Team up to 20 for €149. You do not pay per person.',
      },
    ],
  },
};
