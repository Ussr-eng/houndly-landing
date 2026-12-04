import type { OpsgenieStrings } from './types';

export const de: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Opsgenie End of Support',
    faqHeading: 'Fragen',
    relatedHeading: 'Abschied von Opsgenie',
    links: {
      end: 'Opsgenie End of Support: Termine und Optionen',
      import: 'So funktioniert der Opsgenie-Import',
      vs: 'Within24 vs. Opsgenie',
      plan: 'Ein Umzugsplan für eine Woche',
      pricing: 'Preise',
    },
    source: 'Quelle: Atlassian',
    checked: 'Termine geprüft anhand der Ankündigung von Atlassian am {date}.',
    checkedDate: '4. Dezember 2026',
  },
  end: {
    title: 'Opsgenie End of Support: was bis 5. April 2027 zu tun ist',
    description:
      'Opsgenie wird am 5. April 2027 abgeschaltet, nicht umgezogene Daten werden gelöscht. Die Termine, Ihre Optionen und der Umzug in einem Schritt.',
    breadcrumb: 'Opsgenie End of Support',
    heading: 'Opsgenie wird am 5. April 2027 abgeschaltet.',
    headingMuted: 'Ziehen Sie Ihre Bereitschaft vorher um.',
    intro:
      'An diesem Tag schaltet Atlassian Opsgenie ab und löscht alle Daten, die Sie nicht umgezogen haben. Within24 importiert Personen, Teams, Dienstpläne und Eskalationsrichtlinien in einem Schritt, und Sie können das rückgängig machen.',
    perks: ['Import in einem Schritt', 'Ein Preis fürs Team', 'Gehostet in der EU'],
    note: 'Danach in der App auf „Aus Opsgenie importieren“ drücken. Sie brauchen einen Opsgenie-API-Schlüssel.',
    countdown: {
      label: 'Tage, bis Opsgenie abgeschaltet wird',
      date: 'am 5. April 2027',
      over: 'Opsgenie ist abgeschaltet.',
    },
    dates: {
      heading: 'Die Termine',
      rows: [
        {
          date: '4. Juni 2025',
          what: 'End of Sale. Keine neuen Abos und keine Wechsel der Edition. Verlängerungen sind weiter möglich, wenn die Laufzeit vor dem 5. April 2027 endet.',
        },
        {
          date: '5. April 2027',
          what: 'End of Support. Opsgenie wird abgeschaltet, und nicht umgezogene Daten werden gelöscht.',
        },
      ],
      alias:
        'Atlassian nennt den zweiten Termin „End of Support“. Andernorts ist auch vom End of Life (EOL) von Opsgenie die Rede. Gemeint ist derselbe Tag.',
    },
    ways: {
      heading: 'Drei Wege hinaus',
      intro: 'Jedes Opsgenie-Team muss sich vor dem 5. April 2027 für einen entscheiden.',
      cards: [
        {
          title: 'Jira Service Management',
          text: 'Der Weg von Atlassian selbst. Das Migrationswerkzeug übernimmt den größten Teil Ihrer Einrichtung, und Opsgenie bleibt 120 Tage parallel nutzbar. Manche Einrichtungen brauchen Handarbeit. Passt, wenn Ihre Firma ohnehin mit Jira arbeitet.',
        },
        {
          title: 'Ein anderes Bereitschaftstool',
          text: 'Die meisten berechnen jede Person in Bereitschaft, die Rechnung wächst also mit dem Team. Prüfen Sie vor dem Vertrag, wie Ihre Dienstpläne und Eskalationsrichtlinien dorthin kommen.',
        },
        {
          title: 'Within24',
          text: 'Bereitschaft für Teams von 3 bis 20 Personen, ein Preis fürs Team, gehostet in der EU. Importieren Sie Ihre Opsgenie-Einrichtung in einem Schritt und machen Sie es rückgängig, wenn etwas nicht passt.',
        },
      ],
      ours: 2,
    },
    steps: {
      heading: 'Umzug in einem Schritt',
      intro: 'Der Import liest Ihr Opsgenie-Konto einmal und legt alles auf einmal an.',
      items: [
        {
          title: 'Opsgenie-API-Schlüssel einfügen',
          text: 'Ein Schlüssel mit Lesezugriff genügt. Er wird für den Import benutzt und nicht gespeichert.',
        },
        {
          title: 'Zusehen, wie alles herüberkommt',
          text: 'Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen. Schlägt etwas fehl, wird nichts geändert.',
        },
        {
          title: 'Prüfen und testen',
          text: 'Dienstpläne durchsehen, einen Testalarm senden, dann Ihre Alarme auf Within24 umstellen. Doch anders entschieden? Import rückgängig machen.',
        },
      ],
      more: 'So funktioniert der Opsgenie-Import',
    },
    faq: [
      {
        q: 'Kann ich Opsgenie bis April 2027 weiter nutzen?',
        a: 'Ja. Verlängerungen sind möglich, solange die Laufzeit vor dem 5. April 2027 endet. Danach gibt es das Produkt nicht mehr.',
      },
      {
        q: 'Was passiert mit meinen Daten, wenn ich nichts tue?',
        a: 'Atlassian löscht Opsgenie-Daten, die nicht umgezogen wurden, wenn das Produkt am 5. April 2027 abgeschaltet wird.',
      },
      {
        q: 'Muss ich zu Jira Service Management wechseln?',
        a: 'Nein. Es ist der Weg, den Atlassian anbietet, keine Pflicht. Sie können zu jedem Bereitschaftstool wechseln.',
      },
      {
        q: 'Was übernimmt der Import von Within24?',
        a: 'Personen, Teams, Dienstpläne (einer pro Opsgenie-Rotation), Eskalationsrichtlinien und Alarmquellen. Jede Alarmquelle bekommt eine neue Alarm-URL. Heartbeats und Zeitbeschränkungen werden nicht importiert.',
      },
      {
        q: 'Wird mein Opsgenie-API-Schlüssel gespeichert?',
        a: 'Nein. Er wird beim Import benutzt, um Ihr Konto zu lesen, und dann verworfen. Sie können den Schlüssel danach in Opsgenie löschen.',
      },
      {
        q: 'Wie lange dauert ein Umzug?',
        a: 'Der Import selbst dauert meist unter einer Minute. Planen Sie eine Woche: beide Tools parallel laufen lassen, dann einen Nachtalarm mit der echten Person in Bereitschaft testen.',
      },
    ],
  },
  import: {
    title: 'Opsgenie-Einrichtung in einem Schritt zu Within24 holen',
    description:
      'Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen per API-Schlüssel aus Opsgenie holen. Was sich ändert und wie Sie es zurücknehmen.',
    breadcrumb: 'Opsgenie-Import',
    heading: 'Holen Sie Ihre Opsgenie-Einrichtung herüber',
    headingMuted: 'in einem Schritt.',
    intro:
      'API-Schlüssel einfügen, auf „Aus Opsgenie importieren“ drücken, und Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen werden auf einmal angelegt. Wenn etwas nicht passt, machen Sie den Import rückgängig.',
    perks: ['Schlüssel nur zum Lesen', 'Meist unter einer Minute', 'Jederzeit rückgängig'],
    note: 'Der Import ist in der App unter „Import aus Opsgenie“. Nur Inhaber eines Arbeitsbereichs können ihn starten.',
    steps: {
      heading: 'So funktioniert es',
      key: {
        title: 'Einen Lese-Schlüssel in Opsgenie anlegen',
        items: [
          'Öffnen Sie in Opsgenie Settings → API key management.',
          'Legen Sie einen neuen API-Schlüssel mit Read- und Configuration-Zugriff an. Create, Update oder Delete braucht er nicht.',
          'Fügen Sie ihn in Within24 ein und wählen Sie, wo Ihr Konto liegt: EU (app.eu.opsgenie.com) oder US (app.opsgenie.com).',
        ],
        after:
          'Der Schlüssel wird einmal benutzt, um Ihr Konto zu lesen, und dann vergessen. Danach können Sie ihn in Opsgenie löschen.',
      },
      watch: {
        title: 'Zusehen, wie jeder Teil herüberkommt',
        text: 'Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen kommen nacheinander herüber. Meist dauert das unter einer Minute, bei einem großen Konto ein paar Minuten. Schlägt ein Teil fehl, wird nichts geändert, und unser Team erfährt es sofort.',
      },
      check: {
        title: 'Prüfen, was anders übernommen wurde',
        text: 'Opsgenie und Within24 passen nicht eins zu eins. Nach dem Import sehen Sie eine kurze Liste, was sich unterwegs geändert hat, zum Beispiel:',
        columns: ['In Opsgenie', 'In Within24'],
        rows: [
          ['Ein Dienstplan mit mehreren Rotationen', 'Ein Dienstplan pro Rotation'],
          [
            'Bereitschaft nur zu bestimmten Zeiten',
            'Bereitschaft rund um die Uhr; Sie können das ändern',
          ],
          ['„Next“ oder „previous“ in Bereitschaft', 'Wer in dem Moment Bereitschaft hat'],
          ['„Team admins“ in einer Richtlinie', 'Alle Mitglieder des Teams'],
          ['Mehrere Routing-Regeln für ein Team', 'Die Standardregel'],
          ['Eine Integration zu einem anderen Opsgenie-Konto (MSP)', 'Wird nicht importiert'],
          ['Heartbeats', 'Werden nicht importiert; unter Heartbeats neu anlegen'],
        ],
      },
      point: {
        title: 'Alarme auf Within24 umstellen',
        text: 'Jede Alarmquelle bekommt eine neue Alarm-URL. Kopieren Sie sie sofort, denn sie wird nur einmal gezeigt, und fügen Sie sie in Grafana, Sentry, CloudWatch oder was sonst Alarme an Opsgenie geschickt hat ein. Lassen Sie Opsgenie eine Woche weiterlaufen, dann schalten Sie es ab.',
      },
    },
    undo: {
      title: 'Rückgängig, wenn nötig',
      text: '„Import rückgängig machen“ löscht die Personen, Teams, Dienstpläne, Richtlinien und Dienste, die dieser Import angelegt hat. Was vorher in Ihrem Arbeitsbereich war, bleibt. Seitdem etwas in Opsgenie geändert? Lesen Sie es erneut: Nur Neues wird angelegt.',
    },
    faq: [
      {
        q: 'Wird mein API-Schlüssel gespeichert?',
        a: 'Nein. Er wird beim Import benutzt, um Ihr Konto zu lesen, und dann verworfen.',
      },
      {
        q: 'Was, wenn Opsgenie nicht alles lesen lässt?',
        a: 'Sie sehen, welcher Teil fehlte. Wir behalten eine Kopie dessen, was Opsgenie geschickt hat, nie den Schlüssel, 14 Tage lang, um das Problem zu finden.',
      },
      {
        q: 'Bekommen die Leute sofort Alarme?',
        a: 'Ja, per E-Mail, bis sie Telegram verknüpfen. Anrufe gehen an die Nummer aus Opsgenie, wo es eine gab.',
      },
      {
        q: 'Gibt es Grenzen?',
        a: 'Eine Richtlinie behält bis zu 10 Schritte und 5 Wiederholungen, eine Rotation bis zu 100 Personen. Alles Gekürzte steht nach dem Import in der Liste.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs. Opsgenie: Bereitschaft für kleine Teams',
    description:
      'Within24 und Opsgenie im Vergleich für ein Team von 3 bis 20: Dienstpläne, Eskalation, Anrufe, Preis pro Team, EU-Hosting und was uns noch fehlt.',
    breadcrumb: 'Within24 vs. Opsgenie',
    heading: 'Within24 vs. Opsgenie.',
    headingMuted: 'Was ein kleines Team jede Nacht braucht.',
    intro:
      'Opsgenie kann viel und wird am 5. April 2027 abgeschaltet. Within24 macht, was ein kleines Team nachts braucht, zu einem Preis fürs Team. Hier sehen Sie, wo beide sich decken und wo nicht.',
    perks: ['Import aus Opsgenie in einem Schritt', 'Anrufe inklusive', 'Gehostet in der EU'],
    note: 'Lieber erst lesen?',
    table: {
      heading: 'Nebeneinander',
      intro:
        'Was Opsgenie bietet, stammt von den Seiten von Atlassian; was Within24 bietet, ist heute in der App.',
      columns: ['', 'Opsgenie', 'Within24'],
      rows: [
        { what: 'Verfügbar nach dem 5. April 2027', them: 'Nein', us: 'Ja', usWins: true },
        {
          what: 'Dienstpläne und Rotationen',
          them: 'Ja, mit Zeitbeschränkungen',
          us: 'Wöchentliche Pläne, Tausch und Vertretungen, im Kalender bearbeitet',
        },
        {
          what: 'Eskalationsrichtlinien',
          them: 'Ja',
          us: 'Schritte an eine Person, einen Plan oder ein Team, mit Prüfung, was passieren wird',
        },
        {
          what: 'Anrufe',
          them: 'Ja',
          us: 'Ja, in der Sprache der Person, in jedem bezahlten Plan',
        },
        { what: 'SMS', them: 'Ja', us: 'Noch nicht' },
        {
          what: 'Mobile App',
          them: 'Ja',
          us: 'Noch nicht; stattdessen Telegram, Slack und E-Mail',
        },
        { what: 'Heartbeats', them: 'Ja', us: 'Ja' },
        {
          what: 'Integrationen',
          them: 'Viele fertige',
          us: 'Ein Alarm-Webhook für alles, was HTTP sendet',
        },
        {
          what: 'EU-Meldefristen (CRA, NIS2, DSGVO)',
          them: 'Nein',
          us: 'Ja, wenn ein Vorfall gemeldet werden muss',
          usWins: true,
        },
        { what: 'Abrechnung', them: 'Pro Nutzer', us: 'Ein Preis fürs Team', usWins: true },
        {
          what: 'Umzug',
          them: 'Das Werkzeug von Atlassian zieht Sie zu Jira Service Management um',
          us: 'Import aus Opsgenie in einem Schritt, mit Rückgängig',
          usWins: true,
        },
      ],
    },
    pick: {
      them: {
        title: 'Der Weg von Atlassian passt, wenn',
        items: [
          'Ihre Firma ohnehin mit Jira arbeitet und die Bereitschaft dort haben will.',
          'Sie heute SMS, eine mobile App oder Dutzende fertige Integrationen brauchen.',
        ],
      },
      us: {
        title: 'Within24 passt, wenn',
        items: [
          'Sie 3 bis 20 Personen in Bereitschaft sind und eine Rechnung fürs Team wollen.',
          'Ihre Einrichtung in einer Minute umziehen soll, nicht in einem Projekt.',
          'Sie Software in der EU verkaufen und die Fristen nach CRA, NIS2 und DSGVO neben der Alarmierung wollen.',
          'Ihre Daten in der EU bleiben sollen.',
        ],
      },
    },
    faq: [
      {
        q: 'Kann ich Within24 testen, während Opsgenie noch läuft?',
        a: 'Ja. Importieren, Alarme eine Woche an beide Tools schicken und Opsgenie abschalten, wenn sich nichts unterscheidet.',
      },
      {
        q: 'Kommen SMS und eine mobile App?',
        a: 'Sie stehen auf unserer Liste. Sagen Sie uns in der App, wenn Sie sie brauchen, und wir schreiben, sobald sie fertig sind.',
      },
      {
        q: 'Wo liegen meine Daten?',
        a: 'Auf Servern in der EU.',
      },
      {
        q: 'Was kostet es?',
        a: 'Starter deckt bis zu 5 Personen in Bereitschaft für insgesamt 49 € im Monat ab, Team bis zu 20 für 149 €. Sie zahlen nicht pro Person.',
      },
    ],
  },
};
