// German UI strings: a full translation of en.ts. Typed as UiStrings, so a key missing here
// fails the build. Legal facts are the same as in English (articles, dates, numbers); only the
// wording is translated. Links in hrefs stay English paths: non-English pages get them rewritten
// to /de/… at build time (src/middleware.ts).
import type { PrivacySection, UiStrings } from './en';

export const de: UiStrings = {
  skipToContent: 'Zum Inhalt springen',
  language: {
    short: 'DE',
    name: 'Deutsch',
    switcherLabel: 'Sprache',
    hint: {
      text: 'Diese Seite gibt es auch auf Deutsch.',
      link: 'Auf Deutsch lesen',
      close: 'Schließen',
    },
  },
  nav: {
    label: 'Hauptnavigation',
    home: 'Startseite',
    oncall: 'On-Call',
    reporting: 'EU-Meldungen',
    opsgenie: 'Opsgenie-Alternative',
    calculator: 'Fristenrechner',
    guides: 'Leitfäden',
    kit: 'Incident Kit',
    pricing: 'Preise',
    logIn: 'Anmelden',
    startFree: 'Kostenlos starten',
    product: 'Produkt',
    resources: 'Ressourcen',
    menu: 'Menü',
    signIn: 'Anmelden',
    signUp: 'Registrieren',
    faq: 'FAQ',
    notes: {
      oncall: 'Dienstpläne, Eskalation, Anrufe',
      reporting: 'Fristen nach CRA, NIS2 und DSGVO',
      opsgenie: 'Import vor dem 5. April 2027',
      guides: 'Anleitungen zu CRA, NIS2 und On-Call',
      calculator: 'Alle EU-Meldefristen, kostenlos',
      kit: 'Meldevorlagen und Checklisten',
      faq: 'Kurze Antworten',
    },
  },
  consent: {
    title: 'Werbe-Cookies',
    text: 'Nur um zu sehen, welche Anzeigen Menschen zu Within24 bringen.',
    note: 'Ohne Ihre Erlaubnis lädt nichts von Google.',
    allow: 'Erlauben',
    deny: 'Ablehnen',
    privacy: 'Details',
  },
  footer: {
    cookieSettings: 'Cookie-Einstellungen',
    rulesVersion: 'Regeln {version}',
    rulesUnverified: 'noch nicht anhand der offiziellen Texte geprüft',
    rulesVerified: 'geprüft am {date}',
    links: 'Rechtliches',
    privacy: 'Datenschutz',
    legal: 'Impressum',
    craHeading: 'Der CRA',
    craLinks: {
      asks: 'Was der CRA verlangt',
      dates: 'Wichtige Termine',
      reports: 'Drei Meldungen',
      scope: 'Gilt er für Sie?',
    },
    oncallHeading: 'On-Call',
    oncallLinks: {
      overview: 'So funktioniert On-Call',
      rotas: 'Dienstpläne',
      support: 'Vom Support zum Entwickler',
      opsgenie: 'Opsgenie-Alternative',
    },
    toolsHeading: 'Werkzeuge',
    faq: 'FAQ',
  },
  breadcrumbs: { label: 'Brotkrumen-Navigation', home: 'Startseite', guides: 'Leitfäden' },
  guides: {
    title: 'Leitfäden zu EU-Meldepflichten und On-Call',
    description:
      'Verständliche Leitfäden zu den Meldefristen nach CRA, NIS2 und DSGVO und zum Bereitschaftsdienst in Ihrem Team. Jeder zitiert die offiziellen Texte.',
    intro:
      'Was das Gesetz verlangt, wenn etwas schiefgeht, und wie Ihr Team um 3 Uhr nachts antwortbereit bleibt. Jede rechtliche Aussage verlinkt den Artikel, aus dem sie stammt.',
    topics: { law: 'Meldepflichten nach EU-Recht', 'on-call': 'On-Call organisieren' },
    faqLink: 'Kurze Antworten: häufige Fragen',
  },
  guide: {
    lastVerified: 'Zuletzt geprüft',
    notVerified: 'Noch nicht anhand der offiziellen Texte geprüft',
    sources: 'Quellen',
    related: 'Weitere Leitfäden',
    calculatorCta: 'Ihre Meldefristen berechnen',
    published: 'Veröffentlicht',
    updated: 'Aktualisiert',
    readInThisLanguage: 'Diesen Leitfaden auf Deutsch lesen',
    readTime: '{n} Min. Lesezeit',
    onPage: 'Auf dieser Seite',
    inShort: 'Kurz gesagt',
    keepReading: 'Weiterlesen',
    startFree: 'Kostenlos starten',
    product: {
      'on-call': {
        heading: 'So setzen Sie das mit Within24 um',
        text: 'Dienstpläne in einem Kalender, der Lücken zeigt, Eskalation, die Sie vor der entscheidenden Nacht testen können, und Anrufe in der Sprache jeder Person. Ein Preis für das Team, der erste Monat ist kostenlos.',
        secondary: 'So funktioniert die Bereitschaft',
        side: 'Bereitschaft für das ganze Team zu einem Preis. Erster Monat kostenlos, ohne Karte.',
      },
      law: {
        heading: 'Die Fristen laufen ab dem Moment, in dem Sie es wissen',
        text: 'Markieren Sie einen Vorfall in Within24 als meldepflichtig, und die Fristen nach CRA, NIS2 und DSGVO starten ab dem Zeitpunkt der Kenntnis, mit einem Entwurf jeder Meldung zum Prüfen und Einreichen.',
        secondary: 'Fristen berechnen',
        side: 'Meldefristen direkt in der Bereitschaft. Erster Monat kostenlos, ohne Karte.',
      },
    },
  },
  deadlinesPage: {
    title: 'Rechner für EU-Meldefristen bei Vorfällen',
    description:
      'Berechnen Sie die Meldefristen nach CRA, NIS2 und DSGVO in Ihrer Zeitzone. Kostenlos, ohne Anmeldung.',
    appName: '{site} Fristenrechner',
    lead: 'Geben Sie ein, wann Sie von einer aktiv ausgenutzten Schwachstelle oder einem Vorfall Kenntnis erlangt haben. Sie erhalten jede Meldefrist nach Cyber Resilience Act (CRA), NIS2 und DSGVO in Ihrer Zeitzone und in der der Behörde.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    body: 'Diese Seite gibt es nicht, oder sie ist umgezogen.',
  },
  bridge: {
    heading: 'Fristen berechnet. Wer wacht um 3 Uhr nachts auf?',
    intro: 'Within24 lässt diese Uhren für Ihr Team laufen.',
    steps: [
      'Sie erfassen den Vorfall einmal. Jede gesetzliche Frist, die gilt, beginnt zu laufen.',
      'Vor jeder Frist wird die Person in Bereitschaft alarmiert, bis jemand bestätigt.',
      'Die KI entwirft jede Meldung aus dem Vorfall; Sie prüfen sie und reichen sie ein.',
    ],
    link: 'Pläne ansehen',
  },
  form: {
    email: 'E-Mail',
    required: '(Pflichtfeld)',
    optional: '(optional)',
    company: 'Unternehmen',
    productType: 'Produktart',
    productTypeNone: 'Bitte wählen…',
    productTypes: {
      mobile: 'Mobile App',
      desktop: 'Desktop-Software',
      self_hosted: 'Selbst gehostete oder On-Prem-Software',
      iot: 'Vernetztes Gerät oder IoT',
      sdk: 'SDK oder Bibliothek',
      saas: 'Nur SaaS',
      other: 'Sonstiges',
    },
    productTypeQuestion: 'Was liefern Sie aus?',
    interest: 'Was brauchen Sie zuerst?',
    interests: { oncall: 'On-Call', cra: 'CRA-Meldungen', both: 'Beides' },
    companySize: 'Unternehmensgröße',
    companySizes: {
      '1-9': '1–9',
      '10-49': '10–49',
      '50-249': '50–249',
      '250+': '250+',
    },
    oncallTool: 'On-Call heute',
    oncallTools: {
      pagerduty: 'PagerDuty',
      opsgenie: 'Opsgenie',
      grafana_oncall: 'Grafana OnCall',
      other_tool: 'Ein anderes Werkzeug',
      phone_chat: 'Telefon oder Chat',
      nobody: 'Niemand hat Bereitschaft',
    },
    sellsEu: 'Verkaufen Sie in der EU?',
    sellsEuOptions: { yes: 'Ja', no: 'Nein', unsure: 'Weiß nicht' },
    channels: 'Welche Kanäle brauchen Sie?',
    channelsHint: '(optional, beliebig viele)',
    channelLabels: {
      phone_call: 'Anruf',
      sms: 'SMS',
      telegram: 'Telegram',
      email: 'E-Mail',
      app_push: 'App-Push',
    },
    note: 'Noch etwas?',
    noteHint: 'Zum Beispiel, was Sie an Ihrem On-Call heute am meisten stört. Bis zu 300 Zeichen.',
    laws: 'Geltende Gesetze',
    lawLabels: { CRA: 'CRA', NIS2: 'NIS2', GDPR: 'DSGVO', unsure: 'Weiß nicht' },
    honeypot: 'Dieses Feld leer lassen',
    sending: 'Wird gesendet…',
    errors: {
      summary: 'Bitte prüfen Sie die markierten Felder.',
      required: 'Geben Sie Ihre E-Mail-Adresse ein.',
      invalid: 'Geben Sie eine gültige E-Mail-Adresse ein, etwa name@firma.de.',
      too_long: 'Das ist zu lang.',
      verification:
        'Wir konnten nicht bestätigen, dass diese Anfrage von einem Menschen kommt. Bitte versuchen Sie es noch einmal.',
      unavailable:
        'Die Anmeldung ist gerade nicht möglich. Bitte versuchen Sie es später noch einmal.',
      network:
        'Das Formular konnte nicht gesendet werden. Prüfen Sie Ihre Verbindung und versuchen Sie es noch einmal.',
    },
    privacyNote: 'Wir nutzen Ihre Angaben nur für den Zweck dieses Formulars. Siehe {link}.',
    privacyLink: 'Datenschutzerklärung',
  },
  kit: {
    title: 'Incident Kit für CRA-Meldungen',
    description:
      'Vorlagen für die drei CRA-Meldungen, eine Checkliste für die ENISA-Meldeplattform und ein Ablaufplan für die erste Stunde. Kostenlos per E-Mail.',
    intro:
      'Vorlagen und Checklisten für die ersten Stunden eines meldepflichtigen Vorfalls. Kostenlos, per E-Mail.',
    insideHeading: 'Was drin ist',
    items: [
      {
        name: 'Meldungsvorlagen',
        text: 'Frühwarnung, Meldung und Abschlussbericht.',
      },
      {
        name: 'Checkliste zur Vorbereitung',
        text: 'Für die ENISA Single Reporting Platform (SRP): was Sie vor der Meldung bereithalten sollten.',
      },
      {
        name: 'Ablaufplan für die ersten 60 Minuten',
        text: 'Wer in der ersten Stunde nach Kenntniserlangung was tut.',
      },
    ],
    formHeading: 'Kit anfordern',
    news: 'Schicken Sie mir auch Produktneuigkeiten (etwa einmal im Monat). Abmeldung jederzeit möglich.',
    submit: 'Kit zusenden',
    nextHeading: 'Wie es weitergeht',
    next: [
      'Bestätigen Sie Ihre E-Mail-Adresse über den Link, den wir Ihnen senden.',
      'Das Kit kommt per E-Mail.',
      'Wir geben Ihre Adresse nicht weiter.',
    ],
    success:
      'Fast geschafft. Sehen Sie in Ihr Postfach und bestätigen Sie Ihre E-Mail-Adresse, um das Kit zu erhalten.',
    checkEmail: {
      title: 'Sehen Sie in Ihr Postfach',
      description: 'Bestätigen Sie Ihre E-Mail-Adresse, um das Incident Kit zu erhalten.',
      body: 'Wir haben Ihnen einen Bestätigungslink geschickt. Öffnen Sie ihn, um das Incident Kit per E-Mail zu erhalten.',
      hint: 'Nach ein paar Minuten noch nichts da? Sehen Sie im Spam-Ordner nach.',
      back: 'Zurück zum Fristenrechner',
    },
    confirmed: {
      title: 'E-Mail bestätigt',
      description: 'Ihre E-Mail-Adresse ist bestätigt. Das Incident Kit ist unterwegs.',
      body: 'Vielen Dank. Das Incident Kit ist auf dem Weg in Ihr Postfach.',
      back: 'Zurück zum Fristenrechner',
    },
  },
  pricing: {
    title: 'Preise',
    // <title> and the link preview; the breadcrumb and menus keep the short title.
    metaTitle: 'Preise: Bereitschaft für das ganze Team zu einem Preis',
    // The page heading on /pricing/.
    heading: 'Bereitschaft für das ganze Team zu einem Preis',
    description:
      'Kostenlos für bis zu 3 Personen. 49 € im Monat für bis zu 5, 149 € für bis zu 20. Anrufe, Eskalation und EU-Meldefristen inklusive.',
    intro:
      'Jeder neue Arbeitsbereich hat im ersten Monat alles aus Team. Danach bleibt er im Free-Tarif, bis Sie einen Tarif wählen. Nichts wird gelöscht.',
    perMonth: '/ Monat',
    noPayment:
      'Free-Tarif ohne Enddatum: bis zu 3 Personen und 10 Anrufe im Monat. Keine Kreditkarte nötig.',
    choose: 'Kostenlos starten mit {plan}',
    useCalculator: 'Rechner nutzen',
    perTeam:
      'Preise gelten pro Team, nicht pro Person: Starter deckt bis zu {people} Personen in Bereitschaft für insgesamt {price} € im Monat ab.',
    callsFairUse:
      'Anrufe sind im Rahmen fairer Nutzung enthalten. Werden es in einem Monat mehr, wird trotzdem weiter angerufen, und wir schreiben Ihnen, um mehr zu vereinbaren.',
    priceLock:
      'Teams, die im frühen Zugang starten, behalten diesen Preis 12 Monate nach Beginn der kostenpflichtigen Pläne.',
    consultant: 'Berater mit mehreren Kunden? Schreiben Sie uns im Hilfe-Chat der App.',
    pagerDuty:
      'Sie nutzen schon PagerDuty oder Opsgenie? Starter funktioniert damit: Senden Sie Ihre Alarme per Webhook.',
    oncallOnly:
      'Sie brauchen nur On-Call? Jeder Plan funktioniert ohne den CRA-Teil: Gesetzliche Fristen starten erst, wenn Sie einen Vorfall als meldepflichtig markieren.',
    soonLabel: 'Bald',
    recommended: 'Empfohlen',
    perTeamMonth: '/ Monat fürs Team',
    planSize: 'Bis zu {people} Personen in Bereitschaft · {calls} Anrufe im Monat',
    included: 'Enthalten',
    everythingIn: 'Alles aus {plan}, dazu',
    perks: ['Free-Tarif ohne Enddatum', 'Erster Monat mit allem aus Team', 'Keine Kreditkarte'],
    // The Free plan's card: the words after €0, its size line and its button.
    freePeriod: 'ohne Kreditkarte, ohne Enddatum',
    freeSize: 'Bis zu {people} Personen · {calls} Anrufe im Monat',
    chooseFree: 'Kostenlos starten',
    // Questions about the Free plan, first on /pricing/.
    faq: [
      {
        q: 'Was passiert nach dem Gratismonat?',
        a: 'Mit bis zu 3 Personen, 5 URL-Prüfungen und 5 Heartbeat-Prüfungen wechselt der Arbeitsbereich in den Free-Tarif und läuft weiter. Mit mehr wird er pausiert, bis Sie einen Tarif wählen oder entfernen, was über dem Limit liegt. Ihre Einrichtung bleibt in beiden Fällen erhalten.',
      },
      {
        q: 'Was passiert, wenn die 10 kostenlosen Anrufe aufgebraucht sind?',
        a: 'Alarme kommen weiter per Telegram, E-Mail und Browser-Push. Anrufe gibt es wieder ab dem Ersten des nächsten Monats oder sofort mit einem bezahlten Tarif.',
      },
      {
        q: 'Können wir für immer im Free-Tarif bleiben?',
        a: 'Ja. Free hat kein Enddatum. Bezahlen müssen Sie erst, wenn das Team über 3 Personen wächst oder mehr Anrufe braucht.',
      },
    ],
    freeTools: 'Kostenlose Werkzeuge',
    freeToolsText: 'Fristenrechner und Leitfäden. Ohne Anmeldung.',
    plans: {
      free: {
        name: 'Free',
        description: 'Für ein Team mit bis zu 3 Personen, so lange Sie möchten.',
        features: [
          'Bereitschaftspläne und Eskalation per Anruf, Telegram und E-Mail',
          'Alarm-Webhooks und Opsgenie-Import',
          '{checks} URL-Prüfungen und {heartbeats} Heartbeat-Prüfungen für Cronjobs',
          'Fristen für CRA, NIS2 und DSGVO',
          'Vorfall-Board mit Live-Aktualisierung',
        ],
        soon: [],
      },
      starter: {
        name: 'Starter',
        description: 'Für ein Produktteam mit bis zu 5 Personen.',
        features: [
          '1 Produkt',
          'Alarm-Webhooks',
          'Eskalation per Anruf, Telegram und E-Mail',
          'Import aus Opsgenie',
          'Fristen nach CRA, NIS2 und DSGVO',
          'KI-Entwürfe jeder Meldung',
          'KI auf dem Vorfall-Board: Fragen, Log-Analyse, Folgeaufgaben',
        ],
        soon: [],
      },
      team: {
        name: 'Team',
        description: 'Für Teams mit Support und mehreren Produkten.',
        features: [
          'Unbegrenzt viele Produkte',
          'KI-Triage jedes Alarms',
          'Knopf „Entwickler anrufen“ für den Support',
        ],
        soon: ['Audit-Export'],
      },
    },
    formHeading: 'Frühen Zugang sichern',
    formIntro:
      'Wir schreiben Ihnen, sobald Ihr Plan bereit ist. Ein paar schnelle Klicks, damit wir zuerst das Richtige bauen. Es wird nichts berechnet.',
    plan: 'Plan',
    planNone: 'Noch unklar',
    submit: 'Frühen Zugang sichern',
    success:
      'Bitte bestätigen Sie die E-Mail in Ihrem Postfach. Wir melden uns vor dem Start; Sie entscheiden dann, ob Sie kaufen.',
    thanks: {
      title: 'Bestätigen Sie Ihre E-Mail für den frühen Zugang',
      description:
        'Bestätigen Sie Ihre E-Mail-Adresse, um auf die Liste für den frühen Zugang zu kommen.',
      body: 'Bitte bestätigen Sie die E-Mail in Ihrem Postfach. Wir melden uns vor dem Start; Sie entscheiden dann, ob Sie kaufen.',
      back: 'Zurück zu den Preisen',
    },
    confirmed: {
      title: 'Sie stehen auf der Liste für den frühen Zugang',
      description: 'Ihre E-Mail-Adresse ist für den frühen Zugang zu Within24 bestätigt.',
      body: 'Vielen Dank. Wir melden uns vor dem Start.',
      back: 'Zurück zum Fristenrechner',
    },
  },
  home: {
    title: 'Within24: On-Call und EU-Meldepflichten, ein Preis pro Team',
    description:
      'Bereitschaft für das ganze Team zu einem Preis: 49 € im Monat für bis zu 5 Personen. Anrufe, Eskalation, Opsgenie-Import und CRA-, NIS2- und DSGVO-Fristen.',
    heading: 'Bereitschaft für das ganze Team.',
    headingMuted: 'Ein Preis.',
    intro:
      '49 € im Monat für bis zu 5 Personen, nicht pro Person. Anrufe, Eskalation und EU-Meldefristen inklusive.',
    primary: 'Kostenlos starten',
    secondary: 'Ihre Meldefristen berechnen',
    status: 'Erster Monat gratis, 10 Anrufe inklusive. Keine Kreditkarte nötig.',
    // Der KI-Guide im Hero (src/components/fit-check).
    guide: {
      label: 'Beschreiben Sie Ihr Problem. In Sekunden sehen Sie, ob wir es lösen.',
      hint: 'Mit Enter fragen. Umschalt+Enter beginnt eine neue Zeile.',
      examples: [
        'Wir verlassen Opsgenie vor April und brauchen nachts Anrufe',
        'Der Support kann keinen Entwickler wecken',
        'Wir verkaufen ein Gerät in der EU. Was müssen wir nach dem CRA melden?',
        'Ein Alarmsturm weckt drei Leute gleichzeitig',
      ],
      button: 'KI-Guide fragen',
      buttonBusy: 'KI antwortet',
      tryLabel: 'Beispiele:',
      chips: [
        {
          label: 'Weg von Opsgenie',
          text: 'Wir sind 8 Engineers und verlassen Opsgenie vor April. Wir brauchen Dienstpläne, Eskalation und Anrufe.',
        },
        {
          label: 'CRA-Meldungen',
          text: 'Wir verkaufen ein vernetztes Gerät in der EU und müssen Schwachstellen nach dem CRA melden.',
        },
        {
          label: 'Support soll Entwickler erreichen',
          text: 'Unser Support braucht einen Weg, nachts den Entwickler in Bereitschaft anzurufen.',
        },
      ],
      thinking: 'Wir prüfen Ihr Problem an jedem Modul',
      verdicts: {
        fits: 'Passt',
        partly: 'Passt teilweise',
        not_yet: 'Noch nicht',
        not_for_us: 'Machen wir nicht',
        off_topic: 'Nicht unser Thema',
      },
      offTopic:
        'Ich beantworte nur eine Frage: Kann Within24 Ihr Problem lösen? Beschreiben Sie, was Ihr Team braucht, zum Beispiel wie Sie nachts geweckt werden oder welche Meldungen Sie abgeben müssen.',
      statuses: {
        available: 'Verfügbar',
        building: 'In Arbeit',
        next: 'Als Nächstes',
        not_planned: 'Nicht geplant',
        unknown: 'Wir fragen das Team',
      },
      emailLabel: 'Vollständige Analyse per E-Mail',
      emailHint: 'Welcher Tarif passt, was Sie zuerst einrichten und was es noch nicht gibt.',
      emailPlaceholder: 'sie@firma.de',
      emailButton: 'Analyse per E-Mail senden',
      emailSending: 'Wird gesendet…',
      consent:
        'Wir senden die Analyse sofort. Beim ersten Mal bitten wir Sie in einer zweiten E-Mail, Ihren Platz im frühen Zugang zu bestätigen.',
      privacy: 'Datenschutzerklärung',
      sent: {
        heading: 'Sehen Sie in Ihr Postfach.',
        text: 'Die vollständige Analyse ist unterwegs.',
      },
      again: 'Etwas anderes fragen',
      left: 'Sie können bis zu {max} Fragen pro Tag stellen. Heute noch {left}.',
      lastOne: 'Sie können bis zu {max} Fragen pro Tag stellen. Das war die letzte für heute.',
      errors: {
        short: 'Beschreiben Sie Ihr Problem zuerst in ein paar Worten.',
        email: 'Geben Sie eine gültige E-Mail-Adresse ein.',
        network: 'Keine Verbindung. Prüfen Sie Ihr Internet und versuchen Sie es erneut.',
        robot:
          'Wir konnten nicht bestätigen, dass Sie kein Roboter sind. Laden Sie die Seite neu und versuchen Sie es erneut.',
        tooMany: 'Sie können bis zu 5 Fragen pro Tag stellen. Bitte kommen Sie morgen wieder.',
        expired: 'Diese Antwort ist abgelaufen. Bitte fragen Sie erneut.',
        already: 'Diese Analyse haben wir bereits gesendet. Sehen Sie in Ihr Postfach.',
        unavailable:
          'Der KI-Guide ist gerade nicht verfügbar. Bitte versuchen Sie es später erneut.',
      },
    },
    start: {
      label: 'Geschäftliche E-Mail',
      placeholder: 'Ihre geschäftliche E-Mail',
      button: 'Kostenlos starten',
      perks: ['Erster Monat kostenlos', 'Keine Karte', 'Gehostet in der EU'],
      opsgenie:
        'Sie verlassen Opsgenie vor dem 5. April 2027? Importieren Sie Personen, Dienstpläne und Eskalationsrichtlinien in der App.',
      opsgenieLink: 'So funktioniert der Import',
    },
    showcase: {
      label: 'Ansichten von Within24',
      slide: 'Ansicht {n} von {total}',
      prev: 'Vorherige Ansicht',
      next: 'Nächste Ansicht',
      show: 'Ansicht {n} zeigen',
      captions: {
        incidents: 'Ein Problem, ein Vorfall, ein klarer nächster Schritt',
        oncall: 'Wer Bereitschaft hat, mit Lücken, bevor die Nacht kommt',
        escalation: 'Sehen, was passiert, bevor es passiert',
        clocks: 'CRA-, NIS2- und DSGVO-Fristen starten mit dem Vorfall',
        import: 'In einem Schritt importiert, mit Rückgängig',
        board: 'Der ganze Vorfall auf einem Board, die KI liest das Log',
      },
    },
    screens: {
      escalation: {
        rows: [
          { when: 'sofort', who: 'Mia Novak', how: 'Telegram, E-Mail' },
          { when: 'nach 5 Min.', who: 'Mia Novak', how: 'Anruf' },
          { when: 'nach 15 Min.', who: 'Team Backend', how: 'Anruf, Telegram, E-Mail' },
          { when: 'nach 30 Min.', who: 'Letzter Anruf', how: 'Inhaber des Arbeitsbereichs' },
        ],
      },
      import: {
        counts: ['Personen', 'Teams', 'Dienstpläne', 'Eskalationsrichtlinien'],
      },
    },
    worksWith: {
      label: 'Nimmt Alarme aus Ihrem Stack an und erreicht Menschen dort, wo sie sind',
      names: ['Grafana', 'Prometheus', 'Zabbix', 'Sentry', 'Slack', 'Microsoft Teams', 'Telegram'],
    },
    compare: {
      heading: 'Zahlen Sie für das Team.',
      headingMuted: 'Nicht für jede Person im Dienstplan.',
      text: 'Kommt eine neue Engineerin in den Dienstplan, bleibt die Rechnung gleich. Anrufe sind inklusive.',
      euro: '{n} €',
      dollar: '{n} $',
      link: 'Preise ansehen',
      size: 'Personen in Bereitschaft',
      perPerson: 'Tool mit Preis pro Person',
      ours: 'Within24 {plan}',
      perMonth: '/ Monat',
      note: 'Eine Schätzung bei {price} pro Person und Monat, jährlich abgerechnet. Starter deckt bis zu {starter} Personen ab, Team bis zu {team}.',
    },
    features: {
      heading: 'Was um 3 Uhr nachts passiert',
      prev: 'Vorherige Karten',
      next: 'Nächste Karten',
      link: 'So funktioniert die Bereitschaft',
      fit: 'Passt zu Ihrem Problem',
      calls: {
        title: 'Anrufe, bis jemand antwortet',
        text: 'Zuerst Telegram und E-Mail, dann ein Anruf. Es endet, sobald jemand den Vorfall übernimmt.',
        rows: [
          { what: 'Telegram an Mia', state: 'gesendet' },
          { what: 'Rufe Mia an', state: 'klingelt' },
          { what: 'Mia: „Ich übernehme“', state: 'Eskalation endet' },
        ],
      },
      rota: {
        title: 'Dienstpläne, die ihre Lücken selbst finden',
        text: 'Schichten im Kalender verschieben, einen Krankheitstag vertreten, eine Woche tauschen. Schichten landen in Ihrem eigenen Kalender.',
        days: ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
        gap: 'Niemand in Bereitschaft von Fr 19:00 bis Sa 09:00',
      },
      escalation: {
        title: 'Eskalation, die Sie testen können',
        text: 'Wählen Sie eine Uhrzeit und sehen Sie genau, wer wie und wann geweckt würde, bevor es ernst wird.',
      },
      opsgenie: {
        title: 'Weg von Opsgenie',
        text: 'Personen, Dienstpläne und Eskalation in einem Schritt importieren. „Import rückgängig machen“ entfernt alles, falls Sie es sich anders überlegen.',
        preview: 'Within24',
      },
      clocks: {
        title: 'EU-Meldefristen',
        text: 'Markieren Sie einen Vorfall als meldepflichtig, und die CRA-, NIS2- und DSGVO-Fristen starten, mit einem Entwurf für jede Meldung.',
        due: 'Frühwarnung fällig in 14:47:12',
      },
      chat: {
        title: 'Antworten aus Slack oder Teams',
        text: 'Einen Vorfall übernehmen oder schließen, ohne die App zu öffnen. Heartbeats wecken Sie, wenn ein Cron-Job verstummt.',
        message: 'P1 · Checkout-API: 5xx über 5 % · Mia hat Bereitschaft',
      },
      board: {
        title: 'Ein Vorfall-Board, das sich selbst füllt',
        text: 'Alarm, wer benachrichtigt wurde, Ticket und Auswertung auf einer Fläche. Fügen Sie ein Log ein, und die KI schlägt Folgeaufgaben vor.',
      },
    },
    ask: {
      heading: 'Nicht sicher, ob es zu Ihrem Team passt?',
      text: 'Beschreiben Sie Ihr Problem in einem Satz. Unser KI-Guide sagt Ihnen in Sekunden, was Within24 abdeckt und was noch nicht.',
    },

    example: {
      caption:
        'Beispielvorfall: Sam hat 4 Minuten nach dem Alarm übernommen, und die drei CRA-Fristen laufen seit 9 Stunden.',
      badge: 'Beispiel',
      id: 'INC-0412',
      name: 'Aktiv ausgenutzte Schwachstelle',
      status: 'Fristen laufen',
      oncall: {
        label: 'Bereitschaft',
        events: [
          { time: '03:12', text: 'Alarm von Sentry: Exploit-Versuche an der Login-API' },
          { time: '03:13', text: 'Rufe Sam an, diese Woche in Bereitschaft' },
          { time: '03:16', text: 'Sam: „Ich übernehme“' },
        ],
      },
      clocksLabel: 'CRA-Fristen',
      axis: ['Sa 03:12', '+24 Std', '+48 Std', '+72 Std'],
      now: 'Jetzt',
      lanes: {
        earlyWarning: 'Frühwarnung',
        earlyWarningValue: 'noch 14:47:12',
        notification: 'Meldung',
        notificationValue: 'Fällig Di 03:12',
        finalReport: 'Abschlussbericht',
        finalReportValue: 'Wartet auf „Fix verfügbar seit“',
      },
      draft: 'Entwurf der Frühwarnung bereit: 9 Aussagen, 9 Quellen',
    },
    faq: {
      heading: 'Fragen',
      items: [
        {
          q: 'Reichen Sie die Meldungen für uns bei der ENISA ein?',
          a: 'Nein. Die ENISA Single Reporting Platform hat keine API, und die Entscheidung zu melden bleibt bei einem Menschen. Within24 weckt die richtige Person und bereitet den Text vor.',
        },
        {
          q: 'Welche Daten sieht die KI?',
          a: 'Nur was Sie ihr senden: Alarm-Inhalte und die Vorfall-Zeitleiste. Personenbezogene Daten werden maskiert, bevor sie das Modell erreichen, und die KI entscheidet nie allein.',
        },
        {
          q: 'Wir nutzen schon PagerDuty. Müssen wir wechseln?',
          a: 'Nein. Senden Sie Ihre Alarme per Webhook an Within24. PagerDuty weckt weiter Ihr Team; Within24 ergänzt die gesetzlichen Fristen und die Entwürfe der Meldungen.',
        },
        {
          q: 'Wir verlassen Opsgenie. Können wir Within24 ohne den CRA-Teil nutzen?',
          a: 'Ja. Die gesetzlichen Fristen starten erst, wenn Sie einen Vorfall als meldepflichtig markieren.',
        },
        {
          q: 'Kann ich heute starten?',
          a: 'Ja. Melden Sie sich mit Ihrer Arbeits-E-Mail an: Der erste Monat ist gratis, mit 10 Anrufen und ohne Kreditkarte. Danach bleibt der Arbeitsbereich im Free-Tarif für bis zu 3 Personen, oder Sie wählen einen Tarif; alles Eingerichtete bleibt erhalten.',
        },
      ],
    },
  },
  faqPage: {
    title: 'CRA-Meldungen und On-Call: häufige Fragen',
    description:
      'Kurze Antworten: für wen der CRA gilt, seine Fristen für 24 Stunden, 72 Stunden und den Abschlussbericht, das Verhältnis zu NIS2 und DSGVO und On-Call.',
    intro:
      'Kurze Antworten, jeweils mit dem Artikel, aus dem sie stammen, und einem Leitfaden, der tiefer geht.',
    verified:
      'Zuletzt geprüft: 27. Oktober 2026, anhand der Texte der Verordnung (EU) 2024/2847, der Richtlinie (EU) 2022/2555 und der Verordnung (EU) 2016/679.',
    more: 'Zum Leitfaden',
    productHeading: 'Über Within24',
    groups: [
      {
        id: 'scope',
        heading: 'Gilt der CRA für mich?',
        items: [
          {
            q: 'Gilt der Cyber Resilience Act für SaaS?',
            a: 'Meist nicht direkt: Erwägungsgrund 12 verweist SaaS, PaaS und IaaS auf NIS2. Ein Cloud-Backend fällt darunter, wenn es die Datenfernverarbeitung eines Produkts ist, das Sie ausliefern, etwa der Server, den Ihre App oder Ihr Gerät zum Funktionieren braucht (Art. 3 Nr. 1, Art. 3 Nr. 2).',
            link: '/guides/cra-saas-scope/',
          },
          {
            q: 'Gilt er für kostenlose oder Open-Source-Software?',
            a: 'Nur für Software, die im Rahmen einer Geschäftstätigkeit bereitgestellt wird (Erwägungsgrund 18). Ein Preis für das Produkt, für Support über die Kosten hinaus oder eine Monetarisierung darüber kann als Geschäftstätigkeit zählen (Erwägungsgrund 15). Verwalter quelloffener Software haben leichtere Pflichten und werden nach dem CRA nicht mit Geldbußen belegt (Art. 24, Art. 64 Abs. 10 Buchst. b).',
          },
          {
            q: 'Wir sitzen nicht in der EU. Gilt er trotzdem?',
            a: 'Ja, wenn Ihr Produkt auf dem EU-Markt bereitgestellt wird (Art. 2 Abs. 1). Sie melden trotzdem über die ENISA Single Reporting Platform, an das CSIRT nach der Reihenfolge in Art. 14 Abs. 7: das Land Ihres Bevollmächtigten, dann Ihres Einführers, dann Ihres Händlers, dann das Land mit den meisten Nutzern.',
          },
          {
            q: 'Gilt die Meldepflicht für Produkte, die vor Dezember 2027 verkauft wurden?',
            a: 'Ja. Die Meldepflicht nach Artikel 14 gilt für alle betroffenen Produkte, auch für solche, die vor dem 11. Dezember 2027 in Verkehr gebracht wurden (Art. 69 Abs. 3).',
          },
          {
            q: 'Wer muss melden: wir oder unser Kunde?',
            a: 'Der Hersteller: wer das Produkt entwickelt oder entwickeln lässt und unter eigenem Namen oder eigener Marke vermarktet (Art. 3 Nr. 13, Art. 14 Abs. 1).',
          },
        ],
      },
      {
        id: 'deadlines',
        heading: 'Fristen und Meldungen',
        items: [
          {
            q: 'Welche Meldefristen setzt der CRA?',
            a: 'Eine Frühwarnung innerhalb von 24 Stunden nach Kenntniserlangung, eine Meldung innerhalb von 72 Stunden, dann ein Abschlussbericht: 14 Tage nach Verfügbarkeit einer Korrektur bei einer Schwachstelle oder einen Monat nach der Meldung bei einem Vorfall (Art. 14 Abs. 2, Art. 14 Abs. 4).',
            link: '/guides/cra-reporting-deadlines/',
          },
          {
            q: 'Wann beginnt die 24-Stunden-Frist?',
            a: 'Wenn Sie Kenntnis von der aktiv ausgenutzten Schwachstelle oder dem schwerwiegenden Vorfall erlangen (Art. 14 Abs. 2 Buchst. a). Die Verordnung definiert den Moment nicht; nehmen Sie also den frühesten, den Sie vertreten können.',
            link: '/guides/cra-24-hour-clock/',
          },
          {
            q: 'Halten Wochenenden oder Feiertage die Frist an?',
            a: 'Nein. Die Fristen von 24 und 72 Stunden werden in Stunden gezählt, und Artikel 14 sieht keine Verlängerung für Nächte, Wochenenden oder Feiertage vor. Die Fristen von 14 Tagen und einem Monat behandeln wir genauso und verlängern sie nie.',
          },
          {
            q: 'Was, wenn unsere Korrektur länger als 14 Tage dauert?',
            a: 'Die 14 Tage für den Abschlussbericht zu einer Schwachstelle beginnen erst, wenn eine Korrektur- oder Abhilfemaßnahme verfügbar ist (Art. 14 Abs. 2 Buchst. c). Bis dahin gibt es kein Datum für den Abschlussbericht, Frühwarnung und Meldung gelten aber weiter.',
          },
          {
            q: 'Ein Forscher hat uns eine Schwachstelle gemeldet. Müssen wir sie melden?',
            a: 'Nicht als aktiv ausgenutzte Schwachstelle, wenn es keinen Hinweis gibt, dass ein böswilliger Akteur sie genutzt hat (Art. 3 Nr. 42, Erwägungsgrund 68). Sie können sie freiwillig melden (Art. 15).',
            link: '/guides/cra-what-to-report/',
          },
          {
            q: 'Kann die Behörde nach der Meldung mehr verlangen?',
            a: 'Ja. Das CSIRT, das Ihre Meldung erhält, kann einen Zwischenbericht mit Statusaktualisierungen anfordern (Art. 14 Abs. 6).',
          },
          {
            q: 'Müssen wir auch unsere Nutzer informieren?',
            a: 'Ja. Nach der Kenntniserlangung informieren Sie die betroffenen Nutzer und, wo angemessen, alle Nutzer, und sagen ihnen, was sie tun können, um die Auswirkungen zu mindern (Art. 14 Abs. 8).',
          },
          {
            q: 'Was passiert, wenn wir zu spät melden?',
            a: 'Verstöße gegen die Pflichten aus Artikel 14 können mit bis zu 15 Mio. EUR oder 2,5 % des weltweiten Jahresumsatzes geahndet werden, je nachdem, welcher Betrag höher ist (Art. 64 Abs. 2). Kleinst- und Kleinunternehmen werden für eine versäumte 24-Stunden-Frühwarnung nicht mit einer Geldbuße belegt (Art. 64 Abs. 10 Buchst. a).',
          },
        ],
      },
      {
        id: 'laws',
        heading: 'CRA, NIS2 und DSGVO zusammen',
        items: [
          {
            q: 'Wie unterscheiden sich CRA-Meldungen von NIS2 und DSGVO?',
            a: 'Jedes Gesetz hat seinen eigenen Auslöser, Empfänger und seine eigene Frist. Der CRA betrifft Ihr Produkt, NIS2 den Dienst Ihrer Organisation, die DSGVO personenbezogene Daten. Ein Vorfall kann unter alle drei fallen.',
            link: '/guides/cra-nis2-gdpr-reporting/',
          },
          {
            q: 'Gilt NIS2 für uns?',
            a: 'NIS2 erfasst Einrichtungen der Sektoren aus ihren Anhängen I und II, darunter Anbieter von Cloud-Computing-Diensten, die mindestens mittelgroß sind (NIS2 Art. 2 Abs. 1). Manche Arten sind unabhängig von der Größe erfasst (Art. 2 Abs. 2). Die Einzelheiten regelt das nationale Recht Ihres Landes.',
          },
          {
            q: 'Kann eine Meldung CRA, NIS2 und DSGVO abdecken?',
            a: 'Nein. Jede geht an einen anderen Empfänger: die CRA-Meldung über die Single Reporting Platform an das CSIRT und die ENISA (CRA Art. 14 Abs. 7), NIS2 an das nationale CSIRT oder die zuständige Behörde (NIS2 Art. 23 Abs. 1), die DSGVO an die Datenschutzaufsichtsbehörde (DSGVO Art. 33 Abs. 1). Schreiben Sie sie aus einer Vorfall-Zeitleiste, damit die Fakten übereinstimmen.',
          },
          {
            q: 'Welche DSGVO-Frist gilt bei einer Datenpanne?',
            a: 'Möglichst binnen 72 Stunden nach Kenntniserlangung, es sei denn, die Verletzung führt voraussichtlich nicht zu einem Risiko für Personen. Eine spätere Meldung muss die Verzögerung begründen (DSGVO Art. 33 Abs. 1).',
          },
        ],
      },
      {
        id: 'on-call',
        heading: 'On-Call organisieren',
        items: [
          {
            q: 'Wie viele Leute brauchen wir für On-Call?',
            a: 'Mit drei Personen hat jede jede dritte Woche Bereitschaft. Das geht, ist aber schwer; ab fünf ist es auf Dauer tragbar. Eine Hauptperson, eine Vertretung, wöchentliche Schichten, Übergabe in der Arbeitszeit.',
            link: '/guides/on-call-rotation-small-team/',
          },
          {
            q: 'Wen wecken wir, wenn die Person in Bereitschaft nicht antwortet?',
            a: 'Schreiben Sie eine Eskalationsrichtlinie, bevor Sie sie brauchen: zum Beispiel die Hauptperson per Anruf nach 5 Minuten, die Vertretung nach 15, die Engineering-Leitung nach 30.',
            link: '/guides/escalation-policy/',
          },
          {
            q: 'Kann unser Support einen Entwickler wecken?',
            a: 'Er sollte einen Knopf oder eine Nummer haben, die immer die Person erreicht, die gerade Bereitschaft hat, und die Erlaubnis, sie zu nutzen. Ein Kunde, der sagt „Ich sehe die Daten von jemand anderem“, kann eine gesetzliche Frist starten.',
            link: '/guides/support-to-developer-escalation/',
          },
        ],
      },
    ],
  },
  oncall: {
    title: 'On-Call-Dienstpläne und Eskalation für Teams von 3 bis 20',
    description:
      'Dienstpläne im Kalender, Eskalation zum Testen, Anrufe in der Sprache jeder Person, Slack- und Teams-Buttons. Für Teams von 3 bis 20. Erster Monat gratis.',
    breadcrumb: 'On-Call',
    heading: 'Bereitschaft, die die richtige Person weckt',
    highlight: 'die richtige Person',
    intro:
      'Für Teams mit 3 bis 20 Engineers. Ihr Monitoring sendet einen Alarm, Within24 findet heraus, wer Bereitschaft hat, und versucht es weiter (Telegram, E-Mail, dann ein Anruf, dann die nächste Person), bis jemand übernimmt.',
    status: 'Erster Monat gratis, 10 Anrufe inklusive. Keine Kreditkarte nötig.',
    primary: 'Kostenlos starten',
    secondary: 'Preise ansehen',
    onPage: 'Auf dieser Seite',
    sections: [
      {
        id: 'alert',
        nav: 'Wenn ein Alarm kommt',
        heading: 'Was passiert, wenn ein Alarm kommt',
        paragraphs: [
          'Ein Beispiel: ein P1-Alarm in der Nacht und eine Eskalationsrichtlinie mit drei Schritten.',
        ],
        points: [
          {
            lead: '03:12',
            text: 'Grafana sendet einen Alarm an die Alarm-URL Ihres Dienstes Checkout. Within24 eröffnet einen P1-Vorfall: „Checkout API: 5xx above 5%“.',
          },
          {
            lead: '03:12',
            text: 'Mia hat diese Woche Bereitschaft. Sie bekommt eine Telegram-Nachricht mit dem Button „Acknowledge“ und eine E-Mail. Der Vorfall erscheint auch in Ihrem Slack- oder Teams-Kanal.',
          },
          {
            lead: '03:17',
            text: 'Niemand hat bestätigt, also ruft Within24 Mia an. Der Anruf nennt Priorität, Dienst und Fehler, in Mias Sprache. Mit 1 übernimmt sie, mit 2 gibt sie weiter.',
          },
          {
            lead: '03:19',
            text: 'Mia drückt 1. Die Eskalation stoppt, niemand sonst wird geweckt, und der Verlauf hält fest, wer wie benachrichtigt wurde und wer übernommen hat.',
          },
        ],
        after: [
          'Hätte Mia nicht geantwortet, hätte der nächste Schritt das ganze Backend-Team angerufen. Antwortet beim letzten Schritt niemand, kann die Richtlinie von vorn beginnen, und die Inhaber des Workspace bekommen einen letzten Anruf. Ein wiederholter gleicher Alarm wird dem offenen Vorfall zugerechnet: Er weckt niemanden ein zweites Mal.',
        ],
        links: [],
      },
      {
        id: 'rotas',
        nav: 'Dienstpläne',
        heading: 'Dienstpläne, die ihre Lücken selbst finden',
        paragraphs: [
          'Richten Sie eine Rotation einmal ein. Schichten wechseln wöchentlich, täglich oder alle paar Stunden, und eine Schicht kann 12 Stunden oder zwei Wochen dauern. Sie wählen die Übergabezeit und ihre Zeitzone; bei der Zeitumstellung bleibt die Übergabe zur gleichen Uhrzeit.',
          'Der Kalender zeigt die nächsten vier Wochen und listet jede Lücke ohne Bereitschaft auf, bevor sie eintritt.',
        ],
        points: [
          {
            lead: 'Im Kalender bearbeiten.',
            text: 'Ziehen Sie eine Person auf den Moment, ab dem sie übernimmt, markieren Sie einen Zeitraum und wählen Sie die Vertretung, oder ziehen Sie eine Schicht auf eine andere, um zu tauschen. Rückgängig nimmt einen Schritt zurück, und gespeichert wird erst mit „Speichern“.',
          },
          {
            lead: 'Jede Person regelt ihre eigene Zeit.',
            text: 'Alle können eine eigene Schicht abgeben oder eine übernehmen. Inhaber ändern die Reihenfolge der Rotation.',
          },
          {
            lead: 'Schichten im eigenen Kalender.',
            text: 'Jede Person bekommt einen privaten Link zu ihren Schichten für Google Kalender, Apple Kalender oder Outlook. Tausche erscheinen dort von selbst.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Zum Leitfaden: Bereitschaftsplan für 3 bis 10 Personen',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Eskalation',
        heading: 'Eskalation, die Sie testen können',
        paragraphs: [
          'Eine Richtlinie ist eine Liste von Schritten. Jeder Schritt erreicht die Person in Bereitschaft einer Rotation, eine bestimmte Person oder ein ganzes Team, per Telegram, E-Mail oder Anruf, und wartet dann einige Minuten, ob jemand übernimmt. Wenn nicht, kann die Richtlinie noch einige Male laufen, bevor die Inhaber einen letzten Anruf bekommen.',
        ],
        points: [
          {
            lead: 'Prüfen, was passiert.',
            text: 'Wählen Sie eine Uhrzeit, etwa Samstag 03:00, und sehen Sie, wer wann und wie angerufen würde. Die Prüfung weckt niemanden.',
          },
          {
            lead: 'Schwachstellen sehen.',
            text: 'Die Prüfung zeigt einen Schritt, in dem niemand Bereitschaft hat, oder eine Person, die keinen Anruf bekommen kann, weil ihre Nummer fehlt.',
          },
          {
            lead: 'Den echten Weg testen.',
            text: 'Wenn alles stimmt, senden Sie einen Testalarm vom Dienst und sehen zu, wie er die Person in Bereitschaft erreicht.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Zum Leitfaden: eine erste Eskalationsrichtlinie',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'incidents',
        nav: 'Vorfälle',
        heading: 'Alle Vorfälle in einer Liste',
        paragraphs: [
          'Jeder Dienst, den Sie überwachen, etwa Checkout oder die Datenbank, hat eine eigene Alarm-URL und eine eigene Eskalationsrichtlinie. Alles, was sie senden, landet in einer Liste.',
        ],
        points: [
          {
            lead: 'Wiederholungen werden gezählt, nicht neu gesendet.',
            text: 'Feuert derselbe Alarm erneut, während der Vorfall offen ist, wird er bei diesem Vorfall gezählt, statt jemanden zwölfmal zu wecken.',
          },
          {
            lead: 'Priorität P1 bis P5.',
            text: 'Aus dem Alarm übernommen, oder aus seinem Schweregrad, wenn der Alarm keine hat.',
          },
          {
            lead: 'Ansichten und Filter.',
            text: 'Meine, nicht bestätigt, zurückgestellt und geschlossen. Viele Vorfälle auf einmal bestätigen oder schließen.',
          },
          {
            lead: 'Zurückstellen, Notizen, weitergeben.',
            text: 'Stellen Sie einen Vorfall eine Weile zurück: Danach beginnt die Eskalation wieder beim ersten Schritt. Hinterlassen Sie eine Notiz für die Übernahme oder geben Sie an den nächsten Schritt weiter.',
          },
          {
            lead: 'Ein vollständiger Verlauf.',
            text: 'Jede gesendete Nachricht, ob sie angekommen ist, und wer wann was getan hat.',
          },
          {
            lead: 'Tickets in Jira und Linear.',
            text: 'Jeder neue Vorfall kann ein eigenes Ticket mit Link zurück bekommen. Wird der Vorfall übernommen oder geschlossen, kommt ein Kommentar dazu.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'board',
        nav: 'Vorfall-Board',
        heading: 'Nach dem Alarm: der Vorfall auf einem Board',
        paragraphs: [
          'Jeder Vorfall bekommt ein Board: der Alarm, wer benachrichtigt wurde, das Ticket in Jira oder Linear, die Meldung auf der Statusseite und die Auswertung, mit Pfeilen in der Reihenfolge verbunden, in der es geschah. Es aktualisiert sich live, während das Team arbeitet, und alle können Karten verschieben und Notizen hinzufügen.',
        ],
        points: [
          {
            lead: 'Log einfügen.',
            text: 'Legen Sie die Logzeilen aus der Zeit des Vorfalls auf das Board. Die KI findet die Zeile, mit der es begann, und nennt die wahrscheinliche Ursache. E-Mail-Adressen, IP-Adressen, Schlüssel und Namen werden entfernt, bevor die KI es liest.',
          },
          {
            lead: 'Fragen, die der Verlauf nicht beantwortet.',
            text: 'Die KI fragt nur, was eine Auswertung braucht und niemand aufgeschrieben hat. Ihre Antworten fließen in den Entwurf der Auswertung.',
          },
          {
            lead: 'Folgeaufgaben.',
            text: 'Die KI schlägt vor, was zu tun ist, damit es nicht wieder passiert. Nehmen Sie eine Aufgabe an und legen Sie sie mit einem Klick in Jira oder Linear an.',
          },
          {
            lead: 'Zum Vorfall fragen.',
            text: 'Wer wurde zuerst benachrichtigt? Wie lange dauerte es, bis jemand übernahm? Die Antwort kommt aus dem Verlauf.',
          },
        ],
        after: [
          'Das Board gehört zu jedem Tarif und braucht einen Computerbildschirm. Die KI auf dem Board gehört zu den bezahlten Tarifen und zum ersten Monat.',
        ],
        links: [],
      },
      {
        id: 'answer',
        nav: 'Antworten',
        heading: 'Antworten, wo immer Sie gerade sind',
        paragraphs: [],
        points: [
          {
            lead: 'Anruf.',
            text: 'In der Sprache jeder Person, mit Priorität, Dienst und dem Grund des Anrufs. Mit 1 übernehmen, mit 2 weitergeben.',
          },
          {
            lead: 'Telegram und E-Mail.',
            text: 'Eine Telegram-Nachricht mit dem Button „Acknowledge“ und eine E-Mail mit einem Link.',
          },
          {
            lead: 'Slack und Microsoft Teams.',
            text: 'Jeder Vorfall erscheint in Ihrem Kanal mit den Buttons „Acknowledge“, „Close“ und „Open in Within24“, und die Nachricht aktualisiert sich, wenn jemand übernimmt.',
          },
        ],
        after: [
          'Der Kanal ist ein zusätzlicher Ort, um Vorfälle zu verfolgen: Die Person in Bereitschaft wird weiterhin per Anruf, Telegram oder E-Mail geweckt. Wer keine Telefonnummer hat, bekommt statt eines Anrufs Telegram und E-Mail, und alle können sich im Profil einen Testalarm senden.',
        ],
        links: [],
      },
      {
        id: 'heartbeats',
        nav: 'Heartbeats',
        heading: 'Heartbeats für Jobs, die still ausfallen',
        paragraphs: [
          'Ein Backup, das nicht mehr läuft, sendet nie einen Alarm. Geben Sie jedem geplanten Job eine geheime URL und rufen Sie sie am Ende jedes Laufs auf; eine Zeile mit curl genügt. Kommt der Aufruf nicht rechtzeitig, eröffnet Within24 einen Vorfall und eskaliert wie gewohnt, und der nächste erfolgreiche Lauf schließt ihn.',
        ],
        points: [
          {
            lead: 'Einen Fehler melden.',
            text: 'Ein Aufruf der URL mit /fail alarmiert sofort.',
          },
          {
            lead: 'Ruhezeiten.',
            text: 'Keine Alarme nachts oder am Wochenende. Ein in der Ruhezeit verpasster Aufruf alarmiert, wenn sie endet.',
          },
          {
            lead: 'URL-Prüfungen.',
            text: 'Within24 kann auch Ihre Webadresse bis zu einmal pro Minute aufrufen und weckt die Person in Bereitschaft, wenn sie zweimal hintereinander nicht antwortet.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'response-times',
        nav: 'Reaktionszeiten',
        heading: 'Sehen, wie schnell Ihr Team reagiert',
        paragraphs: [
          'Zeit bis zur Bestätigung (MTTA) und Zeit bis zur Lösung (MTTR), Durchschnitt und Median, für die letzten 7, 30 oder 90 Tage oder 12 Monate.',
        ],
        points: [
          {
            lead: 'Außerhalb der Arbeitszeit.',
            text: 'Der Anteil der Vorfälle vor 08:00, ab 20:00 oder am Wochenende.',
          },
          {
            lead: 'Wer die Last trägt.',
            text: 'Tabellen nach Dienst, nach Priorität und danach, wer bestätigt hat. Hilfreich, wenn Sie entscheiden, ob der Dienstplan fair ist.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'monitoring',
        nav: 'Monitoring-Tools',
        heading: 'Funktioniert mit Ihrem Monitoring',
        paragraphs: [
          'Jeder Dienst bekommt eine Alarm-URL. Fügen Sie sie in das Tool ein, das ihn überwacht.',
        ],
        points: [
          { lead: 'Grafana.', text: 'Einen Webhook-Kontaktpunkt mit der Alarm-URL anlegen.' },
          { lead: 'Prometheus Alertmanager.', text: 'Ein Webhook-Receiver mit der Alarm-URL.' },
          {
            lead: 'Sentry.',
            text: 'Die WebHooks-Integration und eine Aktion in einer Alert-Regel. Wiederholungen eines Sentry-Issues werden bei einem Vorfall gezählt.',
          },
          {
            lead: 'Zabbix, Datadog, Uptime Kuma und Amazon CloudWatch.',
            text: 'Die App zeigt, was Sie dort jeweils einfügen. Ist das Problem vorbei, schließt sich der Vorfall von selbst.',
          },
          {
            lead: 'Alles andere.',
            text: 'New Relic oder eigene Skripte: Senden Sie JSON mit einem Titel und einem Schweregrad. Derselbe Titel mit dem Status „resolve“ schließt den Vorfall.',
          },
          { lead: 'Sie nutzen PagerDuty?', text: 'Within24 kann parallel dazu laufen.' },
        ],
        after: [
          'Sie verlassen Opsgenie? Es wird am 5. April 2027 abgeschaltet. Importieren Sie Personen, Teams, Rotationen und Eskalationsrichtlinien in einem Schritt mit einem Opsgenie-API-Schlüssel, der einmal verwendet und nie gespeichert wird. Das Ergebnis zeigt, was anders übernommen wurde, und „Import rückgängig machen“ entfernt alles, was er angelegt hat.',
        ],
        links: [
          { label: 'Within24 als Opsgenie-Alternative', href: '/opsgenie-alternative/' },
          {
            label: 'Zum Leitfaden: Opsgenie-Supportende und ein Umzug in einer Woche',
            href: '/guides/opsgenie-migration/',
          },
        ],
      },
      {
        id: 'legal',
        nav: 'EU-Meldungen',
        heading: 'Wenn ein Vorfall auch ein rechtlicher ist',
        paragraphs: [
          'Markieren Sie einen Vorfall als meldepflichtig, und die CRA-, NIS2- und DSGVO-Fristen laufen ab dem Moment, in dem Sie davon erfahren haben, mit einem Entwurf für jede Meldung. Bis dahin ist ein Alarm einfach ein Alarm.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'Was der CRA von Ihnen verlangt', href: '/cra/' },
          { label: 'Meldefristen berechnen', href: '/deadlines/' },
        ],
      },
    ],
    visuals: {
      answer: {
        call: 'Anruf',
        callText:
          '„Vorfall mit Priorität P1 bei Checkout: 5xx above 5%. Sie haben Bereitschaft für Backend main. Drücken Sie 1, um zu übernehmen. Drücken Sie 2, um weiterzugeben.“',
        telegram: 'Telegram',
        incident: 'P1 · Checkout API: 5xx above 5%',
        acknowledge: 'Acknowledge',
        slack: 'Slack · #incidents',
        onCall: 'Mia Novak hat Bereitschaft',
        close: 'Close',
        open: 'Open in Within24',
      },
    },
    notYet: {
      heading: 'Was Within24 nicht macht',
      lead: 'Damit Sie schnell entscheiden können:',
      items: [
        'Es überwacht Ihre Server nicht, sondern nimmt Alarme von den Tools an, die das tun. Selbst prüfen kann es, ob eine Webadresse antwortet.',
        'Noch keine SMS und keine Mobile-App: Alarme kommen per Anruf, Telegram, E-Mail, Slack und Teams.',
        'Noch kein gemeinsamer Kalender mit den Schichten des ganzen Teams; jede Person bekommt ihren eigenen.',
      ],
    },
    setup: {
      heading: 'In etwa 15 Minuten eingerichtet',
      steps: [
        'Registrieren Sie sich mit Ihrer geschäftlichen E-Mail. Es gibt kein Passwort: Sie bekommen einen Anmeldelink.',
        'Tragen Sie Ihre Telefonnummer ein und machen Sie einen kostenlosen Testanruf. Die kurze Einrichtung legt Ihre Alarm-URLs, einen Wochenplan mit Ihnen und eine Standard-Eskalationsrichtlinie an.',
        'Laden Sie Ihre Kollegen ein. Alle verknüpfen Telegram und tragen eine Telefonnummer in ihr Profil ein.',
        'Fügen Sie die Alarm-URL in Grafana, Alertmanager, Sentry oder ein anderes Tool ein.',
        'Senden Sie einen Testalarm und sehen Sie zu, wie er die Person in Bereitschaft erreicht.',
      ],
      foot: 'In der EU gehostet. Erster Monat gratis mit 10 Anrufen, ohne Kreditkarte.',
    },
    pricing: {
      heading: 'Preise',
      intro: 'Anrufe sind in beiden Tarifen inklusive.',
    },
    faq: {
      heading: 'Fragen',
      items: [
        {
          q: 'Müssen wir PagerDuty aufgeben?',
          a: 'Nein. Within24 kann parallel laufen: Senden Sie die gewünschten Alarme dorthin, oder nutzen Sie es nur für die EU-Meldefristen.',
        },
        {
          q: 'Was passiert, wenn die Person in Bereitschaft schläft?',
          a: 'Die Eskalation wartet nicht ewig. Nach den eingestellten Minuten erreicht der nächste Schritt die nächste Person oder das ganze Team, und die Inhaber des Workspace bekommen einen letzten Anruf, wenn niemand antwortet.',
        },
        {
          q: 'Sind Anrufe inklusive?',
          a: 'Ja. Starter enthält 100 Anrufe im Monat und Team 500, nach Fair Use. Ist die Zahl erreicht, bekommen die Inhaber eine E-Mail, und die Anrufe gehen weiter. Der erste kostenlose Monat enthält 10 Anrufe.',
        },
        {
          q: 'Können Leute in Bereitschaft ihre Schichten selbst verwalten?',
          a: 'Ja. Alle können eine Schicht abgeben, eine übernehmen und ihre Schichten im eigenen Kalender sehen. Inhaber richten die Rotationen und die Eskalation ein.',
        },
        {
          q: 'Wie ziehen wir von Opsgenie um?',
          a: 'Importieren Sie Personen, Teams, Rotationen und Eskalationsrichtlinien in einem Schritt, senden Sie Ihre Alarme eine Woche an beide Tools und schalten Sie dann Opsgenie ab. Der Leitfaden zum Umzug enthält den ganzen Plan.',
        },
        {
          q: 'Wo werden unsere Daten gespeichert?',
          a: 'Within24 läuft auf Servern in der EU. Die Datenschutzerklärung nennt jeden Dienst, der Daten für uns verarbeitet, etwa die Anbieter für Anrufe und E-Mail.',
        },
      ],
    },
    next: {
      heading: 'Richten Sie heute die Bereitschaft für Ihr Team ein',
      text: 'Registrieren Sie sich mit Ihrer geschäftlichen E-Mail. Der erste Monat ist kostenlos, mit 10 Anrufen und ohne Kreditkarte.',
    },
  },
  opsgenieAlt: {
    title: 'Opsgenie-Alternative für Teams von 3 bis 20 Personen',
    description:
      'Opsgenie wird am 5. April 2027 abgeschaltet. Within24 ist On-Call für Teams von 3 bis 20: Dienstpläne, Eskalation, ein Preis pro Team, in der EU gehostet.',
    breadcrumb: 'Opsgenie-Alternative',
    heading: 'Eine Opsgenie-Alternative für Teams von 3 bis 20 Personen',
    highlight: 'Opsgenie-Alternative',
    intro:
      'Opsgenie wird am 5. April 2027 abgeschaltet. Within24 ist Bereitschaft für Teams mit 3 bis 20 Personen: Dienstpläne und Eskalationsrichtlinien in einem Schritt übernehmen, prüfen, wer geweckt würde, und ein Preis für das ganze Team.',
    primary: 'Kostenlos starten',
    secondary: 'Preise ansehen',
    status: 'Erster Monat gratis, 10 Anrufe inklusive. Keine Kreditkarte nötig.',
    onPage: 'Auf dieser Seite',
    importMap: {
      title: 'Was der Import übernimmt',
      columns: ['In Opsgenie', 'In Within24'],
      rows: [
        ['Nutzer', 'Personen'],
        ['Teams', 'Teams mit ihren Mitgliedern'],
        ['Dienstpläne', 'Dienstpläne mit ihren Rotationen'],
        ['Vertretungen', 'Vertretungen'],
        ['Eskalationsrichtlinien', 'Eskalationsrichtlinien'],
        ['Integrationen', 'Alarmquellen mit neuen Alarm-URLs'],
        ['Heartbeats', 'Unter Heartbeats neu anlegen'],
      ],
    },
    sections: [
      {
        id: 'import',
        nav: 'Import',
        heading: 'Ihr Setup in einem Schritt übernehmen',
        paragraphs: [
          'Fügen Sie einen Opsgenie-API-Schlüssel mit Lesezugriff ein, und Within24 legt Ihre Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen in einem Schritt an. Das dauert meist weniger als eine Minute.',
        ],
        points: [
          {
            lead: 'Der Schlüssel wird einmal benutzt.',
            text: 'Er liest Ihr Konto und wird dann vergessen. Wir speichern ihn nicht, und Sie können ihn danach in Opsgenie löschen.',
          },
          {
            lead: 'Sie sehen, was sich unterwegs geändert hat.',
            text: 'Opsgenie und Within24 passen nicht eins zu eins zusammen. Deshalb endet der Import mit einer kurzen Liste von allem, was anders übernommen wurde.',
          },
          {
            lead: 'Import rückgängig machen.',
            text: 'Ein Knopf entfernt alles, was der Import angelegt hat. Was vorher in Ihrem Workspace war, bleibt.',
          },
        ],
        after: [],
        links: [{ label: 'So funktioniert der Opsgenie-Import', href: '/opsgenie-import/' }],
      },
      {
        id: 'rotas',
        nav: 'Dienstpläne',
        heading: 'Ihre Dienstpläne im Kalender',
        paragraphs: [
          'Jeder Opsgenie-Dienstplan kommt mit seinen Rotationen, Personen und Zeiten herüber. Der Kalender zeigt die nächsten vier Wochen und jede Strecke, in der niemand Bereitschaft hat, bevor sie eintritt.',
        ],
        points: [
          {
            lead: 'Im Kalender bearbeiten.',
            text: 'Ziehen Sie eine Übergabe, wählen Sie, wer eine Strecke übernimmt, oder ziehen Sie eine Schicht auf eine andere, um zu tauschen. Gespeichert wird erst, wenn Sie auf Speichern drücken.',
          },
          {
            lead: 'Jeder verwaltet seine eigene Zeit.',
            text: 'Jede Person kann eine Schicht abgeben oder übernehmen und sieht ihre Schichten in Google Kalender, Apple Kalender oder Outlook.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Zum Leitfaden: Bereitschaftsplan für 3 bis 10 Personen',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Eskalation',
        heading: 'Eskalation, die Sie testen können',
        paragraphs: [
          'Ihre Richtlinien kommen mit ihren Schritten und Wartezeiten herüber, bis zu 10 Schritte und 5 Wiederholungen. Jeder Schritt erreicht, wer in einer Rotation Bereitschaft hat, eine bestimmte Person oder ein ganzes Team, per Telegram, E-Mail oder Anruf.',
        ],
        points: [
          {
            lead: 'Prüfen, was passiert.',
            text: 'Wählen Sie eine Zeit, etwa Samstag 03:00, und sehen Sie, wer wann und wie angerufen würde. Die Prüfung weckt niemanden.',
          },
          {
            lead: 'Schwachstellen sehen.',
            text: 'Ein Schritt ohne Bereitschaft oder eine Person ohne Telefonnummer fällt auf, bevor es nachts darauf ankommt.',
          },
          {
            lead: 'Zwei Regeln ändern sich.',
            text: 'Schritte „wenn nicht geschlossen“ enden, sobald jemand bestätigt, und „Team-Admins“ in einer Richtlinie werden zu allen Mitgliedern des Teams.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Zum Leitfaden: eine erste Eskalationsrichtlinie',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'alerts',
        nav: 'Alarme',
        heading: 'Alarme aus denselben Tools, in einer Liste',
        paragraphs: [
          'Jede Opsgenie-Integration wird eine Alarmquelle mit eigener Alarm-URL und Eskalationsrichtlinie. Fügen Sie die neue URL in Grafana, Prometheus Alertmanager, Sentry oder jedes Tool ein, das JSON senden kann.',
        ],
        points: [
          {
            lead: 'Priorität P1 bis P5.',
            text: 'Aus dem Alarm übernommen oder, wenn er keine hat, aus seinem Schweregrad.',
          },
          {
            lead: 'Wiederholungen werden gezählt, nicht neu gesendet.',
            text: 'Feuert derselbe Alarm erneut, solange der Vorfall offen ist, wird er an diesem Vorfall gezählt.',
          },
          {
            lead: 'Zurückstellen, Notizen, weitergeben.',
            text: 'Stellen Sie einen Vorfall eine Weile zurück, hinterlassen Sie eine Notiz für die Übernahme oder geben Sie ihn an den nächsten Schritt weiter. Bestätigen oder schließen Sie viele auf einmal.',
          },
        ],
        after: [],
        links: [{ label: 'Einrichtung für jedes Monitoring-Tool', href: '/on-call/#monitoring' }],
      },
      {
        id: 'answer',
        nav: 'Antworten',
        heading: 'Geweckt per Anruf, Telegram, Slack oder Teams',
        paragraphs: [
          'Anrufe sind in jedem bezahlten Plan enthalten, in der Sprache jeder Person. Taste 1 übernimmt den Vorfall, Taste 2 gibt ihn weiter.',
        ],
        points: [
          {
            lead: 'Telegram und E-Mail.',
            text: 'Eine Telegram-Nachricht mit Acknowledge-Knopf und eine E-Mail mit Link.',
          },
          {
            lead: 'Slack und Microsoft Teams.',
            text: 'Jeder Vorfall erscheint in Ihrem Kanal mit den Knöpfen Acknowledge und Close.',
          },
          {
            lead: 'Noch keine App und keine SMS.',
            text: 'Wenn Ihr Team darauf angewiesen ist, sagen Sie es uns in der App: Das entscheidet, was wir als Nächstes bauen.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'legal',
        nav: 'EU',
        heading: 'Gehostet in der EU, mit Meldefristen, wenn Sie sie brauchen',
        paragraphs: [
          'Within24 läuft auf Servern in der EU, und Alarme, Dienstpläne und die Vorfallhistorie bleiben dort.',
          'Wenn Sie Software in der EU verkaufen, markieren Sie einen Vorfall als meldepflichtig, und die Fristen nach CRA, NIS2 und DSGVO laufen neben der Alarmierung. Bis dahin ist ein Alarm nur ein Alarm.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'Was der CRA von Ihnen verlangt', href: '/cra/' },
          { label: 'Meldefristen berechnen', href: '/deadlines/' },
        ],
      },
    ],
    notYet: {
      heading: 'Was nicht mitkommt',
      lead: 'Damit Sie den Umzug planen können:',
      items: [
        'Heartbeats: unter Heartbeats neu anlegen. Jeder bekommt eine neue URL.',
        'Integrationen zu einem anderen Opsgenie-Konto (MSP-Unterkonten).',
        'Noch keine SMS und keine App.',
        'Within24 überwacht Ihre Server nicht, sondern nimmt Alarme von den Tools an, die das tun. Selbst prüfen kann es, ob eine Webadresse antwortet.',
      ],
    },
    setup: {
      heading: 'Umzug in einer Woche',
      steps: [
        'Registrieren Sie sich mit Ihrer geschäftlichen E-Mail und starten Sie den Import mit einem Opsgenie-Schlüssel mit Lesezugriff.',
        'Lesen Sie die Liste, was anders übernommen wurde, und passen Sie Dienstpläne und Richtlinien an.',
        'Tragen Sie die neuen Alarm-URLs in Ihr Monitoring neben Opsgenie ein, damit beide Tools jeden Alarm bekommen.',
        'Prüfen Sie eine Woche lang, dass beide dieselbe Person wecken, und testen Sie den Weg um 3 Uhr nachts mit der echten Person in Bereitschaft.',
        'Schalten Sie Opsgenie ab und löschen Sie dort den API-Schlüssel.',
      ],
      foot: 'Opsgenie wird am 5. April 2027 abgeschaltet, und nicht umgezogene Daten werden gelöscht.',
    },
    pricing: { heading: 'Preise', intro: 'Anrufe sind in beiden Plänen enthalten.' },
    faq: {
      heading: 'Fragen',
      items: [
        {
          q: 'Kann ich Within24 testen, während Opsgenie noch läuft?',
          a: 'Ja. Importieren, Alarme eine Woche an beide Tools schicken und Opsgenie abschalten, wenn sich nichts unterscheidet.',
        },
        {
          q: 'Speichert Within24 meinen Opsgenie-API-Schlüssel?',
          a: 'Nein. Er wird beim Import benutzt, um Ihr Konto zu lesen, und dann verworfen. Danach können Sie ihn in Opsgenie löschen.',
        },
        {
          q: 'Muss ich zu Jira Service Management wechseln?',
          a: 'Nein. Es ist der Weg, den Atlassian anbietet, keine Pflicht. Sie können zu jedem Bereitschaftstool wechseln.',
        },
        {
          q: 'Was passiert mit meinen Daten, wenn ich nichts tue?',
          a: 'Atlassian löscht nicht umgezogene Opsgenie-Daten, wenn das Produkt am 5. April 2027 abgeschaltet wird.',
        },
        {
          q: 'Sind Anrufe inklusive?',
          a: 'Ja. Starter enthält 100 Anrufe im Monat und Team 500, nach Fair Use. Ist die Zahl erreicht, bekommen die Inhaber eine E-Mail, und die Anrufe gehen weiter. Der erste kostenlose Monat enthält 10 Anrufe.',
        },
        {
          q: 'Passt Within24 für Teams mit mehr als 20 Personen?',
          a: 'Die Pläne decken bis zu 20 Personen in Bereitschaft ab. Schreiben Sie uns, wenn Sie größer sind.',
        },
      ],
    },
    next: {
      heading: 'Übernehmen Sie Ihr Opsgenie-Setup',
      text: 'Registrieren Sie sich mit Ihrer geschäftlichen E-Mail und starten Sie den Import. Der erste Monat ist kostenlos, mit 10 Anrufen und ohne Kreditkarte.',
    },
  },
  cra: {
    title: 'Cyber Resilience Act: was und wann melden',
    description:
      'Was der Cyber Resilience Act verlangt, wenn etwas schiefgeht: wer meldet, an wen, die Fristen von 24 und 72 Stunden, der Abschlussbericht und Termine.',
    breadcrumb: 'Der CRA',
    verified:
      'Zuletzt geprüft: 25. Oktober 2026, anhand des am 20. November 2024 im Amtsblatt veröffentlichten Textes.',
    asks: {
      heading: 'Was der Cyber Resilience Act von Ihnen verlangt',
      intro:
        'Der Cyber Resilience Act (Verordnung (EU) 2024/2847) legt Sicherheitsregeln für Hardware und Software fest, die in der EU verkauft werden. Der Großteil betrifft, wie Sie ein Produkt bauen und pflegen. Ein Teil betrifft, was passiert, wenn etwas schiefgeht: Sie melden es, und dabei läuft eine Frist.',
      facts: [
        {
          name: 'Wer',
          text: 'Hersteller von Produkten mit digitalen Elementen, die auf dem EU-Markt bereitgestellt werden.',
          ref: 'Artikel 2 Abs. 1, Artikel 3 Nr. 1 und 13',
        },
        {
          name: 'Was melden',
          text: 'Aktiv ausgenutzte Schwachstellen in Ihrem Produkt und schwerwiegende Vorfälle, die seine Sicherheit beeinträchtigen.',
          ref: 'Artikel 14 Abs. 1 und 3',
        },
        {
          name: 'An wen',
          text: 'Gleichzeitig an das als Koordinator benannte CSIRT und an die ENISA, über die ENISA Single Reporting Platform.',
          ref: 'Artikel 14 Abs. 1 und 7, Artikel 16',
        },
        {
          name: 'Wie schnell',
          text: 'Unverzüglich: eine Frühwarnung innerhalb von 24 Stunden nach Kenntniserlangung, eine Meldung innerhalb von 72 Stunden, dann ein Abschlussbericht.',
          ref: 'Artikel 14 Abs. 2 und 4',
        },
      ],
      datesHeading: 'Wichtige Termine',
      upcoming: 'In {months} Monaten',
      upcomingSoon: 'In weniger als einem Monat',
      dates: [
        {
          date: '2024-12-10',
          label: '10. Dezember 2024',
          done: 'In Kraft',
          text: 'Die Verordnung ist in Kraft getreten.',
          ref: 'Artikel 71 Abs. 1',
        },
        {
          date: '2026-06-11',
          label: '11. Juni 2026',
          done: 'Gilt',
          text: 'Die Regeln zur Notifizierung von Konformitätsbewertungsstellen gelten (Kapitel IV, Artikel 35 bis 51).',
          ref: 'Artikel 71 Abs. 2',
        },
        {
          date: '2026-09-11',
          label: '11. September 2026',
          done: 'Gilt jetzt',
          text: 'Die Meldepflicht beginnt. Artikel 14 gilt ab diesem Tag, auch für Produkte, die vor 2027 in Verkehr gebracht wurden.',
          ref: 'Artikel 71 Abs. 2 und 69 Abs. 3',
        },
        {
          date: '2027-12-11',
          label: '11. Dezember 2027',
          done: 'Gilt',
          text: 'Alles Übrige gilt: grundlegende Anforderungen, Konformitätsbewertung und CE-Kennzeichnung.',
          ref: 'Artikel 71 Abs. 2',
        },
      ],
      link: 'Ihre Meldefristen berechnen',
    },
    reports: {
      heading: 'Drei Meldungen, drei Fristen',
      intro:
        'Artikel 14 legt drei Stufen fest. Within24 führt für jede eine Frist und die KI entwirft jede Meldung, wenn Sie es anfordern. Sie prüfen jeden Entwurf und reichen ihn selbst auf der ENISA Single Reporting Platform ein.',
      due: 'Fällig',
      covers: 'Was die Meldung enthält',
      within24: 'Was Within24 tut',
      stages: [
        {
          name: 'Frühwarnung',
          due: 'Unverzüglich, spätestens 24 Stunden nach Kenntniserlangung.',
          covers:
            'Dass es passiert ist, und die Mitgliedstaaten, in denen Ihr Produkt bereitgestellt wird. Bei Vorfällen: ob er durch eine rechtswidrige oder böswillige Handlung verursacht zu sein scheint.',
          within24:
            'Startet die Fristen, wenn Ihr Team den Vorfall als meldepflichtig markiert. Ruft die Person in Bereitschaft an, bis jemand antwortet. Entwirft die Frühwarnung aus dem Alarm und den ersten Notizen.',
        },
        {
          name: 'Meldung',
          due: 'Unverzüglich, spätestens 72 Stunden nach Kenntniserlangung.',
          covers:
            'Was bisher bekannt ist, was Sie getan haben, was Nutzer zur Minderung tun können und wie sensibel die Informationen sind.',
          within24:
            'Baut die Vorfall-Zeitleiste auf, während Sie arbeiten: Alarme, Notizen, Statuswechsel. Entwirft die Meldung mit einer Quelle für jede Aussage.',
        },
        {
          name: 'Abschlussbericht',
          due: 'Schwachstelle: 14 Tage, nachdem eine Korrektur oder Abhilfe verfügbar ist. Vorfall: einen Monat nach Abgabe der Meldung.',
          covers:
            'Eine Beschreibung mit Schweregrad und Auswirkungen. Bei einer Schwachstelle: der böswillige Akteur, falls bekannt, und das Sicherheitsupdate. Bei einem Vorfall: die wahrscheinliche Ursache und die Abhilfemaßnahmen.',
          within24:
            'Wartet auf „Fix verfügbar seit“ und startet dann die letzte Frist. Entwirft den Abschlussbericht aus dem geschlossenen Vorfall.',
        },
      ],
      users:
        'Sie müssen auch die betroffenen Nutzer über das Problem informieren und sagen, was sie tun können (Artikel 14 Abs. 8). Within24 entwirft auch diese Nachricht.',
    },
    scope: {
      heading: 'Gilt der CRA für Sie?',
      intro:
        'Das hängt davon ab, was Sie ausliefern, nicht davon, wie groß Sie sind. Nutzen Sie dies als erste Prüfung und lesen Sie Ihren Fall dann im offiziellen Text nach.',
      shipHeading: 'Wenn Sie ausliefern',
      usuallyHeading: 'Meistens',
      items: [
        {
          name: 'Mobile Apps, Desktop- oder selbst gehostete Software',
          text: 'Betroffen, wenn sie sich mit einem Gerät oder Netz verbinden können, was fast alle tun (Artikel 2 Abs. 1).',
        },
        {
          name: 'Vernetzte Geräte und Firmware',
          text: 'Betroffen. Manche Produktkategorien gelten als wichtig oder kritisch (Anhänge III und IV) und brauchen eine strengere Konformitätsbewertung (Artikel 7 und 8).',
        },
        {
          name: 'SDKs und Bibliotheken',
          text: 'Betroffen, wenn Sie sie im Rahmen einer Geschäftstätigkeit bereitstellen, bezahlt oder kostenlos (Artikel 3 Nr. 22).',
        },
        {
          name: 'Nur SaaS',
          text: 'Allein nicht betroffen: Cloud-Dienste fallen stattdessen unter NIS2. Ein Backend ist erfasst, wenn es Datenfernverarbeitung ist, die ein Produkt zum Funktionieren braucht, etwa der Server hinter Ihrer App (Artikel 3 Nr. 2, Erwägungsgrund 12).',
        },
        {
          name: 'Open Source ohne Geschäftstätigkeit',
          text: 'Nicht betroffen (Erwägungsgrund 18). Organisationen, die Open Source für den kommerziellen Einsatz unterstützen, haben als Verwalter quelloffener Software leichtere Pflichten (Artikel 24).',
        },
        {
          name: 'Von außerhalb der EU',
          text: 'Betroffen für Produkte, die auf dem EU-Markt bereitgestellt werden, egal wo Sie sitzen. Artikel 14 Abs. 7 legt fest, an welches CSIRT Sie melden.',
        },
      ],
      link: 'Prüfen, welche Fristen für Ihr Produkt gelten',
    },
    faq: {
      heading: 'Fragen',
      items: [
        {
          q: 'Gilt der Cyber Resilience Act für SaaS?',
          a: 'Meist nicht direkt. Der CRA erfasst Produkte mit digitalen Elementen, und Erwägungsgrund 12 verweist Cloud-Dienste auf NIS2. Ein Cloud-Backend ist erfasst, wenn es Datenfernverarbeitung für ein Produkt ist, das Sie ausliefern, etwa der Server, den eine App oder ein Gerät zum Funktionieren braucht (Artikel 3 Nr. 1 und 2).',
        },
        {
          q: 'Wann beginnt die CRA-Meldepflicht?',
          a: 'Die Meldung aktiv ausgenutzter Schwachstellen und schwerwiegender Vorfälle gilt ab dem 11. September 2026. Die übrigen Anforderungen gelten ab dem 11. Dezember 2027.',
        },
        {
          q: 'Gilt die CRA-Meldepflicht für Produkte, die vor 2027 verkauft wurden?',
          a: 'Ja. Die Meldepflichten gelten ab dem 11. September 2026 für alle Produkte mit digitalen Elementen auf dem Markt, auch für früher in Verkehr gebrachte (Artikel 69 Abs. 3).',
        },
        {
          q: 'Wie unterscheidet sich das von Meldungen nach NIS2 und DSGVO?',
          a: 'Jedes Gesetz hat seinen eigenen Auslöser, seine Behörde und seine Frist. NIS2 erfasst Vorfälle bei wesentlichen und wichtigen Einrichtungen. Die DSGVO erfasst Verletzungen des Schutzes personenbezogener Daten. Ein Vorfall kann unter alle drei fallen, und Within24 führt ihre Fristen nebeneinander.',
        },
      ],
    },
    sourcesHeading: 'Quellen',
    sources: [
      {
        name: 'Verordnung (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj',
      },
    ],
    next: {
      heading: 'Ermitteln Sie Ihre eigenen Fristen',
      calculator: 'Ihre Meldefristen berechnen',
      earlyAccess: 'Kostenlos starten',
    },
  },
  formError: {
    invalid: {
      title: 'Bitte prüfen Sie das Formular',
      body: 'Einige Angaben fehlten oder waren ungültig. Gehen Sie zurück und prüfen Sie die E-Mail-Adresse und die übrigen Felder.',
    },
    verification: {
      title: 'Wir konnten die Anfrage nicht prüfen',
      body: 'Die Spam-Prüfung ist fehlgeschlagen. Gehen Sie zurück und senden Sie das Formular noch einmal.',
    },
    unavailable: {
      title: 'Die Anmeldung ist gerade nicht möglich',
      body: 'Bitte versuchen Sie es später noch einmal. Es wurde nichts gespeichert.',
    },
    description: 'Das Formular konnte nicht gesendet werden.',
    backKit: 'Zurück zum Incident Kit',
    backPricing: 'Zurück zu den Preisen',
  },
  askChat: {
    launcherStrong: 'Fragen?',
    launcher: 'Fragen Sie unsere KI',
    launcherOpen: 'Chat mit unserer KI öffnen',
    hideLauncher: 'Ausblenden',
    title: 'Within24 fragen',
    subtitle: 'Die KI antwortet in Sekunden, jederzeit',
    close: 'Chat schließen',
    restart: 'Neuen Chat starten',
    greeting:
      'Hallo! Fragen Sie mich alles zu Within24: Bereitschaft, Eskalation, Umzug von Opsgenie, EU-Meldefristen oder Preise.',
    suggestions: [
      'Was kostet es?',
      'Können wir von Opsgenie umziehen?',
      'Wie funktioniert die Eskalation?',
    ],
    cra: 'Gilt der CRA für mein Produkt?',
    label: 'Ihre Frage',
    placeholder: 'Fragen Sie alles zu Within24…',
    send: 'Senden',
    note: 'Bitte teilen Sie keine Passwörter oder personenbezogenen Daten.',
    you: 'Sie',
    ai: 'Within24 KI',
    thinking: 'Die KI antwortet',
    offTopic:
      'Ich helfe nur bei Within24: Bereitschaft, Alarme, Umzug von Opsgenie, EU-Meldefristen und Preise. Was möchten Sie wissen?',
    left: 'Heute noch {n} von {max} Fragen',
    count: '{n} von {max} Zeichen',
    errors: {
      empty: 'Schreiben Sie zuerst Ihre Frage.',
      network: 'Keine Verbindung. Prüfen Sie Ihr Internet und versuchen Sie es erneut.',
      robot:
        'Wir konnten nicht bestätigen, dass Sie kein Roboter sind. Laden Sie die Seite neu und versuchen Sie es erneut.',
      tooMany: 'Das ist das Limit für heute. Bitte kommen Sie morgen wieder.',
      full: 'Dieser Chat ist lang genug. Starten Sie einen neuen Chat, um weiterzumachen.',
      unavailable: 'Die KI ist gerade nicht verfügbar. Bitte versuchen Sie es später erneut.',
    },
  },
  craCheck: {
    launcher: 'Gilt der CRA für Sie?',
    launcherOpen: 'CRA-Prüfung öffnen',
    hideLauncher: 'Ausblenden',
    title: 'CRA-Prüfung',
    subtitle: 'KI, Antworten aus dem Gesetzestext',
    close: 'CRA-Prüfung schließen',
    restart: 'Neu beginnen',
    stepOf: 'Schritt {n} von 4',
    stepDone: 'fertig',
    stepsLabel: 'Schritte',
    steps: ['E-Mail', 'Produkt', 'Antwort', 'Ihr Problem'],
    you: 'Sie',
    greeting:
      'Hallo. Ich prüfe, ob der Cyber Resilience Act der EU für Ihr Produkt gilt, und nenne die Artikel hinter der Antwort.',
    askEmail:
      'Zuerst Ihre geschäftliche E-Mail. Wir nutzen sie, um auf Ihre Prüfung zurückzukommen und Ihnen zu sagen, wann Within24 bereit ist.',
    askEmailSmall: 'Sie bestätigen die Adresse per E-Mail. Abmeldung jederzeit.',
    emailLabel: 'Geschäftliche E-Mail',
    emailPlaceholder: 'sie@firma.de',
    continue: 'Weiter',
    askProduct:
      'Danke. Beschreiben Sie jetzt Ihr Produkt: was es tut, wer es nutzt und wie es sich verbindet. Ein, zwei Sätze reichen.',
    productLabel: 'Beschreiben Sie Ihr Produkt',
    productPlaceholder: 'Eine WLAN-Kamera mit Handy-App…',
    examples: [
      {
        label: 'Smartes Türschloss',
        text: 'Wir bauen ein smartes Türschloss. Man öffnet es mit unserer Handy-App, und die App spricht über unsere eigene Cloud mit dem Schloss.',
      },
      {
        label: 'SaaS für Projektmanagement',
        text: 'Eine Web-App für Projektmanagement. Kunden nutzen sie im Browser; es gibt nichts zu installieren.',
      },
      {
        label: 'Wir machen eine App',
        text: 'Wir machen eine mobile App, die man aus dem App Store und von Google Play installiert.',
      },
    ],
    answerLabel: 'Ihre Antwort',
    answerPlaceholder: 'Ihre Antwort',
    questionsLeft: 'Ich kann höchstens noch {n} Fragen stellen.',
    send: 'Senden',
    thinking: 'Wird geprüft',
    thinkingSteps: [
      'Lese Anwendungsbereich und Ausnahmen',
      'Vergleiche mit den Kategorien aus Anhang III und IV',
      'Prüfe jeden Artikel am Text',
    ],
    verdicts: {
      in_scope: 'Ja, der CRA gilt',
      out_of_scope: 'Nein, der CRA gilt nicht',
      depends: 'Es kommt darauf an',
      off_topic: 'Diese Prüfung betrifft nur den CRA',
    },
    categories: {
      default: 'Standardkategorie',
      important_class_i: 'Wichtiges Produkt, Klasse I',
      important_class_ii: 'Wichtiges Produkt, Klasse II',
      critical: 'Kritisches Produkt',
    },
    clocks: {
      intro: 'Wird eine Schwachstelle darin aktiv ausgenutzt, melden Sie:',
      lanes: ['Frühwarnung', 'Meldung', 'Abschlussbericht'],
      caption: '24 Std · 72 Std · 14 Tage nach dem Fix',
      link: 'Ihre Termine berechnen',
    },
    copy: 'Antwort kopieren',
    copied: 'Kopiert',
    askPain:
      'Eine letzte Frage. Was ist für Sie gerade das Schwierigste an CRA-Meldungen oder an der Reaktion auf Vorfälle?',
    askPainSmall:
      'Ihre Antwort geht direkt an das Team. Wir bauen als Nächstes, was uns die Leute hier sagen.',
    pains: {
      which_reports: 'Unklar, welche Meldungen wir schulden',
      reports_take_long: 'Die Meldungen zu schreiben dauert zu lange',
      nobody_watches_clock: 'Nachts behält niemand die Frist im Blick',
      wrong_person_woken: 'Nächtliche Alarme wecken die falsche Person',
      customers_ask_cra: 'Kunden fragen uns nach dem CRA',
      other: 'Selbst schreiben',
    },
    painLabel: 'Ihr größtes Problem',
    painPlaceholder: 'In Ihren eigenen Worten',
    thanks:
      'Vielen Dank. Wir lesen jede Antwort. Wenn viele Teams dasselbe Problem nennen, bauen wir dafür zuerst.',
    checkInbox: 'Sehen Sie in Ihr Postfach und bestätigen Sie Ihre Adresse.',
    earlyAccess: 'Kostenlos starten',
    footnote: 'Was Sie hier schreiben, speichern wir, um Within24 zu verbessern.',
    privacy: 'Datenschutzerklärung',
    source: 'Antworten zitieren die Verordnung (EU) 2024/2847. Antworten derzeit auf Englisch.',
    errors: {
      email: 'Das sieht nicht wie eine E-Mail-Adresse aus.',
      robot:
        'Wir konnten nicht bestätigen, dass Sie kein Roboter sind. Laden Sie die Seite neu und versuchen Sie es noch einmal.',
      tooMany:
        'Zu viele Prüfungen aus Ihrem Netz. Bitte versuchen Sie es in einer Stunde noch einmal.',
      expired: 'Diese Prüfung ist abgelaufen. Beginnen Sie neu, um eine neue zu starten.',
      unavailable:
        'Die Prüfung ist gerade nicht verfügbar. Bitte versuchen Sie es in ein paar Minuten noch einmal.',
      network: 'Keine Verbindung. Prüfen Sie Ihr Netz und versuchen Sie es noch einmal.',
    },
  },
  privacy: {
    title: 'Datenschutzerklärung',
    description:
      'Welche personenbezogenen Daten Within24 erhebt, warum, welche Anbieter sie verarbeiten, wie lange wir sie speichern und wie Sie Ihre Rechte nutzen.',
    lastUpdated: 'Zuletzt aktualisiert',
    updatedOn: '25. Dezember 2026',
    translationNote:
      'Dies ist eine Übersetzung. Weicht sie von der englischen Fassung ab, gilt die englische Fassung.',
    intro:
      'Diese Erklärung beschreibt, welche personenbezogenen Daten Within24 auf within24.app erhebt, warum, und was Sie dagegen tun können. Zum Lesen der Website und zur Nutzung des Rechners brauchen wir keine personenbezogenen Daten. Ihre E-Mail erhalten wir nur, wenn Sie eines unserer Formulare senden die CRA-Prüfung nutzen oder die vollständige Analyse des KI-Guides anfordern. Diese Erklärung gilt auch für den Hilfe-Chat und das Aktivitätsprotokoll in unserer Web-App (app.within24.app).',
    sections: [
      {
        heading: 'Wer verantwortlich ist',
        blocks: [
          {
            p: 'Within24 wird von einem privaten Unternehmen mit Sitz in der Europäischen Union betrieben. Das Unternehmen ist Verantwortlicher für die hier beschriebenen personenbezogenen Daten. Bei Fragen zu dieser Erklärung oder zu Ihren Daten schreiben Sie an [hello@within24.app](mailto:hello@within24.app).',
          },
        ],
      },
      {
        heading: 'Was wir erheben und warum',
        blocks: [
          {
            table: {
              head: ['Wo', 'Was wir erhalten', 'Warum'],
              rows: [
                [
                  'Fristenrechner',
                  'Nichts. Er läuft in Ihrem Browser. Die Zeiten, die Sie eingeben, bleiben in der Seitenadresse, damit Sie den Link kopieren können; wir erhalten sie nie.',
                  'Um Ihre Fristen anzuzeigen.',
                ],
                [
                  'Analyse (Umami)',
                  'Seitenaufrufe und anonyme Ereignisse wie „Rechner genutzt“ oder „Plan gewählt“, die verweisende Website, Browser- und Gerätetyp und das Land. Ihre IP-Adresse wird kurz genutzt, um eindeutige Besucher zu zählen und das Land zu schätzen; sie wird nicht in den Analysedaten gespeichert. Keine Cookies.',
                  'Um zu sehen, welche Seiten helfen und für welche Pläne sich Besucher interessieren.',
                ],
                [
                  'Formular für das Incident Kit',
                  'E-Mail (Pflicht). Optional: Unternehmen, Produktart, welche Gesetze gelten.',
                  'Um Ihnen das Kit zu senden, nachdem Sie Ihre E-Mail bestätigt haben.',
                ],
                [
                  'Formular für den frühen Zugang',
                  'E-Mail (Pflicht). Optionale Antworten: was Sie zuerst brauchen, was Sie ausliefern, Unternehmensgröße, Ihr heutiges On-Call-Werkzeug, ob Sie in der EU verkaufen, welche Alarmkanäle Sie brauchen, den gewählten Plan, eine freie Notiz.',
                  'Um Sie einzuladen, wenn das Produkt bereit ist, und um zu lernen, was wir zuerst bauen sollen.',
                ],
                [
                  'CRA-Prüfung (der Chat in der Seitenecke)',
                  'E-Mail (Pflicht), die Produktbeschreibung und Antworten, die Sie eingeben, die Antwort der KI, das Problem, das Sie am Ende nennen, die Seite, auf der Sie sie genutzt haben, und die Uhrzeit.',
                  'Um zu beantworten, ob der CRA für Ihr Produkt gilt, um nach Bestätigung Ihrer Adresse per E-Mail nachzufassen und um zu entscheiden, was wir als Nächstes bauen.',
                ],
                [
                  'KI-Guide (das Feld oben auf der Startseite)',
                  'Das Problem, das Sie beschreiben, die Antwort der KI, die Seite, auf der Sie ihn genutzt haben, und die Uhrzeit. Nur wenn Sie die vollständige Analyse anfordern: Ihre E-Mail und die Analyse, die wir senden.',
                  'Um zu beantworten, ob Within24 zu Ihrem Problem passt, um Ihnen die angeforderte Analyse per E-Mail zu senden und um zu entscheiden, was wir als Nächstes bauen.',
                ],
                [
                  'Chat „Fragen Sie unsere KI“ (die Schaltfläche in der Seitenecke)',
                  'Die Fragen, die Sie eingeben, die Antworten der KI, die Seite, auf der Sie ihn genutzt haben, die Chat-Sprache und die Uhrzeit. Keine E-Mail, kein Name.',
                  'Um Ihre Fragen zu Within24 zu beantworten und zu entscheiden, was wir als Nächstes bauen.',
                ],
                [
                  'Hilfe-Chat in der Web-App (app.within24.app)',
                  'Die E-Mail Ihres Kontos und Ihr Workspace, Ihre Nachrichten, angehängte Bilder (neu gespeichert ohne Standort, Kameradaten und andere Dateiangaben), die Antworten der KI, die Seite, von der Sie schreiben, die Sprache der App und die Uhrzeit.',
                  'Um Ihre Frage zu beantworten, damit das Team behebt, was Sie melden, und per E-Mail antwortet, und um zu entscheiden, was wir als Nächstes bauen.',
                ],
                [
                  'KI bei Vorfällen (Web-App)',
                  'Wenn Sie KI bei Vorfällen nutzen (Alarm-Zusammenfassungen, Entwürfe der Nachbetrachtung, Fragen und Antworten auf dem Vorfall-Board): Der Alarmtext, der Verlauf des Vorfalls und die Notizen Ihres Teams werden an ein KI-Modell (Anthropic) gesendet, das den Text schreibt. Um eine Frage auf dem Board zu beantworten, kann das Modell außerdem andere Vorfälle Ihres Teams (deren Alarme, Verläufe, Notizen und Nachbetrachtungen) nachschlagen und nachsehen, wer Bereitschaft hat. Für Entwürfe der Nachbetrachtung und das Board werden Namen von Personen vorher durch Platzhalter ersetzt. E-Mail-Adressen und Telefonnummern werden nie gesendet.',
                  'Um die Zusammenfassung, den Entwurf der Nachbetrachtung oder die gewünschte Antwort zu schreiben.',
                ],
                [
                  'Aktivitätsprotokoll in der Web-App (app.within24.app)',
                  'Welche Seiten Sie öffnen, was Sie ändern (etwa „Team angelegt“ oder „Opsgenie-Import gestartet“), ob jeder Schritt geklappt hat, wie lange er dauerte und eine kurze Fehlermeldung, mit Ihrem Konto, Workspace und der Uhrzeit. Außerdem Fehler, die Ihr Browser in der App meldet, und ob Alarme an Sie zugestellt wurden. Nie, was Sie eintippen, Ihre API-Schlüssel oder Nachrichtentexte.',
                  'Um Probleme schnell zu finden und zu beheben, Ihnen bei Fehlern zu helfen und zu sehen, wo Menschen hängen bleiben.',
                ],
                [
                  'Woher Ihre Anmeldung kam und die ersten Schritte Ihres Arbeitsbereichs (Web-App)',
                  'Wenn Sie auf „Kostenlos starten“ drücken: die Seite und Schaltfläche, die Sie genutzt haben, die Website, die Sie zu uns geschickt hat, und die Kampagnenparameter in der Adresse (utm, Klick-ID von Google Ads), gespeichert mit Ihrem neuen Arbeitsbereich. Für jeden Arbeitsbereich: wann er jeden Schritt zum ersten Mal gemacht hat (etwa „angemeldet“, „erster Alarm“, „erste Bestätigung“), welche Seiten der App er geöffnet hat und an welchen Tagen. Nie, was Sie eingeben.',
                  'Um zu erfahren, welche Seiten und Anzeigen Menschen bringen, die Within24 wirklich nutzen, und wo neue Teams hängen bleiben.',
                ],
                [
                  'Wie Ihr Arbeitsbereich Within24 nutzt, und Notizen unseres Teams dazu (Web-App)',
                  'Jeden Tag Zahlen für Ihren Arbeitsbereich: geöffnete Seiten, Änderungen, Alarme, Vorfälle, Anrufe und Bestätigungen, Zeit bis zur Bestätigung, Fehler. Um unserem Team zu helfen, liest ein KI-Modell (Anthropic) diese Zahlen zusammen mit Ihren Antworten bei der Einrichtung, der Herkunft Ihrer Anmeldung, Ihren Gesprächen im Hilfe-Chat und, wenn Sie auf unserer Website dieselbe E-Mail genutzt haben, Ihrer CRA-Prüfung, dem KI-Guide und Ihren Antworten zum frühen Zugang, und schreibt eine kurze Notiz für unser Team: wofür Sie gekommen sind, wo Sie hängen geblieben sind und was wir für Sie tun können. Wir speichern die Notiz nicht in unserer Datenbank. Einmal pro Woche gehen die Notizen zu den wenigen Arbeitsbereichen, die am meisten Hilfe brauchen, in den privaten Telegram-Chat unseres Teams, mit der Nummer des Arbeitsbereichs, ohne Ihre E-Mail oder Ihren Namen. Notizen werden nie außerhalb unseres Teams gezeigt und entscheiden nie allein etwas über Sie.',
                  'Um zu sehen, welche Teams Hilfe brauchen, Ihnen zu schreiben, wenn Sie hängen bleiben, und zu entscheiden, was wir als Nächstes bauen.',
                ],
                [
                  'Beide Formulare',
                  'Den Zeitpunkt Ihrer Anmeldung, welches Formular Sie genutzt haben und von welcher Seite Sie kamen, die Version des Einwilligungstextes und ob Sie gelegentliche Neuigkeiten wünschen.',
                  'Um Ihre Einwilligung nachzuweisen und Ihre Wahl zu respektieren.',
                ],
                [
                  'Google Ads (nur wenn Sie Werbe-Cookies erlauben)',
                  'Erst nachdem Sie im Banner „Erlauben“ gedrückt haben: Das Google-Tag setzt Werbe-Cookies und teilt Google die Seiten mit, die Sie sehen, den Anzeigenklick, über den Sie gekommen sind (falls vorhanden), und dass Sie „Kostenlos starten“ gedrückt oder eines unserer Formulare oder die CRA-Prüfung gesendet haben, zusammen mit Ihrer IP-Adresse und Browserdaten. Ihre E-Mail, Ihren Namen oder Ihre Eingaben senden wir nie an Google. Wenn Sie es nicht erlauben, lädt nichts von Google.',
                  'Um zu erfahren, welche Anzeigen Menschen bringen, die sich registrieren oder frühen Zugang anfragen, und kein Geld mehr für Anzeigen auszugeben, die das nicht tun.',
                ],
                [
                  'Bot-Prüfung (Cloudflare Turnstile)',
                  'Ihre IP-Adresse, TLS-Fingerabdruck und Browser-User-Agent, verarbeitet von Cloudflare.',
                  'Um Spam aus den Formularen fernzuhalten.',
                ],
                [
                  'Hosting (Cloudflare Pages)',
                  'Technische Daten jeder Anfrage, etwa IP-Adresse und Browser, verarbeitet von Cloudflare.',
                  'Um die Website auszuliefern und vor Angriffen zu schützen.',
                ],
              ],
            },
          },
          {
            p: 'Wir verkaufen Ihre Daten nicht. Für Werbung nutzen wir sie nur wie in der Zeile „Google Ads“ beschrieben und nur mit Ihrer Einwilligung.',
          },
          {
            p: 'Damit wir schnell reagieren können, erhält unser Team Fehlermeldungen und kurze, von KI geschriebene Zusammenfassungen von Gesprächen mit unseren KI-Chats (Hilfe-Chat, „Fragen Sie unsere KI“, KI-Guide und CRA-Prüfung) in einem privaten Telegram-Chat. Sie enthalten keine Namen, E-Mail-Adressen, Telefonnummern oder Firmennamen.',
          },
        ],
      },
      {
        heading: 'Rechtsgrundlagen',
        blocks: [
          {
            ul: [
              'Formulare und E-Mails: Ihre Einwilligung (Art. 6 Abs. 1 Buchst. a DSGVO), die Sie mit dem Absenden des Formulars und der Bestätigung Ihrer E-Mail geben. Sie können sie jederzeit über den Abmeldelink in jeder E-Mail oder per Nachricht an uns widerrufen.',
              'CRA-Prüfung: Wir verarbeiten, was Sie eingeben, um Ihnen die erbetene Antwort zu geben (Art. 6 Abs. 1 Buchst. b DSGVO). E-Mails nach der Prüfung beruhen auf Ihrer Einwilligung, die Sie mit der Bestätigung Ihrer Adresse geben.',
              'KI-Guide: Wir verarbeiten, was Sie eingeben, und Ihre E-Mail, wenn Sie die vollständige Analyse anfordern, um Ihnen die erbetene Antwort zu geben (Art. 6 Abs. 1 Buchst. b DSGVO). E-Mails zum frühen Zugang beruhen auf Ihrer Einwilligung, die Sie mit der Bestätigung Ihrer Adresse geben.',
              'Chat „Fragen Sie unsere KI“: Wir verarbeiten Ihre Eingaben, um Ihnen die gewünschte Antwort zu geben (Art. 6 Abs. 1 lit. b DSGVO).',
              'Hilfe-Chat in der Web-App: Wir verarbeiten Ihre Nachrichten und Bilder, um Ihnen zu antworten und Sie bei dem Dienst zu unterstützen, den Sie nutzen (Art. 6 Abs. 1 Buchst. b DSGVO).',
              'Aktivitätsprotokoll in der Web-App: unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO) an einem zuverlässigen Dienst und schneller Fehlerbehebung. Sie können jederzeit widersprechen, indem Sie uns schreiben.',
              'Herkunft der Anmeldung und erste Schritte des Arbeitsbereichs: unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO), zu erfahren, welche Seiten und Anzeigen helfen und wo neue Teams hängen bleiben. Sie können jederzeit widersprechen, indem Sie uns schreiben.',
              'Nutzung Ihres Arbeitsbereichs und Notizen unseres Teams: unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO), Kunden zum Erfolg zu verhelfen und zu bauen, was sie brauchen. Sie können jederzeit widersprechen, indem Sie uns schreiben.',
              'Analyse, Bot-Prüfung und Hosting: unser berechtigtes Interesse (Art. 6 Abs. 1 Buchst. f DSGVO), eine sichere Website zu betreiben und zu erfahren, welche Seiten nützlich sind. Wir haben eine Analyse ohne Cookies gewählt, um Ihre Privatsphäre wenig zu belasten.',
              'Google Ads: Ihre Einwilligung (Art. 6 Abs. 1 Buchst. a DSGVO), die Sie mit „Erlauben“ im Banner geben. Sie können sie jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite widerrufen.',
            ],
          },
        ],
      },
      {
        heading: 'Dienstleister',
        blocks: [
          {
            p: 'Diese Anbieter verarbeiten Daten für uns. Google erhält Daten nur, wenn Sie Werbe-Cookies erlauben, und nutzt sie als eigenständig Verantwortlicher nach den [Datenschutzbedingungen für Google Ads](https://business.safety.google/adscontrollerterms/). Sonst erhält niemand die Daten.',
          },
          {
            table: {
              head: ['Anbieter', 'Was er tut', 'Wo', 'Bedingungen'],
              rows: [
                [
                  'Brevo SAS',
                  'Speichert Formularanmeldungen und versendet Bestätigungs-, Kit- und Analyse-E-Mails',
                  'Unternehmen in Frankreich; kann Daten in die USA und nach Indien übermitteln',
                  '[Datenschutzerklärung von Brevo](https://www.brevo.com/legal/privacypolicy/)',
                ],
                [
                  'Cloudflare, Inc.',
                  'Hostet die Website (Pages) und betreibt die Bot-Prüfung (Turnstile)',
                  'Weltweites Netz; Unternehmen in den USA',
                  '[Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/), [Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/)',
                ],
                [
                  'Anthropic, PBC',
                  'Schreibt die Antworten der CRA-Prüfung, des KI-Guides, des Chats „Fragen Sie unsere KI“ und des Hilfe-Chats in der Web-App aus Ihren Eingaben und angehängten Bildern sowie kurze Notizen für unser Team, wie ein Arbeitsbereich Within24 nutzt sowie die Alarm-Zusammenfassungen, Entwürfe der Nachbetrachtung und Board-Antworten der KI bei Vorfällen (KI-Modell)',
                  'Unternehmen in den USA',
                  '[Datenschutzerklärung von Anthropic](https://www.anthropic.com/legal/privacy)',
                ],
                [
                  'Hetzner Online GmbH',
                  'Hostet unseren API-Server und die Datenbank der CRA-Prüfung, des KI-Guides, des Chats „Fragen Sie unsere KI“ und des Hilfe-Chats',
                  'Unternehmen in Deutschland; unser Server steht in der EU (Deutschland oder Finnland)',
                  '[Datenschutzerklärung von Hetzner](https://www.hetzner.com/legal/privacy-policy/)',
                ],
                [
                  'Umami Software, Inc.',
                  'Analyse ohne Cookies',
                  'EU und USA',
                  '[Datenschutzerklärung von Umami](https://umami.is/privacy)',
                ],
                [
                  'Google Ireland Limited',
                  'Misst, welche Anzeigen Registrierungen bringen (Google Ads), nur wenn Sie Werbe-Cookies erlauben',
                  'Unternehmen in Irland; Google kann Daten in den USA verarbeiten',
                  '[Datenschutzerklärung von Google](https://policies.google.com/privacy), [Wie Google Daten von Websites nutzt](https://policies.google.com/technologies/partner-sites)',
                ],
              ],
            },
          },
        ],
      },
      {
        heading: 'Übermittlungen außerhalb der EU',
        blocks: [
          {
            p: 'Einige Anbieter verarbeiten Daten in den USA oder anderswo außerhalb der EU. Cloudflare stützt sich auf das EU-US Data Privacy Framework und ersatzweise auf die Standardvertragsklauseln der Europäischen Kommission. Für Brevo, Anthropic und Umami sind die Garantien in ihren Datenschutzerklärungen und Auftragsverarbeitungsbedingungen beschrieben. Für Google sind die Garantien in seiner Datenschutzerklärung und den Datenschutzbedingungen für Google Ads beschrieben.',
          },
        ],
      },
      {
        heading: 'Wie lange wir Daten speichern',
        blocks: [
          {
            ul: [
              'Bestätigte Anmeldungen: bis Sie sich abmelden oder die Löschung verlangen. Wenn die Liste für den frühen Zugang geschlossen wird, löschen wir Antworten, die wir nicht mehr brauchen.',
              'CRA-Prüfung: Was Sie eingeben, die Antworten und Ihre E-Mail werden 24 Monate nach Ihrer letzten Nutzung der Prüfung gelöscht oder früher, wenn Sie es verlangen.',
              'KI-Guide: Was Sie eingeben und die Antworten werden 24 Monate nach Ihrer Frage gelöscht oder früher, wenn Sie es verlangen.',
              'Hilfe-Chat: Ihre Nachrichten, die Antworten und angehängte Bilder werden 24 Monate nach der letzten Nachricht im Gespräch gelöscht oder früher, wenn Sie es verlangen. Bilder, die Sie nie senden, werden nach einem Tag gelöscht.',
              'Aktivitätsprotokoll: wird nach 7 Tagen gelöscht und sofort, wenn Sie Ihr Konto löschen.',
              'Herkunft der Anmeldung und erste Schritte des Arbeitsbereichs: gespeichert, solange der Arbeitsbereich besteht, und mit ihm gelöscht.',
              'Tägliche Nutzungszahlen Ihres Arbeitsbereichs: gespeichert, solange der Arbeitsbereich besteht, und mit ihm gelöscht. Die KI-Notizen werden nicht in unserer Datenbank gespeichert; die an den Telegram-Chat unseres Teams gesendeten bleiben dort.',
              'Chat „Fragen Sie unsere KI“: Ihre Fragen und die Antworten werden 24 Monate nach Ihrer Frage gelöscht, oder früher, wenn Sie uns darum bitten.',
              'Analyse: als zusammengefasste Statistik gespeichert.',
              'Google Ads: Die Cookies auf dieser Website laufen nach höchstens 90 Tagen ab; Google speichert Werbedaten für die Fristen in den eigenen Bedingungen. Ihre Antwort im Cookie-Banner bleibt 6 Monate in Ihrem Browser, danach fragen wir erneut.',
              'Daten aus Hosting und Bot-Prüfung: von Cloudflare für die Fristen in den eigenen Bedingungen gespeichert.',
            ],
          },
        ],
      },
      {
        heading: 'Ihre Rechte',
        blocks: [
          {
            p: 'Sie können verlangen, dass wir die Daten, die wir über Sie haben, offenlegen, berichtigen, löschen oder exportieren. Sie können auch einer Verarbeitung auf Grundlage unseres berechtigten Interesses widersprechen oder Ihre Einwilligung jederzeit widerrufen. Der Widerruf berührt die Verarbeitung bis dahin nicht.',
          },
          {
            p: 'Schreiben Sie an [hello@within24.app](mailto:hello@within24.app); wir antworten innerhalb eines Monats. Sie können sich auch bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere in dem EU-Land, in dem Sie leben oder arbeiten oder in dem nach Ihrer Ansicht der Verstoß stattfand (Art. 77 DSGVO).',
          },
        ],
      },
      {
        heading: 'Cookies',
        id: 'cookies',
        blocks: [
          {
            p: 'Within24 setzt keine eigenen Cookies. Nur wenn Sie im Banner „Erlauben“ drücken, lädt das Google-Tag und setzt Werbe-Cookies wie _gcl_au, die nach höchstens 90 Tagen ablaufen; Google kann außerdem Cookies auf eigenen Domains setzen, aufgeführt in den [Cookie-Informationen von Google](https://business.safety.google/adscookies/). Wenn Sie sie nicht erlauben, lädt nichts von Google. Sie können Ihre Antwort jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern. Der lokale Speicher Ihres Browsers enthält Ihre Sprache, Ihre Antwort im Banner und geschlossene Hinweise; das erreicht uns nie. Das Analysewerkzeug arbeitet ohne Cookies. Wenn ein Formular lädt, kann die Bot-Prüfung von Cloudflare unbedingt erforderliche Sicherheits-Cookies setzen, wie in der [Cookie-Liste von Cloudflare](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/) beschrieben.',
          },
        ],
      },
      {
        heading: 'Änderungen dieser Erklärung',
        blocks: [
          {
            p: 'Wenn wir ändern, wie wir mit Daten umgehen, aktualisieren wir diese Seite und ihr Datum. Betrifft eine Änderung, worin Sie eingewilligt haben, schreiben wir Ihnen vorher eine E-Mail.',
          },
        ],
      },
    ] as PrivacySection[],
  },
  legal: {
    title: 'Impressum',
    description: 'Wer diese Website betreibt und wie Sie ihn erreichen.',
    operator: 'Betreiber',
    companyGeneral: 'Ein privates Unternehmen mit Sitz in der Europäischen Union',
    countryGeneral: 'Europäische Union',
    country: 'Land',
    email: 'E-Mail',
    emailPending: 'folgt, sobald die Domain eingerichtet ist',
    translationNote:
      'Dies ist eine Übersetzung. Weicht sie von der englischen Fassung ab, gilt die englische Fassung.',
  },
  calculator: {
    deadlineName: '{regime} {stage}',
    formHeading: 'Ihr Vorfall',
    resultHeading: 'Meldefristen',
    events: {
      legend: 'Was ist passiert? Kreuzen Sie jedes zutreffende Ereignis an',
      hint: 'Prüfen Sie diese Kästchen selbst, bevor Sie sich auf das Ergebnis verlassen.',
      labels: {
        'cra.actively_exploited_vulnerability':
          'CRA: aktiv ausgenutzte Schwachstelle in Ihrem Produkt',
        'cra.severe_incident':
          'CRA: schwerwiegender Vorfall, der die Sicherheit Ihres Produkts beeinträchtigt',
        'nis2.significant_incident': 'NIS2: erheblicher Sicherheitsvorfall',
        'gdpr.personal_data_breach': 'DSGVO: Verletzung des Schutzes personenbezogener Daten',
      },
    },
    helper: {
      summary: 'Unsicher, welche Kästchen zutreffen? Beantworten Sie drei Fragen',
      cra: {
        legend:
          'Sind Sie Hersteller eines Produkts mit digitalen Elementen, das in der EU verkauft wird, und ist es betroffen?',
        no: 'Nein',
        vulnerability: 'Ja: Eine Schwachstelle darin wird aktiv ausgenutzt',
        incident: 'Ja: Ein schwerwiegender Vorfall beeinträchtigt seine Sicherheit',
        both: 'Ja: beides',
      },
      nis2: {
        legend:
          'Ist Ihre Organisation eine wesentliche oder wichtige Einrichtung nach NIS2, und ist dies ein erheblicher Sicherheitsvorfall?',
        yes: 'Ja',
        no: 'Nein',
      },
      gdpr: {
        legend:
          'Betrifft der Vorfall eine Verletzung des Schutzes personenbezogener Daten, für die Sie verantwortlich sind?',
        yes: 'Ja',
        no: 'Nein',
      },
      apply: 'Passende Kästchen ankreuzen',
      applied:
        'Kästchen anhand Ihrer Antworten angekreuzt. Prüfen Sie sie, bevor Sie sich auf das Ergebnis verlassen.',
      appliedNone: 'Ihre Antworten passen zu keinem Kästchen. Prüfen Sie sie selbst.',
    },
    aware: {
      label: 'Kenntnis erlangt am',
      readAs: 'Gelesen als {utc}.',
      gap: 'Diese Ortszeit gibt es nicht (die Uhren wurden vorgestellt). Die frühere Lesart wird verwendet: {utc}.',
      ambiguous:
        'Diese Ortszeit kommt zweimal vor (die Uhren wurden zurückgestellt). Die frühere wird verwendet: {utc}.',
      required: 'Geben Sie ein, wann Sie von dem Ereignis Kenntnis erlangt haben.',
      useNow: 'Auf die aktuelle Zeit setzen',
    },
    invalidDate: 'Geben Sie ein vollständiges Datum mit Uhrzeit ein.',
    country: {
      label: 'Meldeland',
      hint: 'In Monaten gezählte Fristen nutzen die Uhr dieses Landes ({zone}).',
    },
    countryNames: {
      AT: 'Österreich',
      BE: 'Belgien',
      BG: 'Bulgarien',
      HR: 'Kroatien',
      CY: 'Zypern',
      CZ: 'Tschechien',
      DK: 'Dänemark',
      EE: 'Estland',
      FI: 'Finnland',
      FR: 'Frankreich',
      DE: 'Deutschland',
      GR: 'Griechenland',
      HU: 'Ungarn',
      IE: 'Irland',
      IT: 'Italien',
      LV: 'Lettland',
      LT: 'Litauen',
      LU: 'Luxemburg',
      MT: 'Malta',
      NL: 'Niederlande',
      PL: 'Polen',
      PT: 'Portugal',
      RO: 'Rumänien',
      SK: 'Slowakei',
      SI: 'Slowenien',
      ES: 'Spanien',
      SE: 'Schweden',
    },
    displayZone: {
      label: 'Zeiten anzeigen in',
      hint: 'Ändert nur die Anzeige der Zeiten, nicht die Fristen.',
    },
    anchors: {
      fix_available_at: {
        label: 'Erste Korrektur oder Abhilfe verfügbar seit (optional)',
        hint: 'Für den CRA-Abschlussbericht. Leer lassen, wenn es noch keine gibt.',
      },
      notification_submitted_at: {
        label: 'Meldung abgegeben am (optional)',
        hint: 'Für den Abschlussbericht. Leer lassen, wenn Sie sie noch nicht abgegeben haben.',
      },
    },
    fixBeforeAware:
      'Die Korrektur liegt vor dem Zeitpunkt Ihrer Kenntniserlangung. Prüfen Sie beide Zeiten: Dieser Fall ist von den Regeln noch nicht abgedeckt.',
    result: {
      exampleCaption: 'Beispiel: Kenntnis erlangt am {time}.',
      liveCaption: 'Kenntnis erlangt am {time}.',
      summary: '{country} (Zeit der Behörde) · Zeiten angezeigt in {zone}',
      change: 'Ändern',
      unverified:
        'Regeln noch nicht anhand des offiziellen Textes geprüft. Prüfen Sie jede Frist an ihrer Quelle, bevor Sie sich darauf verlassen.',
      noEvents: 'Kreuzen Sie mindestens ein Ereignis an, um Fristen zu sehen.',
      noAware: 'Geben Sie ein, wann Sie Kenntnis erlangt haben, um Fristen zu sehen.',
      columns: {
        deadline: 'Frist',
        due: 'Fällig',
        left: 'Verbleibend',
        calendar: 'Kalender',
      },
      dueAuthority: 'Zeit der Behörde ({country}): {time}',
      dueUtc: 'UTC: {time}',
      source: 'Quelle',
      overdueBy: 'Überfällig seit {time}',
      dueIn: 'Fällig in {time}',
      pending: '—',
      waiting: {
        aware_at: 'Wartet auf den Zeitpunkt Ihrer Kenntniserlangung.',
        fix_available_at:
          'Wartet auf eine Korrektur oder Abhilfe. Geben Sie ein, wann die erste verfügbar war, um diese Frist zu berechnen.',
        notification_submitted_at:
          'Wartet auf die Meldung. Geben Sie ein, wann Sie sie abgegeben haben, um diese Frist zu berechnen.',
      },
      downloadOne: '.ics herunterladen',
      downloadOneLabel: 'Frist {deadline} als Kalenderdatei (.ics) herunterladen',
      downloadAll: 'Alle Fristen herunterladen (.ics)',
      copyLink: 'Link zu dieser Berechnung kopieren',
      copied: 'Link kopiert.',
      copyFallback: 'Diesen Link kopieren',
      nowOverdue: '{deadline} ist jetzt überfällig.',
      noscript: 'Der Rechner braucht JavaScript. Die Tabelle zeigt ein Beispiel.',
      linkInvalid: 'Einige Werte im Link konnten nicht gelesen werden und wurden übersprungen.',
      linkOtherRules:
        'Dieser Link wurde mit den Regeln {old} erstellt. Berechnet wird mit den aktuellen Regeln {current}.',
      errors: {
        unsupported_event:
          'Für eines der gewählten Ereignisse gibt es nach diesem Gesetz keine Regeln. Entfernen Sie das Häkchen, um Fristen zu sehen.',
        unknown_reporting_timezone:
          'Die Zeitzone des Meldelandes ist diesem Browser nicht bekannt.',
        notification_submitted_before_aware_at:
          'Die Meldung liegt vor dem Zeitpunkt Ihrer Kenntniserlangung. Prüfen Sie beide Zeiten.',
      },
    },
    timeline: {
      aware: 'Kenntnis',
      now: 'Jetzt',
      later: 'später',
      tick: '+{hours} Std',
      lanes: {
        'cra.actively_exploited_vulnerability': 'CRA · Schwachstelle',
        'cra.severe_incident': 'CRA · schwerer Vorfall',
        'nis2.significant_incident': 'NIS2',
        'gdpr.personal_data_breach': 'DSGVO',
      },
      stages: {
        early_warning: 'Frühwarnung',
        notification: 'Meldung',
        final_report: 'Abschlussbericht',
      },
      waiting: {
        aware_at: 'wartet',
        fix_available_at: 'wartet: Fix',
        notification_submitted_at: 'wartet: Meldung',
      },
    },
    stages: {
      early_warning: 'Frühwarnung',
      notification: 'Meldung',
      final_report: 'Abschlussbericht',
    },
    eventTypes: {
      actively_exploited_vulnerability: 'Aktiv ausgenutzte Schwachstelle',
      severe_incident: 'Schwerwiegender Vorfall',
      significant_incident: 'Erheblicher Sicherheitsvorfall',
      personal_data_breach: 'Verletzung des Schutzes personenbezogener Daten',
    },
    ics: {
      summary: 'Frist: {deadline}',
      due: 'Fällig {reporting} (Zeit der Behörde), {utc}.',
      source: 'Quelle: {url}',
      rules: 'Regeln {version}.',
      disclaimer: 'Regeln noch nicht anhand des offiziellen Textes geprüft.',
    },
  },
};
