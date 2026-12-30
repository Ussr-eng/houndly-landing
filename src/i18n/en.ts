// UI strings. Placeholders in braces ({time}) are filled with fill() from src/i18n/index.ts.

/** A block of the privacy policy. Strings may hold inline links as [text](https://…). */
export type PrivacyBlock =
  { p: string } | { ul: string[] } | { table: { head: string[]; rows: string[][] } };
export interface PrivacySection {
  heading: string;
  /** Anchor for links into the policy (the cookie banner links to #cookies in every language). */
  id?: string;
  blocks: PrivacyBlock[];
}

export const en = {
  skipToContent: 'Skip to content',
  // Language names are shown in their own language (in the switcher and the hint).
  language: {
    short: 'EN',
    name: 'English',
    switcherLabel: 'Language',
    hint: {
      text: 'This page is also available in English.',
      link: 'Read it in English',
      close: 'Close',
    },
  },
  nav: {
    label: 'Main',
    home: 'Home',
    oncall: 'On-call',
    reporting: 'EU reporting',
    opsgenie: 'Opsgenie alternative',
    calculator: 'Deadline calculator',
    guides: 'Guides',
    kit: 'Incident Kit',
    pricing: 'Pricing',
    logIn: 'Log in',
    startFree: 'Start free',
    product: 'Product',
    resources: 'Resources',
    menu: 'Menu',
    signIn: 'Sign in',
    signUp: 'Sign up',
    faq: 'FAQ',
    notes: {
      oncall: 'Rotas, escalation, phone calls',
      reporting: 'CRA, NIS2 and GDPR clocks',
      opsgenie: 'Import before 5 April 2027',
      guides: 'How-tos for CRA, NIS2 and on-call',
      calculator: 'Every EU reporting deadline, free',
      kit: 'Report templates and checklists',
      faq: 'Short answers',
    },
  },
  consent: {
    title: 'Ad cookies',
    text: 'Only to see which ads bring people to Within24.',
    // Left out on a phone, where the banner is a narrow bar.
    note: 'Nothing from Google loads until you allow it.',
    allow: 'Allow',
    deny: 'Decline',
    privacy: 'Details',
  },
  footer: {
    cookieSettings: 'Cookie settings',
    rulesVersion: 'Rules {version}',
    rulesUnverified: 'not yet verified against the official texts',
    rulesVerified: 'verified {date}',
    links: 'Legal',
    privacy: 'Privacy',
    legal: 'Legal notice',
    craHeading: 'The CRA',
    craLinks: {
      asks: 'What the CRA asks',
      dates: 'Key dates',
      reports: 'Three reports',
      scope: 'Does it apply to you',
    },
    oncallHeading: 'On-call',
    oncallLinks: {
      overview: 'How on-call works',
      rotas: 'Rotas',
      support: 'Support to developer',
      opsgenie: 'Opsgenie alternative',
    },
    toolsHeading: 'Tools',
    faq: 'FAQ',
  },
  breadcrumbs: { label: 'Breadcrumb', home: 'Home', guides: 'Guides' },
  guides: {
    title: 'Guides to EU incident reporting and on-call',
    description:
      'Plain-English guides to CRA, NIS2 and GDPR reporting deadlines, and to running on-call in your team. Each one cites the official texts.',
    intro:
      'What the law asks when something goes wrong, and how your team stays ready to answer at 3 a.m. Every legal statement links to the article it comes from.',
    topics: { law: 'Reporting under EU law', 'on-call': 'Running on-call' },
    faqLink: 'Short answers: frequently asked questions',
  },
  guide: {
    lastVerified: 'Last verified',
    notVerified: 'Not yet verified against the official texts',
    sources: 'Sources',
    related: 'Related guides',
    calculatorCta: 'Calculate your deadlines',
    published: 'Published',
    updated: 'Updated',
    // Link to this language's version from a guide in another language; written in this language.
    readInThisLanguage: 'Read this guide in English',
    readTime: '{n} min read',
    onPage: 'On this page',
    inShort: 'In short',
    keepReading: 'Keep reading',
    startFree: 'Start free',
    product: {
      'on-call': {
        heading: 'Put this into practice with Within24',
        text: 'Rotas on a calendar that shows the gaps, escalation you can test before the night it matters, and phone calls in each person’s language. One price for the team, first month free.',
        secondary: 'How on-call works',
        side: 'On-call for the whole team at one price. First month free, no card.',
      },
      law: {
        heading: 'Start the clocks the moment you know',
        text: 'Mark an incident as reportable in Within24 and the CRA, NIS2 and GDPR clocks start from the moment you became aware, with a draft of each report for you to check and submit.',
        secondary: 'Calculate your deadlines',
        side: 'Reporting clocks built into on-call. First month free, no card.',
      },
    },
  },
  deadlinesPage: {
    title: 'EU incident reporting deadline calculator',
    description:
      'Calculate CRA, NIS2 and GDPR incident reporting deadlines in your time zone. Free, no sign-up.',
    appName: '{site} deadline calculator',
    lead: "Enter when you became aware of an actively exploited vulnerability or incident. Get every Cyber Resilience Act (CRA), NIS2 and GDPR reporting deadline in your time zone and the authority's.",
  },
  notFound: {
    title: 'Page not found',
    body: 'This page does not exist or has moved.',
  },
  bridge: {
    heading: 'Deadlines calculated. Who wakes up at 3 a.m.?',
    intro: 'Within24 keeps these clocks running for your team.',
    steps: [
      'Log the incident once. Every legal clock that applies starts.',
      'Before each deadline, the on-call person is alerted until someone acknowledges.',
      'AI drafts each report from the incident, for you to check and submit.',
    ],
    link: 'See plans',
  },
  form: {
    email: 'Email',
    required: '(required)',
    optional: '(optional)',
    company: 'Company',
    productType: 'Product type',
    productTypeNone: 'Choose…',
    productTypes: {
      mobile: 'Mobile app',
      desktop: 'Desktop software',
      self_hosted: 'Self-hosted or on-prem software',
      iot: 'Connected device or IoT',
      sdk: 'SDK or library',
      saas: 'SaaS only',
      other: 'Other',
    },
    productTypeQuestion: 'What do you ship?',
    interest: 'What do you need first?',
    interests: { oncall: 'On-call', cra: 'CRA reporting', both: 'Both' },
    companySize: 'Company size',
    companySizes: {
      '1-9': '1–9',
      '10-49': '10–49',
      '50-249': '50–249',
      '250+': '250+',
    },
    oncallTool: 'On-call today',
    oncallTools: {
      pagerduty: 'PagerDuty',
      opsgenie: 'Opsgenie',
      grafana_oncall: 'Grafana OnCall',
      other_tool: 'Another tool',
      phone_chat: 'Phone or chat',
      nobody: 'Nobody is on call',
    },
    sellsEu: 'Do you sell in the EU?',
    sellsEuOptions: { yes: 'Yes', no: 'No', unsure: 'Not sure' },
    channels: 'Which channels do you need?',
    channelsHint: '(optional, pick any)',
    channelLabels: {
      phone_call: 'Phone call',
      sms: 'SMS',
      telegram: 'Telegram',
      email: 'Email',
      app_push: 'App push',
    },
    note: 'Anything else?',
    noteHint: 'For example, what hurts most in your on-call today. Up to 300 characters.',
    laws: 'Applicable laws',
    lawLabels: { CRA: 'CRA', NIS2: 'NIS2', GDPR: 'GDPR', unsure: 'Not sure' },
    honeypot: 'Leave this field empty',
    sending: 'Sending…',
    errors: {
      summary: 'Please check the highlighted fields.',
      required: 'Enter your email address.',
      invalid: 'Enter a valid email address, like name@company.com.',
      too_long: 'This is too long.',
      verification: 'We could not verify that this request came from a person. Please try again.',
      unavailable: 'Sign-up is not available right now. Please try again later.',
      network: 'The form could not be sent. Check your connection and try again.',
    },
    privacyNote: 'We use your details only for what this form says. See the {link}.',
    privacyLink: 'privacy policy',
  },
  kit: {
    title: 'Incident Kit for CRA incident reporting',
    description:
      'Templates for the three CRA reports, an ENISA reporting platform checklist and a first-hour runbook for a reportable incident. Free, sent to your inbox.',
    intro:
      'Templates and checklists for the first hours of a reportable incident. Free, sent to your inbox.',
    insideHeading: "What's inside",
    items: [
      {
        name: 'Report templates',
        text: 'Early warning, notification and final report.',
      },
      {
        name: 'Readiness checklist',
        text: 'For the ENISA Single Reporting Platform (SRP): what to have ready before you file.',
      },
      {
        name: 'First 60 minutes runbook',
        text: 'Who does what in the first hour after you become aware.',
      },
    ],
    formHeading: 'Get the kit',
    news: 'Also send me product news (about once a month). You can unsubscribe at any time.',
    submit: 'Send me the kit',
    nextHeading: 'What happens next',
    next: [
      'Confirm your email address with the link we send you.',
      'The kit arrives by email.',
      'We do not share your address.',
    ],
    success: 'Almost done. Check your inbox and confirm your email address to get the kit.',
    checkEmail: {
      title: 'Check your email',
      description: 'Confirm your email address to receive the Incident Kit.',
      body: 'We sent you a confirmation link. Open it to receive the Incident Kit by email.',
      hint: 'Nothing there after a few minutes? Check your spam folder.',
      back: 'Back to the deadline calculator',
    },
    confirmed: {
      title: 'Email confirmed',
      description: 'Your email address is confirmed. The Incident Kit is on its way.',
      body: 'Thank you. The Incident Kit is on its way to your inbox.',
      back: 'Back to the deadline calculator',
    },
  },
  pricing: {
    title: 'Pricing',
    // <title> and the link preview; the breadcrumb and menus keep the short title.
    metaTitle: 'Pricing: on-call for the whole team at one price',
    // The page heading on /pricing/.
    heading: 'On-call for the whole team at one price',
    description:
      'Free for up to 3 people. €49 a month for up to 5, €149 for up to 20. Phone calls, escalation and EU reporting clocks included. No card.',
    intro:
      'Every new workspace gets everything in Team for the first month. After that it stays on Free until you choose a plan. Nothing is deleted.',
    perMonth: '/ month',
    noPayment:
      'Free plan with no end date: up to 3 people and 10 phone calls a month. No card needed.',
    choose: 'Start free with {plan}',
    useCalculator: 'Use the calculator',
    perTeam:
      'Prices are per team, not per person: Starter covers up to {people} people on call for €{price} a month in total.',
    callsFairUse:
      'Phone calls are included as fair use. If a month goes over, calls keep going and we email you to agree on more.',
    priceLock:
      'Teams that start during early access keep this price for 12 months after paid plans begin.',
    consultant: 'Consultant with several clients? Tell us in the help chat in the app.',
    pagerDuty:
      'Already on PagerDuty or Opsgenie? Starter works with it: send your alerts by webhook.',
    oncallOnly:
      'Need only on-call? Every plan works without the CRA part: legal clocks start only when you mark an incident as reportable.',
    soonLabel: 'Soon',
    recommended: 'Recommended',
    perTeamMonth: '/ month for the team',
    planSize: 'Up to {people} people on call · {calls} calls a month',
    included: 'Included',
    everythingIn: 'Everything in {plan}, plus',
    perks: ['Free plan with no end date', 'First month with everything in Team', 'No card'],
    // The Free plan's card: the words after €0, its size line and its button.
    freePeriod: 'no card, no end date',
    freeSize: 'Up to {people} people · {calls} phone calls a month',
    chooseFree: 'Start for free',
    // Questions about the Free plan, first on /pricing/.
    faq: [
      {
        q: 'What happens after the free month?',
        a: 'If you have up to 3 people, 5 URL checks and 5 heartbeat checks, the workspace moves to Free and keeps working. If you have more, it is paused until you choose a plan or remove what is over the limit. Your set-up stays either way.',
      },
      {
        q: 'What happens when the 10 free calls are used up?',
        a: 'Alerts keep coming by Telegram, email and browser push. Phone calls start again on the first day of the next month, or right away on a paid plan.',
      },
      {
        q: 'Can we stay on Free forever?',
        a: 'Yes. Free has no end date. We ask you to pay when the team grows past 3 people or needs more calls.',
      },
    ],
    freeTools: 'Free tools',
    freeToolsText: 'Deadline calculator and guides. No sign-up.',
    plans: {
      free: {
        name: 'Free',
        description: 'For a team of up to 3 people, for as long as you like.',
        features: [
          'On-call schedules and escalation by phone call, Telegram and email',
          'Alert webhooks and Opsgenie import',
          '{checks} URL checks and {heartbeats} heartbeat checks for cron jobs',
          'CRA, NIS2 and GDPR clocks',
          'Incident board with live updates',
        ],
        soon: [] as string[],
      },
      starter: {
        name: 'Starter',
        description: 'For one product team of up to 5 people.',
        features: [
          '1 product',
          'Alert webhooks',
          'Escalation by phone call, Telegram and email',
          'Opsgenie import',
          'CRA, NIS2 and GDPR clocks',
          'AI drafts of every report',
          'AI on the incident board: questions, log analysis, follow-up tasks',
        ],
        soon: [] as string[],
      },
      team: {
        name: 'Team',
        description: 'For teams with support staff and several products.',
        features: [
          'Unlimited products',
          'AI triage of every alert',
          '"Call a developer" button for support',
        ],
        soon: ['Audit export'],
      },
    },
    formHeading: 'Get early access',
    formIntro:
      "We'll email you when your plan is ready. A few quick clicks, so we build the right thing first. No payment is taken.",
    plan: 'Plan',
    planNone: 'Not sure yet',
    submit: 'Join early access',
    success:
      "Check your inbox to confirm. We'll contact you before launch; you decide then whether to buy.",
    thanks: {
      title: 'Check your email to join early access',
      description: 'Confirm your email address to join the early-access list.',
      body: "Check your inbox to confirm. We'll contact you before launch; you decide then whether to buy.",
      back: 'Back to pricing',
    },
    confirmed: {
      title: "You're on the early-access list",
      description: 'Your email address is confirmed for Within24 early access.',
      body: "Thank you. We'll contact you before launch.",
      back: 'Back to the deadline calculator',
    },
  },
  home: {
    title: 'Within24: on-call and EU incident reporting, priced per team',
    description:
      'On-call for the whole team at one price: €49 a month for up to 5 people. Phone calls, escalation, Opsgenie import and CRA, NIS2 and GDPR clocks.',
    heading: 'On-call for the whole team.',
    headingMuted: 'One price.',
    intro:
      '€49 a month for up to 5 people, not per person. Phone calls, escalation and EU reporting deadlines included.',
    primary: 'Start free',
    secondary: 'Calculate your reporting deadlines',
    status: 'First month free, 10 phone calls included. No card needed.',
    // The AI guide in the hero (src/components/fit-check). The backend answers from its module
    // catalogue (houndly-backend app/fit_check/catalogue/within24.md); keep statuses in step.
    guide: {
      label: 'Describe your problem. See in seconds if we solve it.',
      hint: 'Press Enter to ask. Shift+Enter starts a new line.',
      examples: [
        'We leave Opsgenie before April and need phone calls at night',
        'Support has no way to wake a developer',
        'We sell a device in the EU. What do we report under the CRA?',
        'One alert storm wakes three people at once',
      ],
      button: 'Ask the AI guide',
      buttonBusy: 'AI is answering',
      tryLabel: 'Try:',
      chips: [
        {
          label: 'Leaving Opsgenie',
          text: 'We are 8 engineers leaving Opsgenie before April. We need rotas, escalation and phone calls.',
        },
        {
          label: 'CRA reporting',
          text: 'We sell a connected device in the EU and need to report vulnerabilities under the CRA.',
        },
        {
          label: 'Support must reach a developer',
          text: 'Our support team needs a way to call the on-call developer at night.',
        },
      ],
      thinking: 'Checking your problem against every module',
      verdicts: {
        fits: 'Fits',
        partly: 'Partly fits',
        not_yet: 'Not yet',
        not_for_us: 'Not what we do',
        off_topic: 'Off topic',
      },
      offTopic:
        'I only answer one question: can Within24 solve your problem. Describe what your team needs, for example how you are woken at night or which reports you must file.',
      statuses: {
        available: 'Available',
        building: 'Building now',
        next: 'Next',
        not_planned: 'Not planned',
        unknown: 'We will ask the team',
      },
      emailLabel: 'Get the full analysis by email',
      emailHint: 'Which plan fits, what to set up first, and what is not there yet.',
      emailPlaceholder: 'you@company.com',
      emailButton: 'Email me the analysis',
      emailSending: 'Sending…',
      consent:
        'We email the analysis now. The first time, a second email asks you to confirm your place in early access.',
      privacy: 'Privacy policy',
      sent: {
        heading: 'Check your inbox.',
        text: 'The full analysis is on its way.',
      },
      again: 'Ask something else',
      left: 'You can ask up to {max} questions a day. {left} left today.',
      lastOne: 'You can ask up to {max} questions a day. That was the last one for today.',
      errors: {
        short: 'Describe your problem in a few words first.',
        email: 'Enter a valid email address.',
        network: 'No connection. Check your internet and try again.',
        robot: 'We could not confirm you are not a robot. Reload the page and try again.',
        tooMany: 'You can ask up to 5 questions a day. Please come back tomorrow.',
        expired: 'This answer has expired. Please ask again.',
        already: 'We already sent this analysis. Check your inbox.',
        unavailable: 'The AI guide is not available right now. Please try again later.',
      },
    },
    // "Start for free" in the hero: the address goes to the web app's sign-in page (#email=).
    start: {
      label: 'Work email',
      placeholder: 'Your work email',
      button: 'Start for free',
      perks: ['First month free', 'No card', 'Hosted in the EU'],
      opsgenie:
        'Leaving Opsgenie before 5 April 2027? Import people, rotas and escalation policies in the app.',
      opsgenieLink: 'How the import works',
    },
    // The product screens in the hero. Example data, drawn in HTML (src/components/home).
    showcase: {
      label: 'Within24 screens',
      slide: 'Screen {n} of {total}',
      prev: 'Previous screen',
      next: 'Next screen',
      show: 'Show screen {n}',
      captions: {
        incidents: 'One problem, one incident, one clear next step',
        oncall: 'Who is on call, with gaps found before the night comes',
        escalation: 'See what happens before it happens',
        clocks: 'CRA, NIS2 and GDPR clocks start with the incident',
        import: 'Imported in one step, with an undo',
        board: 'The whole incident on one board, with AI reading the log',
      },
    },
    screens: {
      escalation: {
        rows: [
          { when: 'at once', who: 'Mia Novak', how: 'Telegram, email' },
          { when: 'after 5 min', who: 'Mia Novak', how: 'phone call' },
          { when: 'after 15 min', who: 'Team Backend', how: 'call, Telegram, email' },
          { when: 'after 30 min', who: 'Last call', how: 'workspace owners' },
        ],
      },
      import: {
        counts: ['people', 'teams', 'schedules', 'escalation policies'],
      },
    },
    worksWith: {
      label: 'Takes alerts from your stack, reaches people where they are',
      names: ['Grafana', 'Prometheus', 'Zabbix', 'Sentry', 'Slack', 'Microsoft Teams', 'Telegram'],
    },
    // Price per team against a per-person tool. src/config/pricing.ts holds the numbers.
    compare: {
      heading: 'Pay for the team.',
      headingMuted: 'Not for every person on the rota.',
      text: 'Add a new engineer to the rota and your bill stays the same. Phone calls are included.',
      euro: '€{n}',
      dollar: '${n}',
      link: 'See pricing',
      size: 'People on call',
      perPerson: 'Per-person tool',
      ours: 'Within24 {plan}',
      perMonth: '/ month',
      note: 'An estimate at {price} per person a month, billed yearly. Starter covers up to {starter} people, Team up to {team}.',
    },
    // The feature cards. `module` matches the AI guide's catalogue, so a card lights up when the
    // answer names it.
    features: {
      heading: 'What happens at 3 a.m.',
      prev: 'Previous cards',
      next: 'Next cards',
      link: 'How on-call works',
      fit: 'Fits your problem',
      calls: {
        title: 'Calls until someone answers',
        text: 'Telegram and email first, then a phone call. It stops the moment someone takes the incident.',
        rows: [
          { what: 'Telegram to Mia', state: 'sent' },
          { what: 'Calling Mia', state: 'ringing' },
          { what: 'Mia: “I’m on it”', state: 'escalation stops' },
        ],
      },
      rota: {
        title: 'Rotas that find their own gaps',
        text: 'Drag shifts on a calendar, cover a sick day, swap a week. Shifts land in your own calendar.',
        days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        gap: 'Nobody on call Fri 19:00 to Sat 09:00',
      },
      escalation: {
        title: 'Escalation you can test',
        text: 'Pick a time and see exactly who would be woken, how and when, before it is real.',
      },
      opsgenie: {
        title: 'Move off Opsgenie',
        text: 'Import people, rotas and escalation in one step. Undo import removes it all if you change your mind.',
        preview: 'Within24',
      },
      clocks: {
        title: 'EU reporting clocks',
        text: 'Mark an incident as reportable and the CRA, NIS2 and GDPR clocks start, with a draft of each report.',
        due: 'Early warning due in 14:47:12',
      },
      chat: {
        title: 'Answer from Slack or Teams',
        text: 'Take or close an incident without opening the app. Heartbeats wake you when a cron job goes quiet.',
        message: 'P1 · Checkout API: 5xx above 5% · Mia is on call',
      },
      board: {
        title: 'An incident board that fills itself',
        text: 'The alert, who was notified, the issue and the review on one canvas. Paste a log and AI proposes the follow-up tasks.',
      },
    },
    ask: {
      heading: 'Not sure it fits your team?',
      text: 'Describe your problem in a sentence. Our AI guide tells you in seconds what Within24 covers and what it does not yet.',
    },

    // Illustration of the product in the hero. Static example, not a calculation.
    example: {
      caption:
        'Example incident: Sam was on it 4 minutes after the alert, and the three CRA clocks have been running for 9 hours.',
      badge: 'Example',
      id: 'INC-0412',
      name: 'Actively exploited vulnerability',
      status: 'Clocks running',
      // The on-call part: who was woken, before the legal clocks.
      oncall: {
        label: 'On call',
        events: [
          { time: '03:12', text: 'Alert from Sentry: exploit attempts on the login API' },
          { time: '03:13', text: 'Calling Sam, on call this week' },
          { time: '03:16', text: 'Sam: “I’m on it”' },
        ],
      },
      clocksLabel: 'CRA clocks',
      axis: ['Sat 03:12', '+24 h', '+48 h', '+72 h'],
      now: 'Now',
      lanes: {
        earlyWarning: 'Early warning',
        earlyWarningValue: '14:47:12 left',
        notification: 'Notification',
        notificationValue: 'Due Tue 03:12',
        finalReport: 'Final report',
        finalReportValue: 'Waiting for “fix available at”',
      },
      draft: 'Early warning draft ready: 9 statements, 9 sources',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Do you submit reports to ENISA for us?',
          a: 'No. The ENISA Single Reporting Platform has no API, and the decision to report stays with a person. Within24 wakes the right person and prepares the text.',
        },
        {
          q: 'What data does the AI see?',
          a: 'Only what you send it: alert payloads and the incident timeline. Personal data is masked before it reaches the model, and the AI never decides on its own.',
        },
        {
          q: 'We already use PagerDuty. Do we need to switch?',
          a: 'No. Send your alerts to Within24 by webhook. PagerDuty keeps waking your team; Within24 adds the legal clocks and the report drafts.',
        },
        {
          q: 'We are moving off Opsgenie. Can we use Within24 without the CRA part?',
          a: 'Yes. The legal clocks start only when you mark an incident as reportable.',
        },
        {
          q: 'Can I start today?',
          a: 'Yes. Sign up with your work email: the first month is free with 10 phone calls and no card. After that the workspace stays on the Free plan for up to 3 people, or you choose a plan; everything you set up is kept.',
        },
      ],
    },
  },
  faqPage: {
    title: 'CRA reporting and on-call: frequently asked questions',
    description:
      'Short answers on who the CRA applies to, its 24-hour, 72-hour and final-report deadlines, how it fits with NIS2 and GDPR, and running on-call.',
    intro: 'Short answers, each with the article it comes from and a guide that goes deeper.',
    verified:
      'Last verified: 27 October 2026, against the texts of Regulation (EU) 2024/2847, Directive (EU) 2022/2555 and Regulation (EU) 2016/679.',
    more: 'Read the guide',
    productHeading: 'About Within24',
    // Each answer cites its source; `link` points to the guide that covers the topic in depth.
    groups: [
      {
        id: 'scope',
        heading: 'Does the CRA apply to me?',
        items: [
          {
            q: 'Does the Cyber Resilience Act apply to SaaS?',
            a: 'Usually not directly: recital 12 points SaaS, PaaS and IaaS to NIS2. A cloud backend is in scope when it is the remote data processing of a product you ship, such as the server your app or device needs to work (Art. 3(1), 3(2)).',
            link: '/guides/cra-saas-scope/',
          },
          {
            q: 'Does it apply to free or open-source software?',
            a: 'Only to software supplied in the course of a commercial activity (recital 18). Charging for the product, for support beyond cost, or monetising through it can count as commercial (recital 15). Open-source software stewards have lighter duties and are not fined under the CRA (Art. 24, Art. 64(10)(b)).',
          },
          {
            q: 'We are not based in the EU. Does it apply?',
            a: "Yes, if your product is made available on the EU market (Art. 2(1)). You still report through the ENISA Single Reporting Platform, to the CSIRT chosen by the order in Art. 14(7): your authorised representative's country, then your importer's, then your distributor's, then where most of your users are.",
          },
          {
            q: 'Does reporting apply to products sold before December 2027?',
            a: 'Yes. The reporting duty in Article 14 applies to all products in scope, including those placed on the market before 11 December 2027 (Art. 69(3)).',
          },
          {
            q: 'Who has to report: us or our customer?',
            a: 'The manufacturer: whoever develops the product, or has it developed, and markets it under their own name or trademark (Art. 3(13), Art. 14(1)).',
          },
        ],
      },
      {
        id: 'deadlines',
        heading: 'Deadlines and reports',
        items: [
          {
            q: 'What are the CRA reporting deadlines?',
            a: 'An early warning within 24 hours of becoming aware, a notification within 72 hours, then a final report: 14 days after a fix is available for a vulnerability, or one month after the notification for an incident (Art. 14(2), 14(4)).',
            link: '/guides/cra-reporting-deadlines/',
          },
          {
            q: 'When does the 24-hour clock start?',
            a: 'When you become aware of the actively exploited vulnerability or severe incident (Art. 14(2)(a)). The regulation does not define the moment, so use the earliest one you could defend.',
            link: '/guides/cra-24-hour-clock/',
          },
          {
            q: 'Do weekends or public holidays pause the clock?',
            a: 'No. The 24-hour and 72-hour limits are counted in hours, and Article 14 gives no extension for nights, weekends or holidays. We treat the 14-day and one-month limits the same way and never extend them.',
          },
          {
            q: 'What if our fix takes longer than 14 days?',
            a: 'The 14 days for the final report on a vulnerability start only when a corrective or mitigating measure is available (Art. 14(2)(c)). Until then there is no final-report date, but the early warning and notification still apply.',
          },
          {
            q: 'A researcher reported a vulnerability to us. Do we have to report it?',
            a: 'Not as an actively exploited vulnerability, if there is no evidence a malicious actor used it (Art. 3(42), recital 68). You can report it voluntarily (Art. 15).',
            link: '/guides/cra-what-to-report/',
          },
          {
            q: 'Can the authority ask for more after we file?',
            a: 'Yes. The CSIRT that receives your report may ask for an intermediate report on status updates (Art. 14(6)).',
          },
          {
            q: 'Do we also have to tell our users?',
            a: 'Yes. After becoming aware, inform the impacted users, and where appropriate all users, and say what they can do to reduce the impact (Art. 14(8)).',
          },
          {
            q: 'What happens if we report late?',
            a: 'Missing the Article 14 obligations can be fined up to EUR 15 million or 2.5% of worldwide annual turnover, whichever is higher (Art. 64(2)). Microenterprises and small enterprises are not fined for missing the 24-hour early warning (Art. 64(10)(a)).',
          },
        ],
      },
      {
        id: 'laws',
        heading: 'CRA, NIS2 and GDPR together',
        items: [
          {
            q: 'How is CRA reporting different from NIS2 and GDPR?',
            a: "Each law has its own trigger, recipient and clock. The CRA covers your product, NIS2 your organisation's service, GDPR personal data. One incident can fall under all three.",
            link: '/guides/cra-nis2-gdpr-reporting/',
          },
          {
            q: 'Does NIS2 apply to us?',
            a: "NIS2 covers entities in the sectors listed in its Annexes I and II, cloud computing providers among them, that are medium-sized or larger (NIS2 Art. 2(1)). Some types are covered regardless of size (Art. 2(2)). Your country's national law sets the details.",
          },
          {
            q: 'Can one report cover the CRA, NIS2 and GDPR?',
            a: 'No. Each goes to a different recipient: the CRA report to the CSIRT and ENISA through the Single Reporting Platform (CRA Art. 14(7)), NIS2 to the national CSIRT or competent authority (NIS2 Art. 23(1)), GDPR to the data protection authority (GDPR Art. 33(1)). Write them from one incident timeline so the facts match.',
          },
          {
            q: 'What is the GDPR deadline for a data breach?',
            a: 'Where feasible, 72 hours after becoming aware, unless the breach is unlikely to result in a risk to people. A later notification must give reasons for the delay (GDPR Art. 33(1)).',
          },
        ],
      },
      {
        id: 'on-call',
        heading: 'Running on-call',
        items: [
          {
            q: 'How many people do we need for on-call?',
            a: 'With three people each is on call every third week, which works but is heavy; five or more is sustainable. One primary, one backup, weekly shifts, handover in working hours.',
            link: '/guides/on-call-rotation-small-team/',
          },
          {
            q: 'Who should be woken if the on-call engineer does not answer?',
            a: 'Write an escalation policy before you need it: for example the primary by phone after 5 minutes, the backup after 15, the engineering lead after 30.',
            link: '/guides/escalation-policy/',
          },
          {
            q: 'Can our support team wake a developer?',
            a: 'They should have one button or number that always reaches whoever is on call now, and permission to use it. A customer saying "I can see someone else\'s data" can start a legal clock.',
            link: '/guides/support-to-developer-escalation/',
          },
        ],
      },
    ],
  },
  // The on-call product page (2026-12-06 rewrite, Better Stack-style product page in our look):
  // a section per part of on-call, each with a screen; home's feature cards link to the anchors.
  oncall: {
    title: 'On-call scheduling and escalation for teams of 3 to 20',
    description:
      'Rotas on a calendar, escalation you can test, phone calls in each person’s language, Slack and Teams buttons. For teams of 3 to 20. First month free.',
    breadcrumb: 'On-call',
    heading: 'On-call that wakes the right person',
    // The part of the heading drawn in colour on the link preview.
    highlight: 'the right person',
    intro:
      'For teams of 3 to 20 engineers. Your monitoring sends an alert, Within24 finds who is on call and keeps trying (Telegram, email, then a phone call, then the next person) until someone takes it.',
    status: 'First month free, 10 phone calls included. No card needed.',
    primary: 'Start free',
    secondary: 'See pricing',
    onPage: 'On this page',
    sections: [
      {
        id: 'alert',
        nav: 'When an alert comes in',
        heading: 'What happens when an alert comes in',
        paragraphs: ['An example: a P1 alert at night and an escalation policy with three steps.'],
        points: [
          {
            lead: '03:12',
            text: 'Grafana sends an alert to the alert URL of your Checkout service. Within24 opens a P1 incident: “Checkout API: 5xx above 5%”.',
          },
          {
            lead: '03:12',
            text: 'Mia is on call this week. She gets a Telegram message with an Acknowledge button and an email. The incident also appears in your Slack or Teams channel.',
          },
          {
            lead: '03:17',
            text: 'Nobody has acknowledged, so Within24 calls Mia. The call says the priority, the service and what broke, in Mia’s language. She presses 1 to take it, or 2 to pass it on.',
          },
          {
            lead: '03:19',
            text: 'Mia presses 1. The escalation stops, nobody else is woken, and the timeline records who was notified, how, and who took it.',
          },
        ],
        after: [
          'If Mia had not answered, the next step would have called everyone in the Backend team. When nobody answers the last step, the policy can start again from the top, and the workspace owners get a last call. A repeat of the same alert is added to the open incident: it does not wake anyone a second time.',
        ],
        links: [],
      },
      {
        id: 'rotas',
        nav: 'Rotas',
        heading: 'Rotas that find their own gaps',
        paragraphs: [
          'Set up a rotation once. Shifts change weekly, daily or every few hours, and a shift can last 12 hours or two weeks. You pick the handoff time and its time zone; handoffs keep the local clock time when daylight saving changes.',
          'The calendar shows the next four weeks and lists every stretch when nobody is on call, before it happens.',
        ],
        points: [
          {
            lead: 'Edit on the calendar.',
            text: 'Drag a person to the moment they take over, select a stretch and pick who covers it, or drag one shift onto another to swap. Undo takes back a step, and nothing is saved until you press Save.',
          },
          {
            lead: 'Everyone handles their own time.',
            text: 'Each person can give a shift away or take one over. Owners change the order of the rotation.',
          },
          {
            lead: 'Shifts in your own calendar.',
            text: 'Each person gets a private link to their shifts for Google Calendar, Apple Calendar or Outlook. Swaps show up there by themselves.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Read the guide: on-call rotation for a team of 3 to 10',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Escalation',
        heading: 'Escalation you can test',
        paragraphs: [
          'A policy is a list of steps. Each step reaches whoever is on call in a rotation, a named person or a whole team, by Telegram, email or a phone call, then waits a few minutes for someone to take it. If nobody does, the policy can run again a few more times before the owners get a last call.',
        ],
        points: [
          {
            lead: 'Check what happens.',
            text: 'Pick a time, say Saturday 03:00, and see who would be called, when and how. Nobody is woken by the check.',
          },
          {
            lead: 'See the weak spots.',
            text: 'The check shows a step with nobody on call, or a person who cannot get a phone call because their number is missing.',
          },
          {
            lead: 'Test the real path.',
            text: 'When it looks right, send a test alert from the service and watch it reach the person on call.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Read the guide: a starting escalation policy',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'incidents',
        nav: 'Incidents',
        heading: 'All incidents in one list',
        paragraphs: [
          'Each service you monitor, such as Checkout or the database, has its own alert URL and its own escalation policy. Everything they send lands in one list.',
        ],
        points: [
          {
            lead: 'Repeats are counted, not re-sent.',
            text: 'When the same alert fires again while the incident is open, it is counted on that incident instead of waking someone twelve times.',
          },
          {
            lead: 'Priority P1 to P5.',
            text: 'Taken from the alert, or from its severity when the alert has none.',
          },
          {
            lead: 'Views and filters.',
            text: 'Mine, not acknowledged, snoozed and closed. Acknowledge or close many incidents at once.',
          },
          {
            lead: 'Snooze, notes, pass on.',
            text: 'Snooze an incident for a while: when the time is up, the escalation starts again from the first step. Leave a note for whoever takes over, or pass it on to the next step.',
          },
          {
            lead: 'A full timeline.',
            text: 'Every message sent, whether it went through, and who did what and when.',
          },
          {
            lead: 'Issues in Jira and Linear.',
            text: 'Every new incident can get its own issue with a link back. Acknowledging and closing the incident add a comment to it.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'board',
        nav: 'Incident board',
        heading: 'After the alert: the incident on one board',
        paragraphs: [
          'Every incident gets a board: the alert, who was notified, the Jira or Linear issue, the status page notice and the review, joined by arrows in the order things happened. It updates live while the team works, and everyone can move cards and add notes.',
        ],
        points: [
          {
            lead: 'Paste a log.',
            text: 'Put the log lines from the time of the incident on the board. AI finds the line where it began and names the likely cause. Emails, IP addresses, keys and names are taken out before AI reads it.',
          },
          {
            lead: 'Questions the timeline does not answer.',
            text: 'AI asks only what a review needs and nobody wrote down. Your answers go into the review draft.',
          },
          {
            lead: 'Follow-up tasks.',
            text: 'AI proposes what to do so it does not happen again. Accept a task and create it in Jira or Linear in one click.',
          },
          {
            lead: 'Ask about the incident.',
            text: 'Who was notified first? How long until someone took it? The answer comes from the timeline.',
          },
        ],
        after: [
          'The board is part of every plan and needs a computer screen. AI on the board is part of the paid plans and of the first month.',
        ],
        links: [],
      },
      {
        id: 'answer',
        nav: 'Answering',
        heading: 'Answer from wherever you are',
        paragraphs: [],
        points: [
          {
            lead: 'Phone call.',
            text: 'In each person’s language, with the priority, the service and why they are called. Press 1 to take it, 2 to pass it on.',
          },
          {
            lead: 'Telegram and email.',
            text: 'A Telegram message with an Acknowledge button, and an email with a link.',
          },
          {
            lead: 'Slack and Microsoft Teams.',
            text: 'Each incident appears in your channel with Acknowledge, Close and Open in Within24 buttons, and the message updates when someone takes it.',
          },
        ],
        after: [
          'The channel is an extra place to follow incidents: the person on call is still woken by phone, Telegram or email. Someone without a phone number gets Telegram and email instead of a call, and everyone can send themselves a test alert from their profile.',
        ],
        links: [],
      },
      {
        id: 'heartbeats',
        nav: 'Heartbeats',
        heading: 'Heartbeats for jobs that stop quietly',
        paragraphs: [
          'A backup that stops running never sends an alert. Give each scheduled job a secret URL and call it at the end of every run; a curl line is enough. If no call comes in on time, Within24 opens an incident and escalates as usual, and the next good run closes it.',
        ],
        points: [
          { lead: 'Report a failure.', text: 'Calling the URL with /fail alerts at once.' },
          {
            lead: 'Quiet windows.',
            text: 'Hold alerts at night or at weekends. A call missed in the window alerts when the window ends.',
          },
          {
            lead: 'URL checks.',
            text: 'Within24 can also open your web address as often as every minute, and wakes the person on call when it stops answering twice in a row.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'response-times',
        nav: 'Response times',
        heading: 'See how fast your team answers',
        paragraphs: [
          'Time to acknowledge (MTTA) and time to resolve (MTTR), average and median, for the last 7, 30 or 90 days or 12 months.',
        ],
        points: [
          {
            lead: 'Out of hours.',
            text: 'The share of incidents that came before 08:00, from 20:00 or at weekends.',
          },
          {
            lead: 'Who carries the load.',
            text: 'Tables by service, by priority and by who acknowledged. Useful when you decide whether the rota is fair.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'monitoring',
        nav: 'Monitoring tools',
        heading: 'Works with your monitoring',
        paragraphs: ['Each service gets an alert URL. Paste it into the tool that watches it.'],
        points: [
          { lead: 'Grafana.', text: 'Add a webhook contact point with the alert URL.' },
          { lead: 'Prometheus Alertmanager.', text: 'A webhook receiver with the alert URL.' },
          {
            lead: 'Sentry.',
            text: 'The WebHooks integration and an alert rule action. Repeats of one Sentry issue are counted on one incident.',
          },
          {
            lead: 'Zabbix, Datadog, Uptime Kuma and Amazon CloudWatch.',
            text: 'The app shows what to paste into each of them. When the problem is over, the incident closes by itself.',
          },
          {
            lead: 'Anything else.',
            text: 'New Relic or your own scripts: send JSON with a title and a severity. The same title with status “resolve” closes the incident.',
          },
          { lead: 'Using PagerDuty?', text: 'Within24 can run alongside it.' },
        ],
        after: [
          'Moving off Opsgenie? It shuts down on 5 April 2027. Import people, teams, rotations and escalation policies in one step with an Opsgenie API key, used once and never stored. The result lists what carried over differently, and Undo import removes everything it created.',
        ],
        links: [
          { label: 'Within24 as an Opsgenie alternative', href: '/opsgenie-alternative/' },
          {
            label: 'Read the guide: Opsgenie end of support and a one-week migration plan',
            href: '/guides/opsgenie-migration/',
          },
        ],
      },
      {
        id: 'legal',
        nav: 'EU reporting',
        heading: 'When an incident is also a legal one',
        paragraphs: [
          'Mark an incident as reportable and the CRA, NIS2 and GDPR clocks start from the moment you became aware, with a draft of each report. Until then, an alert is just an alert.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'What the CRA asks of you', href: '/cra/' },
          { label: 'Calculate your reporting deadlines', href: '/deadlines/' },
        ],
      },
    ],
    // What people get outside the app, next to the "Answering" section (example data).
    visuals: {
      answer: {
        call: 'Phone call',
        callText:
          '“Priority P1 incident on Checkout: 5xx above 5%. You are on call for Backend main. Press 1 to take it. Press 2 to pass it on.”',
        telegram: 'Telegram',
        incident: 'P1 · Checkout API: 5xx above 5%',
        acknowledge: 'Acknowledge',
        slack: 'Slack · #incidents',
        onCall: 'Mia Novak is on call',
        close: 'Close',
        open: 'Open in Within24',
      },
    },
    notYet: {
      heading: 'What Within24 does not do',
      lead: 'So you can decide quickly:',
      items: [
        'It does not monitor your servers: it takes alerts from the tools that do. What it can check itself is whether a web address answers.',
        'No SMS and no mobile app yet: alerts come by phone call, Telegram, email, Slack and Teams.',
        'No shared calendar of the whole team’s shifts yet; each person gets their own.',
      ],
    },
    setup: {
      heading: 'Set up in about 15 minutes',
      steps: [
        'Sign up with your work email. There is no password: you get a sign-in link.',
        'Add your phone number and take a free test call. The short set-up makes your alert URLs, a weekly rota with you on it and a default escalation policy.',
        'Invite your colleagues. Each of them links Telegram and adds a phone number in their profile.',
        'Paste the alert URL into Grafana, Alertmanager, Sentry or any other tool.',
        'Send a test alert and watch it reach the person on call.',
      ],
      foot: 'Hosted in the EU. First month free with 10 phone calls, no card.',
    },
    pricing: {
      heading: 'Pricing',
      intro: 'Phone calls are included in both plans.',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Do we have to stop using PagerDuty?',
          a: 'No. Within24 can run alongside it: send it the alerts you want, or use it only for the EU reporting clocks.',
        },
        {
          q: 'What happens when the person on call is asleep?',
          a: 'The escalation does not wait for them forever. After the minutes you set, the next step reaches the next person or the whole team, and the workspace owners get a last call if nobody answers.',
        },
        {
          q: 'Are phone calls included?',
          a: 'Yes. Starter includes 100 calls a month and Team 500, as fair use. If you reach the number, the owners get one email and the calls keep going. The first free month includes 10 calls.',
        },
        {
          q: 'Can people on call manage their own shifts?',
          a: 'Yes. Each person can give a shift away, take one over and see their shifts in their own calendar. Owners set up the rotations and the escalation.',
        },
        {
          q: 'How do we move from Opsgenie?',
          a: 'Import people, teams, rotations and escalation policies in one step, send your alerts to both tools for a week, then switch Opsgenie off. The migration guide has the full plan.',
        },
        {
          q: 'Where is our data kept?',
          a: 'Within24 runs on servers in the EU. The privacy policy lists every service that handles data for us, such as the phone and email providers.',
        },
      ],
    },
    next: {
      heading: 'Set up on-call for your team today',
      text: 'Sign up with your work email. The first month is free, with 10 phone calls and no card.',
    },
  },
  // Landing page for teams replacing Opsgenie before its end of support.
  opsgenieAlt: {
    title: 'Opsgenie alternative for teams of 3 to 20',
    description:
      'Opsgenie shuts down on 5 April 2027. Within24 is on-call for teams of 3 to 20: rotas, escalation, one price per team, hosted in the EU. First month free.',
    breadcrumb: 'Opsgenie alternative',
    heading: 'An Opsgenie alternative for teams of 3 to 20',
    highlight: 'Opsgenie alternative',
    intro:
      'Opsgenie shuts down on 5 April 2027. Within24 is on-call for teams of 3 to 20 people: bring your rotas and escalation policies over in one step, check who would be woken, and pay one price for the whole team.',
    primary: 'Start free',
    secondary: 'See pricing',
    status: 'First month free, 10 phone calls included. No card needed.',
    onPage: 'On this page',
    importMap: {
      title: 'What the import brings over',
      columns: ['In Opsgenie', 'In Within24'],
      rows: [
        ['Users', 'People'],
        ['Teams', 'Teams with their members'],
        ['Schedules', 'Schedules with their rotations'],
        ['Overrides', 'Overrides'],
        ['Escalation policies', 'Escalation policies'],
        ['Integrations', 'Alert sources with new alert URLs'],
        ['Heartbeats', 'Set up again under Heartbeats'],
      ],
    },
    sections: [
      {
        id: 'import',
        nav: 'Import',
        heading: 'Bring your setup over in one step',
        paragraphs: [
          'Paste a read-only Opsgenie API key, and Within24 creates your people, teams, schedules, escalation policies and alert sources in one step. It usually takes under a minute.',
        ],
        points: [
          {
            lead: 'The key is used once.',
            text: 'It reads your account and is then forgotten. We do not store it, and you can delete it in Opsgenie afterwards.',
          },
          {
            lead: 'You see what changed on the way.',
            text: 'Opsgenie and Within24 do not match one to one, so the import ends with a short list of everything that carried over differently.',
          },
          {
            lead: 'Undo import.',
            text: 'One button removes everything the import created. What was in your workspace before stays.',
          },
        ],
        after: [],
        links: [{ label: 'How the Opsgenie import works', href: '/opsgenie-import/' }],
      },
      {
        id: 'rotas',
        nav: 'Rotas',
        heading: 'Your rotas, on a calendar',
        paragraphs: [
          'Each Opsgenie schedule comes over with its rotations, people and hours. The calendar shows the next four weeks and every stretch when nobody is on call, before it happens.',
        ],
        points: [
          {
            lead: 'Edit on the calendar.',
            text: 'Drag a handoff, pick who covers a stretch, or drag one shift onto another to swap. Nothing is saved until you press Save.',
          },
          {
            lead: 'Everyone handles their own time.',
            text: 'Each person can give a shift away or take one over, and sees their shifts in Google Calendar, Apple Calendar or Outlook.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Read the guide: on-call rotation for a team of 3 to 10',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Escalation',
        heading: 'Escalation you can test',
        paragraphs: [
          'Your policies come over with their steps and waits, up to 10 steps and 5 repeats. Each step reaches whoever is on call in a rotation, a named person or a whole team, by Telegram, email or a phone call.',
        ],
        points: [
          {
            lead: 'Check what happens.',
            text: 'Pick a time, say Saturday 03:00, and see who would be called, when and how. Nobody is woken by the check.',
          },
          {
            lead: 'See the weak spots.',
            text: 'A step with nobody on call, or a person without a phone number, shows up before the night it matters.',
          },
          {
            lead: 'Two rules change.',
            text: '“If not closed” steps stop when someone acknowledges, and “team admins” in a policy become every member of the team.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Read the guide: a starting escalation policy',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'alerts',
        nav: 'Alerts',
        heading: 'Alerts from the same tools, in one list',
        paragraphs: [
          'Each Opsgenie integration becomes an alert source with its own alert URL and escalation policy. Paste the new URL into Grafana, Prometheus Alertmanager, Sentry or anything that can send JSON.',
        ],
        points: [
          {
            lead: 'Priority P1 to P5.',
            text: 'Taken from the alert, or from its severity when the alert has none.',
          },
          {
            lead: 'Repeats are counted, not re-sent.',
            text: 'When the same alert fires again while the incident is open, it is counted on that incident.',
          },
          {
            lead: 'Snooze, notes, pass on.',
            text: 'Snooze an incident for a while, leave a note for whoever takes over, or pass it on to the next step. Acknowledge or close many at once.',
          },
        ],
        after: [],
        links: [{ label: 'Set-up for each monitoring tool', href: '/on-call/#monitoring' }],
      },
      {
        id: 'answer',
        nav: 'Answering',
        heading: 'Woken by a phone call, Telegram, Slack or Teams',
        paragraphs: [
          'Phone calls are included in every paid plan, in each person’s language. Press 1 to take the incident, 2 to pass it on.',
        ],
        points: [
          {
            lead: 'Telegram and email.',
            text: 'A Telegram message with an Acknowledge button, and an email with a link.',
          },
          {
            lead: 'Slack and Microsoft Teams.',
            text: 'Each incident appears in your channel with Acknowledge and Close buttons.',
          },
          {
            lead: 'No mobile app or SMS yet.',
            text: 'If your team depends on them, say so in the app: it decides what we build next.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'legal',
        nav: 'EU',
        heading: 'Hosted in the EU, with legal clocks if you need them',
        paragraphs: [
          'Within24 runs on servers in the EU, and alerts, rotas and incident history stay there.',
          'If you sell software in the EU, mark an incident as reportable and the CRA, NIS2 and GDPR clocks start next to the paging. Until then, an alert is just an alert.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'What the CRA asks of you', href: '/cra/' },
          { label: 'Calculate your reporting deadlines', href: '/deadlines/' },
        ],
      },
    ],
    notYet: {
      heading: 'What does not come over',
      lead: 'So you can plan the move:',
      items: [
        'Heartbeats: set them up again under Heartbeats. Each gets a new URL.',
        'Integrations to another Opsgenie account (MSP sub-accounts).',
        'No SMS or mobile app yet.',
        'Within24 does not monitor your servers: it takes alerts from the tools that do. What it can check itself is whether a web address answers.',
      ],
    },
    setup: {
      heading: 'Move in a week',
      steps: [
        'Sign up with your work email and run the import with a read-only Opsgenie key.',
        'Read the list of what carried over differently and adjust rotations and policies.',
        'Add the new alert URLs to your monitoring next to Opsgenie, so both tools get every alert.',
        'For a week, check that both wake the same person, and test the 3 a.m. path with the real person on call.',
        'Switch Opsgenie off and delete the API key there.',
      ],
      foot: 'Opsgenie is switched off on 5 April 2027, and data that has not been moved is deleted.',
    },
    pricing: { heading: 'Pricing', intro: 'Phone calls are included in both plans.' },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Can I try Within24 while Opsgenie still runs?',
          a: 'Yes. Import, point your alerts at both tools for a week, and switch Opsgenie off when nothing differs.',
        },
        {
          q: 'Is my Opsgenie API key stored?',
          a: 'No. It is used to read your account during the import and then dropped. You can delete the key in Opsgenie afterwards.',
        },
        {
          q: 'Do I have to move to Jira Service Management?',
          a: 'No. It is the path Atlassian offers, not a requirement. You can move to any on-call tool.',
        },
        {
          q: 'What happens to my data if I do nothing?',
          a: 'Atlassian deletes Opsgenie data that has not been moved when it switches the product off on 5 April 2027.',
        },
        {
          q: 'Are phone calls included?',
          a: 'Yes. Starter includes 100 calls a month and Team 500, as fair use. If you reach the number, the owners get one email and the calls keep going. The first free month includes 10 calls.',
        },
        {
          q: 'Does Within24 work for a team larger than 20?',
          a: 'The plans cover up to 20 people on call. Write to us if you are larger.',
        },
      ],
    },
    next: {
      heading: 'Bring your Opsgenie setup over',
      text: 'Sign up with your work email and run the import. The first month is free, with 10 phone calls and no card.',
    },
  },
  cra: {
    title: 'Cyber Resilience Act: what to report and when',
    description:
      'What the EU Cyber Resilience Act asks when something goes wrong: who reports, to whom, the 24-hour, 72-hour and final-report deadlines, and key dates.',
    breadcrumb: 'The CRA',
    // Checked against the text of Regulation (EU) 2024/2847 in the Official Journal (OJ L, 20.11.2024).
    verified:
      'Last verified: 25 October 2026, against the text published in the Official Journal on 20 November 2024.',
    asks: {
      heading: 'What the Cyber Resilience Act asks of you',
      intro:
        'The Cyber Resilience Act (Regulation (EU) 2024/2847) sets security rules for hardware and software sold in the EU. Most of it is about how you build and maintain a product. One part is about what happens when something goes wrong: you report it, on a clock.',
      facts: [
        {
          name: 'Who',
          text: 'Manufacturers of products with digital elements made available on the EU market.',
          ref: 'Article 2(1), Article 3(1) and (13)',
        },
        {
          name: 'What to report',
          text: 'Actively exploited vulnerabilities in your product, and severe incidents that affect its security.',
          ref: 'Article 14(1) and 14(3)',
        },
        {
          name: 'To whom',
          text: 'The CSIRT designated as coordinator and ENISA, at the same time, through the ENISA Single Reporting Platform.',
          ref: 'Article 14(1), 14(7) and Article 16',
        },
        {
          name: 'How fast',
          text: 'Without undue delay: an early warning within 24 hours of becoming aware, a notification within 72 hours, then a final report.',
          ref: 'Article 14(2) and 14(4)',
        },
      ],
      datesHeading: 'Key dates',
      // The status of each date is worked out when the site is built.
      upcoming: 'In {months} months',
      upcomingSoon: 'In less than a month',
      dates: [
        {
          date: '2024-12-10',
          label: '10 December 2024',
          done: 'In force',
          text: 'The Regulation entered into force.',
          ref: 'Article 71(1)',
        },
        {
          date: '2026-06-11',
          label: '11 June 2026',
          done: 'Applies',
          text: 'Rules for notifying conformity assessment bodies start to apply (Chapter IV, Articles 35 to 51).',
          ref: 'Article 71(2)',
        },
        {
          date: '2026-09-11',
          label: '11 September 2026',
          done: 'Applies now',
          text: 'Reporting starts. Article 14 applies from this date, also to products placed on the market before 2027.',
          ref: 'Article 71(2) and 69(3)',
        },
        {
          date: '2027-12-11',
          label: '11 December 2027',
          done: 'Applies',
          text: 'Everything else applies: essential requirements, conformity assessment and CE marking.',
          ref: 'Article 71(2)',
        },
      ],
      link: 'Calculate your reporting deadlines',
    },
    reports: {
      heading: 'Three reports, three clocks',
      intro:
        'Article 14 sets three stages. Within24 runs a clock for each one and AI drafts each report when you ask. You review each draft and submit it on the ENISA Single Reporting Platform yourself.',
      due: 'Due',
      covers: 'What the report covers',
      within24: 'What Within24 does',
      stages: [
        {
          name: 'Early warning',
          due: 'Without undue delay, at the latest 24 hours after you become aware.',
          covers:
            'That it happened, and the Member States where your product is available. For incidents, whether it looks caused by an unlawful or malicious act.',
          within24:
            'Starts the clocks when your team marks the incident as reportable. Calls the on-call person until someone answers. Drafts the warning from the alert and the first notes.',
        },
        {
          name: 'Notification',
          due: 'Without undue delay, at the latest 72 hours after you become aware.',
          covers:
            'What is known so far, what you have done, what users can do to mitigate it, and how sensitive the information is.',
          within24:
            'Builds the incident timeline as you work: alerts, notes, status changes. Drafts the notification with a source for each statement.',
        },
        {
          name: 'Final report',
          due: 'Vulnerability: 14 days after a fix or mitigation is available. Incident: one month after you submit the notification.',
          covers:
            'A description with severity and impact. For a vulnerability: the malicious actor, if known, and the security update. For an incident: the likely root cause and the mitigation measures.',
          within24:
            'Waits for “fix available at” and starts the last clock then. Drafts the final report from the closed incident.',
        },
      ],
      users:
        'You also have to tell affected users about the issue and what they can do (Article 14(8)). Within24 drafts that message too.',
    },
    scope: {
      heading: 'Does the CRA apply to you?',
      intro:
        'It depends on what you ship, not on how big you are. Use this as a first check, then read your case against the official text.',
      shipHeading: 'If you ship',
      usuallyHeading: 'Usually',
      items: [
        {
          name: 'Mobile apps, desktop or self-hosted software',
          text: 'In scope when they can connect to a device or network, which nearly all do (Article 2(1)).',
        },
        {
          name: 'Connected devices and firmware',
          text: 'In scope. Some product categories are listed as important or critical (Annexes III and IV) and need a stricter conformity assessment (Articles 7 and 8).',
        },
        {
          name: 'SDKs and libraries',
          text: 'In scope when you supply them as part of a commercial activity, paid or free (Article 3(22)).',
        },
        {
          name: 'SaaS only',
          text: 'Not in scope on its own: cloud services fall under NIS2 instead. A backend is covered when it is remote data processing a product needs to work, like the server behind your app (Article 3(2), recital 12).',
        },
        {
          name: 'Open source with no commercial activity',
          text: 'Not in scope (recital 18). Organisations that support open source meant for commercial use have lighter duties as open-source software stewards (Article 24).',
        },
        {
          name: 'From outside the EU',
          text: 'In scope for products made available on the EU market, wherever you are based. Article 14(7) sets which CSIRT you report to.',
        },
      ],
      link: 'Check which deadlines apply to your product',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          q: 'Does the Cyber Resilience Act apply to SaaS?',
          a: 'Usually not directly. The CRA covers products with digital elements, and recital 12 points cloud services to NIS2. A cloud backend is in scope when it is remote data processing for a product you ship, such as the server an app or device needs to work (Article 3(1) and (2)).',
        },
        {
          q: 'When does CRA reporting start?',
          a: 'Reporting of actively exploited vulnerabilities and severe incidents applies from 11 September 2026. The other requirements apply from 11 December 2027.',
        },
        {
          q: 'Does CRA reporting apply to products sold before 2027?',
          a: 'Yes. The reporting obligations apply from 11 September 2026 to all products with digital elements on the market, including those placed on the market earlier (Article 69(3)).',
        },
        {
          q: 'How is this different from NIS2 and GDPR reporting?',
          a: 'Each law has its own trigger, authority and clock. NIS2 covers incidents at essential and important entities. GDPR covers personal data breaches. One incident can fall under all three, and Within24 runs their clocks side by side.',
        },
      ],
    },
    sourcesHeading: 'Sources',
    sources: [
      {
        name: 'Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj',
      },
    ],
    next: {
      heading: 'Work out your own deadlines',
      calculator: 'Calculate your reporting deadlines',
      earlyAccess: 'Start free',
    },
  },
  formError: {
    invalid: {
      title: 'Please check the form',
      body: 'Some details were missing or not valid. Go back and check the email address and the other fields.',
    },
    verification: {
      title: 'We could not verify the request',
      body: 'The spam check failed. Go back and send the form again.',
    },
    unavailable: {
      title: 'Sign-up is not available right now',
      body: 'Please try again later. Nothing was saved.',
    },
    description: 'The form could not be sent.',
    backKit: 'Back to the Incident Kit',
    backPricing: 'Back to pricing',
  },
  // The CRA check chat in the page corner (src/components/cra-check). Facts in `clocks` come
  // from rules/v1.json (CRA, actively exploited vulnerability; verified 2026-10-27).
  // The "Ask our AI" chat in the corner of every page (src/components/ask). Its answers come
  // from the backend; off-topic questions get `offTopic`, never the model's text.
  askChat: {
    launcherStrong: 'Questions?',
    launcher: 'Ask our AI',
    launcherOpen: 'Open the chat with our AI',
    hideLauncher: 'Hide',
    title: 'Ask Within24',
    subtitle: 'AI answers in seconds, any time',
    close: 'Close the chat',
    restart: 'Start a new chat',
    greeting:
      'Hi! Ask me anything about Within24: on-call, escalation, moving from Opsgenie, EU reporting deadlines or prices.',
    suggestions: [
      'How much does it cost?',
      'Can we move from Opsgenie?',
      'How does escalation work?',
    ],
    cra: 'Does the CRA apply to my product?',
    label: 'Your question',
    placeholder: 'Ask anything about Within24…',
    send: 'Send',
    note: 'Please don’t share passwords or personal data.',
    you: 'You',
    ai: 'Within24 AI',
    thinking: 'AI is answering',
    offTopic:
      'I can only help with Within24: on-call, alerts, moving from Opsgenie, EU reporting deadlines and prices. What would you like to know?',
    left: '{n} of {max} questions left today',
    count: '{n} of {max} characters',
    errors: {
      empty: 'Write your question first.',
      network: 'No connection. Check your internet and try again.',
      robot: 'We could not confirm you are not a robot. Reload the page and try again.',
      tooMany: 'That is the limit for today. Please come back tomorrow.',
      full: 'This chat is long enough. Start a new chat to go on.',
      unavailable: 'The AI is not available right now. Please try again later.',
    },
  },
  craCheck: {
    launcher: 'Does the CRA apply to you?',
    launcherOpen: 'Open the CRA check',
    hideLauncher: 'Hide',
    title: 'CRA check',
    subtitle: 'AI, answers from the law text',
    close: 'Close the CRA check',
    restart: 'Start over',
    stepOf: 'step {n} of 4',
    stepDone: 'done',
    stepsLabel: 'Steps',
    steps: ['Email', 'Product', 'Answer', 'Your problem'],
    you: 'You',
    greeting:
      'Hi. I check whether the EU Cyber Resilience Act applies to your product and cite the articles behind the answer.',
    askEmail:
      'First, your work email. We use it to follow up on your check and to tell you when Within24 is ready.',
    askEmailSmall: 'You confirm the address by email. Unsubscribe any time.',
    emailLabel: 'Work email',
    emailPlaceholder: 'you@company.com',
    continue: 'Continue',
    askProduct:
      'Thanks. Now describe your product: what it does, who uses it and how it connects. A sentence or two is enough.',
    productLabel: 'Describe your product',
    productPlaceholder: 'A Wi-Fi camera with a phone app…',
    examples: [
      {
        label: 'Smart door lock',
        text: 'We make a smart door lock. People open it with our phone app, and the app talks to the lock through our own cloud.',
      },
      {
        label: 'Project-management SaaS',
        text: 'A project management web app. Customers use it in the browser; there is nothing to install.',
      },
      {
        label: 'We make an app',
        text: 'We make a mobile app that people install from the App Store and Google Play.',
      },
    ],
    answerLabel: 'Your answer',
    answerPlaceholder: 'Your answer',
    questionsLeft: 'I can ask {n} more at most.',
    send: 'Send',
    thinking: 'Checking',
    thinkingSteps: [
      'Reading scope and exclusions',
      'Comparing with the Annex III and IV categories',
      'Checking every article against the text',
    ],
    verdicts: {
      in_scope: 'Yes, the CRA applies',
      out_of_scope: 'No, the CRA does not apply',
      depends: 'It depends',
      off_topic: 'This check covers only the CRA',
    },
    categories: {
      default: 'Default category',
      important_class_i: 'Important product, class I',
      important_class_ii: 'Important product, class II',
      critical: 'Critical product',
    },
    clocks: {
      intro: 'If a vulnerability in it is actively exploited, you report:',
      lanes: ['Early warning', 'Notification', 'Final report'],
      caption: '24 h · 72 h · 14 days after the fix',
      link: 'Calculate your dates',
    },
    copy: 'Copy answer',
    copied: 'Copied',
    askPain:
      'One last question. What is the hardest part of CRA reporting or incident response for you right now?',
    askPainSmall: 'Your answer goes straight to the team. We build next what people tell us here.',
    pains: {
      which_reports: 'Not sure which reports we owe',
      reports_take_long: 'Writing the reports takes too long',
      nobody_watches_clock: 'Nobody watches the clock at night',
      wrong_person_woken: 'Night alerts wake the wrong person',
      customers_ask_cra: 'Customers ask us about the CRA',
      other: 'Write my own',
    },
    painLabel: 'Your biggest problem',
    painPlaceholder: 'Tell us in your own words',
    thanks:
      'Thank you. We read every answer. If many teams name the same problem, we build for it first.',
    checkInbox: 'Check your inbox and confirm your address.',
    earlyAccess: 'Start free',
    footnote: 'We keep what you write here to improve Within24.',
    privacy: 'Privacy policy',
    source: 'Answers quote Regulation (EU) 2024/2847.',
    errors: {
      email: 'That does not look like an email address.',
      robot: 'We could not confirm you are not a robot. Reload the page and try again.',
      tooMany: 'Too many checks from your network. Please try again in an hour.',
      expired: 'This check has expired. Start over to run a new one.',
      unavailable: 'The check is not available right now. Please try again in a few minutes.',
      network: 'No connection. Check your network and try again.',
    },
  },
  privacy: {
    title: 'Privacy policy',
    description:
      'What personal data Within24 collects, why, which providers process it, how long we keep it and how to use your rights.',
    lastUpdated: 'Last updated',
    updatedOn: '25 December 2026',
    // Shown on translations only (not on the English page): the English text is the binding one.
    translationNote:
      'This is a translation. If it differs from the English version, the English version applies.',
    // Text approved by the owner on 2026-10-27; the CRA check parts (2026-11-01) were approved with PR #24; the AI guide parts (2026-11-18) were approved with PR #27; the help chat parts were approved by the owner on 2026-11-23; the activity log parts (2026-12-02) and the Google Ads parts (2026-12-03) await the owner’s OK; the sign-up source and workspace steps parts (2026-12-05) were approved with PR #50; the usage counts and AI notes parts (2026-12-05) await the owner’s OK; the AI on incidents row (2026-12-17) was approved by the owner on 2026-12-17
    // in the pull request. Provider facts checked against the pages linked below. Inline links
    // use [text](https://…).
    intro:
      'This policy explains what personal data Within24 collects on within24.app, why, and what you can do about it. Reading the site and using the calculator need no personal data. We collect your email only when you send one of our forms, use the CRA check, or ask for the full analysis of the AI guide. This policy also covers the help chat and the activity log in our web app (app.within24.app).',
    sections: [
      {
        heading: 'Who is responsible',
        blocks: [
          {
            p: 'Within24 is run by a private company registered in the European Union. The company is the controller of the personal data described here. For any question about this policy or your data, write to [hello@within24.app](mailto:hello@within24.app).',
          },
        ],
      },
      {
        heading: 'What we collect and why',
        blocks: [
          {
            table: {
              head: ['Where', 'What we receive', 'Why'],
              rows: [
                [
                  'Deadline calculator',
                  'Nothing. It runs in your browser. The times you enter stay in the page address so you can copy the link; we never receive them.',
                  'To show your deadlines.',
                ],
                [
                  'Analytics (Umami)',
                  'Page views and anonymous events, such as “calculator used” or “plan chosen”, the referring site, browser and device type, and country. Your IP address is used briefly to count unique visitors and estimate the country; it is not stored in the analytics records. No cookies.',
                  'To see which pages help people and which plans they are interested in.',
                ],
                [
                  'Incident Kit form',
                  'Email (required). Optional: company, product type, which laws apply.',
                  'To send you the kit after you confirm your email.',
                ],
                [
                  'Early-access form',
                  'Email (required). Optional answers: what you need first, what you ship, company size, your on-call tool today, whether you sell in the EU, which alert channels you need, the plan you chose, a free-text note.',
                  'To invite you when the product is ready, and to learn what to build first.',
                ],
                [
                  'CRA check (the chat in the page corner)',
                  'Email (required), the product description and answers you type, the answer the AI gives, the problem you name at the end, the page you used it on and the time.',
                  'To answer whether the CRA applies to your product, to follow up by email once you confirm your address, and to decide what to build next.',
                ],
                [
                  'AI guide (the box at the top of the home page)',
                  'The problem you describe, the answer the AI gives, the page you used it on and the time. Only if you ask for the full analysis: your email and the analysis we send.',
                  'To answer whether Within24 fits your problem, to email you the full analysis you ask for, and to decide what to build next.',
                ],
                [
                  '“Ask our AI” chat (the button in the page corner)',
                  'The questions you type, the answers the AI gives, the page you used it on, the chat language and the time. No email or name.',
                  'To answer your questions about Within24 and to decide what to build next.',
                ],
                [
                  'Help chat in the web app (app.within24.app)',
                  'Your account email and workspace, the messages you write, images you attach (re-saved without location, camera and other file details), the answers the AI gives, the page you wrote from, the app language and the time.',
                  'To answer your question, to let the team fix what you report and reply by email, and to decide what to build next.',
                ],
                [
                  'AI on incidents (web app)',
                  'When you use AI on incidents (alert summaries, review drafts, questions and answers on the incident board): the alert text, the incident timeline and your team’s notes are sent to an AI model (Anthropic) to write the text. To answer a question on the board, the model can also look up your team’s other incidents (their alerts, timelines, notes and reviews) and who is on call. For review drafts and the board, people’s names are replaced with labels first. Emails and phone numbers are never sent.',
                  'To write the summary, the review draft or the answer you asked for.',
                ],
                [
                  'Activity log in the web app (app.within24.app)',
                  'Which pages you open, what you change (such as “team created” or “Opsgenie import started”), whether each step worked, how long it took and a short error message, with your account, workspace and the time. Also errors your browser hits in the app, and whether alerts sent to you were delivered. Never what you type, your API keys or the texts of messages.',
                  'To find and fix problems quickly, to help you when something fails, and to see where people get stuck.',
                ],
                [
                  'Where you signed up from, and your workspace’s first steps (web app)',
                  'When you press “Start free”: the site page and button you used, the site that sent you to us, and the ad campaign parameters in the address (utm, Google Ads click id), kept with your new workspace. For each workspace: the first time it did each step (such as “signed up”, “first alert”, “first acknowledge”), which app pages it has opened and on which days. Never what you type.',
                  'To learn which pages and ads bring people who really use Within24, and where new teams get stuck.',
                ],
                [
                  'How your workspace uses Within24, and our team’s notes on it (web app)',
                  'Each day, counts for your workspace: pages opened, changes made, alerts, incidents, calls and acknowledgements, time to acknowledge, errors. To help our team, an AI model (Anthropic) reads these counts together with your set-up answers, where you signed up from, your help chat conversations and, if you used the same email on our site, your CRA check, AI guide and early-access answers, and writes a short note for our team: what you came for, where you got stuck and what we could do for you. We do not keep the note in our database. Once a week the notes on the few workspaces that need help most go to our team’s private Telegram chat, by workspace number, without your email or name. Notes are never shown outside our team and never decide anything about you on their own.',
                  'To see which teams need help, to write to you when you are stuck, and to decide what to build next.',
                ],
                [
                  'Both forms',
                  'The time you signed up, which form you used and the page you came from, the version of the consent text, and whether you asked for occasional news.',
                  'To prove your consent and respect your choices.',
                ],
                [
                  'Google Ads (only if you allow ad cookies)',
                  'Only after you press “Allow” in the banner: the Google tag sets advertising cookies and tells Google the pages you see, the ad click that brought you here (if any), and that you pressed “Start free” or sent one of our forms or the CRA check, together with your IP address and browser details. We never send Google your email, your name or what you type. If you do not allow it, nothing from Google loads.',
                  'To learn which ads bring people who sign up or ask for early access, and stop paying for ads that do not.',
                ],
                [
                  'Bot check (Cloudflare Turnstile)',
                  'Your IP address, TLS fingerprint and browser user agent, processed by Cloudflare.',
                  'To keep spam out of the forms.',
                ],
                [
                  'Hosting (Cloudflare Pages)',
                  'Technical data of each request, such as IP address and browser, processed by Cloudflare.',
                  'To deliver the site and protect it from attacks.',
                ],
              ],
            },
          },
          {
            p: 'We do not sell your data. We use it for advertising only as the Google Ads row describes, and only with your consent.',
          },
          {
            p: 'To react quickly, our team gets alerts about errors and short AI-written summaries of conversations with our AI chats (the help chat, “Ask our AI”, the AI guide and the CRA check) in a private Telegram chat. They contain no names, email addresses, phone numbers or company names.',
          },
        ],
      },
      {
        heading: 'Legal bases',
        blocks: [
          {
            ul: [
              'Forms and emails: your consent (GDPR Article 6(1)(a)), given when you send the form and confirm your email. You can withdraw it at any time with the unsubscribe link in every email or by writing to us.',
              'CRA check: we process what you type to give you the answer you ask for (GDPR Article 6(1)(b)). Emails after the check rely on your consent, given when you confirm your address.',
              'AI guide: we process what you type, and your email when you ask for the full analysis, to give you the answer you ask for (GDPR Article 6(1)(b)). Early-access emails rely on your consent, given when you confirm your address.',
              'Help chat in the web app: we process your messages and images to answer you and support you in the service you use (GDPR Article 6(1)(b)).',
              'Activity log in the web app: our legitimate interest (GDPR Article 6(1)(f)) in running a reliable service and fixing errors quickly. You can object at any time by writing to us.',
              'Where you signed up from and your workspace’s first steps: our legitimate interest (GDPR Article 6(1)(f)) in learning which pages and ads help people and where new teams get stuck. You can object at any time by writing to us.',
              'How your workspace uses Within24 and our team’s notes on it: our legitimate interest (GDPR Article 6(1)(f)) in helping customers succeed and building what they need. You can object at any time by writing to us.',
              '“Ask our AI” chat: we process what you type to give you the answer you ask for (GDPR Article 6(1)(b)).',
              'Analytics, bot check and hosting: our legitimate interest (GDPR Article 6(1)(f)) in running a secure site and learning which pages are useful. We chose cookieless analytics to keep this light on your privacy.',
              'Google Ads: your consent (GDPR Article 6(1)(a)), given with “Allow” in the banner. You can withdraw it at any time with “Cookie settings” at the bottom of every page.',
            ],
          },
        ],
      },
      {
        heading: 'Service providers',
        blocks: [
          {
            p: 'These providers process data for us. Google receives data only if you allow ad cookies, and uses it as a separate controller under the [Google Ads data protection terms](https://business.safety.google/adscontrollerterms/). No one else receives it.',
          },
          {
            table: {
              head: ['Provider', 'What it does', 'Where', 'Their terms'],
              rows: [
                [
                  'Brevo SAS',
                  'Stores form sign-ups and sends confirmation, kit and analysis emails',
                  'Company in France; may transfer data to the USA and India',
                  '[Brevo privacy policy](https://www.brevo.com/legal/privacypolicy/)',
                ],
                [
                  'Cloudflare, Inc.',
                  'Hosts the site (Pages) and runs the bot check (Turnstile)',
                  'Global network; company in the USA',
                  '[Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/), [Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/)',
                ],
                [
                  'Anthropic, PBC',
                  'Writes the answers of the CRA check, the AI guide, the “Ask our AI” chat and the help chat in the web app from what you type and the images you attach, and short notes for our team on how a workspace uses Within24, and the alert summaries, review drafts and board answers of AI on incidents (AI model)',
                  'Company in the USA',
                  '[Anthropic privacy policy](https://www.anthropic.com/legal/privacy)',
                ],
                [
                  'Hetzner Online GmbH',
                  'Hosts our API server and the database of the CRA check, the AI guide, the “Ask our AI” chat and the help chat',
                  'Company in Germany; our server is in the EU (Germany or Finland)',
                  '[Hetzner privacy policy](https://www.hetzner.com/legal/privacy-policy/)',
                ],
                [
                  'Umami Software, Inc.',
                  'Cookieless analytics',
                  'EU and USA',
                  '[Umami privacy policy](https://umami.is/privacy)',
                ],
                [
                  'Google Ireland Limited',
                  'Measures which ads bring sign-ups (Google Ads), only if you allow ad cookies',
                  'Company in Ireland; Google may process data in the USA',
                  '[Google privacy policy](https://policies.google.com/privacy), [How Google uses data from sites](https://policies.google.com/technologies/partner-sites)',
                ],
              ],
            },
          },
        ],
      },
      {
        heading: 'Transfers outside the EU',
        blocks: [
          {
            p: 'Some providers process data in the USA or elsewhere outside the EU. Cloudflare relies on the EU–US Data Privacy Framework and, as a fallback, the European Commission’s standard contractual clauses. For Brevo, Anthropic and Umami, the safeguards are set out in their privacy policies and data processing terms. For Google, the safeguards are set out in its privacy policy and the Google Ads data protection terms.',
          },
        ],
      },
      {
        heading: 'How long we keep data',
        blocks: [
          {
            ul: [
              'Confirmed sign-ups: until you unsubscribe or ask us to delete them. When the early-access list closes, we delete answers we no longer need.',
              'CRA check: what you type, the answers and your email are deleted 24 months after you last used the check, or earlier when you ask us.',
              'AI guide: what you type and the answers are deleted 24 months after you asked, or earlier when you ask us.',
              'Help chat: your messages, the answers and the images you attach are deleted 24 months after the last message in the conversation, or earlier when you ask us. Images you never send are deleted after a day.',
              'Activity log: deleted after 7 days, and at once when you delete your account.',
              'Where you signed up from and your workspace’s first steps: kept while the workspace exists, deleted with it.',
              'Daily usage counts of your workspace: kept while the workspace exists, deleted with it. The AI notes are not kept in our database; those sent to our team’s Telegram chat stay there.',
              '“Ask our AI” chat: your questions and the answers are deleted 24 months after you asked, or earlier when you ask us.',
              'Analytics: kept as aggregate statistics.',
              'Google Ads: the cookies on this site expire after 90 days at most; Google keeps ad data for the periods in its own terms. Your answer in the cookie banner stays in your browser for 6 months, then we ask again.',
              'Hosting and bot check data: kept by Cloudflare for the periods in its own terms.',
            ],
          },
        ],
      },
      {
        heading: 'Your rights',
        blocks: [
          {
            p: 'You can ask us to show, correct, delete or export the data we hold about you. You can also object to processing based on our legitimate interest, or withdraw your consent at any time. Withdrawing consent does not affect processing that happened before.',
          },
          {
            p: 'Write to [hello@within24.app](mailto:hello@within24.app); we answer within one month. You can also complain to a data protection authority, in particular in the EU country where you live or work, or where you think the problem happened (GDPR Article 77).',
          },
        ],
      },
      {
        heading: 'Cookies',
        id: 'cookies',
        blocks: [
          {
            p: 'Within24 sets no cookies of its own. Only if you press “Allow” in the banner does the Google tag load and set advertising cookies such as _gcl_au, which expire after 90 days at most; Google may also set cookies on its own domains, listed in [Google’s cookie information](https://business.safety.google/adscookies/). If you do not allow them, nothing from Google loads. You can change your answer at any time with “Cookie settings” at the bottom of every page. Your browser’s local storage keeps your language, your answer in the banner and the hints you closed; this never reaches us. The analytics tool works without cookies. When a form loads, Cloudflare’s bot check may set strictly necessary security cookies, as described in [Cloudflare’s cookie list](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/).',
          },
        ],
      },
      {
        heading: 'Changes to this policy',
        blocks: [
          {
            p: 'When we change how we handle data, we update this page and its date. If a change affects what you agreed to, we email you before it applies.',
          },
        ],
      },
    ] as PrivacySection[],
  },
  legal: {
    title: 'Legal notice',
    description: 'Who operates this website and how to contact them.',
    operator: 'Operator',
    companyGeneral: 'A private company registered in the European Union',
    countryGeneral: 'European Union',
    country: 'Country',
    email: 'Email',
    emailPending: 'follows once the domain is set up',
    // Shown on translations only.
    translationNote:
      'This is a translation. If it differs from the English version, the English version applies.',
  },
  calculator: {
    // How a deadline is named: regime and stage (stage words in calculator.stages).
    deadlineName: '{regime} {stage}',
    formHeading: 'Your incident',
    resultHeading: 'Reporting deadlines',
    events: {
      legend: 'What happened? Tick every event that applies',
      hint: 'Check these boxes yourself before you rely on the result.',
      labels: {
        'cra.actively_exploited_vulnerability':
          'CRA: actively exploited vulnerability in your product',
        'cra.severe_incident': 'CRA: severe incident affecting the security of your product',
        'nis2.significant_incident': 'NIS2: significant incident',
        'gdpr.personal_data_breach': 'GDPR: personal data breach',
      },
    },
    // Checked 2026-10-27: CRA Art. 14(1), 14(3) (the manufacturer reports), NIS2 Art. 23(1),
    // GDPR Art. 33(1) (the controller notifies).
    helper: {
      summary: 'Not sure which boxes apply? Answer three questions',
      cra: {
        legend:
          'Are you the manufacturer of a product with digital elements sold in the EU, and is it affected?',
        no: 'No',
        vulnerability: 'Yes: a vulnerability in it is being actively exploited',
        incident: 'Yes: a severe incident affects its security',
        both: 'Yes: both',
      },
      nis2: {
        legend:
          'Is your organisation an essential or important entity under NIS2, and is this a significant incident?',
        yes: 'Yes',
        no: 'No',
      },
      gdpr: {
        legend: 'Does the incident involve a breach of personal data that you are responsible for?',
        yes: 'Yes',
        no: 'No',
      },
      apply: 'Tick the matching boxes',
      applied: 'Boxes ticked from your answers. Check them before you rely on the result.',
      appliedNone: 'Your answers match none of the boxes. Check them yourself.',
    },
    aware: {
      label: 'Became aware at',
      readAs: 'Read as {utc}.',
      gap: 'This local time does not exist (the clocks went forward). The earlier reading is used: {utc}.',
      ambiguous:
        'This local time occurs twice (the clocks went back). The earlier one is used: {utc}.',
      required: 'Enter when you became aware of the event.',
      useNow: 'Set to the current time',
    },
    invalidDate: 'Enter a complete date and time.',
    country: {
      label: 'Reporting country',
      hint: 'Deadlines counted in months use the clock of this country ({zone}).',
    },
    // Shown in the reporting-country list; codes from src/lib/calculator/countries.ts.
    countryNames: {
      AT: 'Austria',
      BE: 'Belgium',
      BG: 'Bulgaria',
      HR: 'Croatia',
      CY: 'Cyprus',
      CZ: 'Czechia',
      DK: 'Denmark',
      EE: 'Estonia',
      FI: 'Finland',
      FR: 'France',
      DE: 'Germany',
      GR: 'Greece',
      HU: 'Hungary',
      IE: 'Ireland',
      IT: 'Italy',
      LV: 'Latvia',
      LT: 'Lithuania',
      LU: 'Luxembourg',
      MT: 'Malta',
      NL: 'Netherlands',
      PL: 'Poland',
      PT: 'Portugal',
      RO: 'Romania',
      SK: 'Slovakia',
      SI: 'Slovenia',
      ES: 'Spain',
      SE: 'Sweden',
    } as Record<string, string>,
    displayZone: {
      label: 'Show times in',
      hint: 'Changes only how times are shown, not the deadlines.',
    },
    anchors: {
      fix_available_at: {
        label: 'First fix or mitigation available at (optional)',
        hint: 'For the CRA final report. Leave empty if there is none yet.',
      },
      notification_submitted_at: {
        label: 'Notification submitted at (optional)',
        hint: 'For the final report. Leave empty if you have not submitted it yet.',
      },
    },
    fixBeforeAware:
      'The fix is earlier than the time you became aware. Check both times: this case is not covered by the rules yet.',
    result: {
      exampleCaption: 'Example: aware at {time}.',
      liveCaption: 'Aware at {time}.',
      summary: '{country} (authority time) · times shown in {zone}',
      change: 'Change',
      unverified:
        'Rules not yet verified against the official text. Check each deadline against its source before you rely on it.',
      noEvents: 'Tick at least one event to see deadlines.',
      noAware: 'Enter when you became aware to see deadlines.',
      columns: {
        deadline: 'Deadline',
        due: 'Due',
        left: 'Time left',
        calendar: 'Calendar',
      },
      dueAuthority: 'Authority time ({country}): {time}',
      dueUtc: 'UTC: {time}',
      source: 'Source',
      overdueBy: 'Overdue by {time}',
      dueIn: 'Due in {time}',
      pending: '—',
      waiting: {
        aware_at: 'Waiting for the time you became aware.',
        fix_available_at:
          'Waiting for a fix or mitigation. Enter when the first one was available to calculate this deadline.',
        notification_submitted_at:
          'Waiting for the notification. Enter when you submitted it to calculate this deadline.',
      },
      downloadOne: 'Download .ics',
      downloadOneLabel: 'Download the {deadline} deadline as a calendar file (.ics)',
      downloadAll: 'Download all deadlines (.ics)',
      copyLink: 'Copy link to this calculation',
      copied: 'Link copied.',
      copyFallback: 'Copy this link',
      nowOverdue: '{deadline} is now overdue.',
      noscript: 'The calculator needs JavaScript. The table shows an example.',
      linkInvalid: 'Some values in the link could not be read and were skipped.',
      linkOtherRules:
        'This link was made with rules {old}. It is calculated with the current rules {current}.',
      errors: {
        unsupported_event:
          'One of the selected events has no rules under that law. Untick it to see deadlines.',
        unknown_reporting_timezone:
          'The time zone of the reporting country is not known to this browser.',
        notification_submitted_before_aware_at:
          'The notification is earlier than the time you became aware. Check both times.',
      },
    },
    timeline: {
      aware: 'Aware',
      now: 'Now',
      later: 'later',
      tick: '+{hours} h',
      lanes: {
        'cra.actively_exploited_vulnerability': 'CRA · vulnerability',
        'cra.severe_incident': 'CRA · severe incident',
        'nis2.significant_incident': 'NIS2',
        'gdpr.personal_data_breach': 'GDPR',
      },
      stages: {
        early_warning: 'Early warning',
        notification: 'Notification',
        final_report: 'Final report',
      },
      waiting: {
        aware_at: 'waiting',
        fix_available_at: 'waiting: fix',
        notification_submitted_at: 'waiting: notification',
      },
    },
    stages: {
      early_warning: 'early warning',
      notification: 'notification',
      final_report: 'final report',
    },
    eventTypes: {
      actively_exploited_vulnerability: 'Actively exploited vulnerability',
      severe_incident: 'Severe incident',
      significant_incident: 'Significant incident',
      personal_data_breach: 'Personal data breach',
    },
    ics: {
      summary: 'Deadline: {deadline}',
      due: 'Due {reporting} (authority time), {utc}.',
      source: 'Source: {url}',
      rules: 'Rules {version}.',
      disclaimer: 'Rules not yet verified against the official text.',
    },
  },
};

export type UiStrings = typeof en;
