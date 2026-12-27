import type { OpsgenieStrings } from './types';

export const de: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Opsgenie End of Support',
    toc: 'Auf dieser Seite',
    faqHeading: 'Fragen',
    relatedHeading: 'Mehr zum Abschied von Opsgenie',
    links: {
      end: 'Opsgenie End of Support: Termine und Optionen',
      import: 'So funktioniert der Opsgenie-Import',
      vs: 'Within24 vs. Opsgenie',
      plan: 'Ein Umzugsplan für eine Woche',
      pricing: 'Preise',
    },
    cta: {
      heading: 'Testen Sie den Import mit Ihrem eigenen Konto',
      text: 'Registrieren Sie sich mit Ihrer geschäftlichen E-Mail und öffnen Sie in der App „Import aus Opsgenie“. Den Import können Sie rückgängig machen.',
      price: '49 € im Monat für bis zu 5 Personen, nicht pro Person. Anrufe inklusive.',
      short:
        'Within24 ist Bereitschaft für Teams von 3 bis 20 Personen. Opsgenie-Einrichtung importieren, erster Monat kostenlos.',
      button: 'Kostenlos starten',
    },
    sources: 'Quellen',
  },
  end: {
    title: 'Opsgenie End of Support: was bis 5. April 2027 zu tun ist',
    description:
      'Opsgenie wird am 5. April 2027 abgeschaltet, nicht umgezogene Daten werden gelöscht. Die Termine, was sich ändert, Ihre Optionen und der Umzug.',
    breadcrumb: 'Opsgenie End of Support',
    heading: 'Opsgenie End of Support: was sich am 5. April 2027 ändert',
    ogHighlight: '5. April 2027',
    ogAccent: 'amber',
    lead: 'Atlassian stellt Opsgenie ein. Der Verkauf endete am 4. Juni 2025, und am 5. April 2027 wird das Produkt abgeschaltet und alle nicht umgezogenen Daten werden gelöscht. Was das für ein Bereitschaftsteam bedeutet und wie Sie rechtzeitig umziehen.',
    checked:
      'Zuletzt geprüft am 4. Dezember 2026 anhand der Ankündigung, der Migrationsseite und der Lizenzseite von Atlassian.',
    cta: {
      heading: 'Ziehen Sie mit Ihrer Bereitschaft zu Within24 um',
      text: 'Bereitschaft für Teams von 3 bis 20 Personen, gehostet in der EU. Personen, Dienstpläne und Eskalationsrichtlinien kommen in einem Schritt aus Opsgenie herüber, und Sie können es rückgängig machen.',
    },
    stats: {
      sale: { value: '4. Juni 2025', label: 'End of Sale' },
      support: { value: '5. April 2027', label: 'End of Support' },
      left: { label: 'Tage übrig', over: 'Opsgenie ist abgeschaltet' },
    },
    sections: [
      {
        id: 'announcement',
        heading: 'Was Atlassian angekündigt hat',
        blocks: [
          {
            kind: 'p',
            text: 'Im März 2025 kündigte Atlassian an, Opsgenie nicht mehr zu verkaufen und später abzuschalten. Opsgenie-Kunden sollen Alarmierung und Bereitschaft zu Jira Service Management umziehen, dem Servicedesk-Produkt von Atlassian.',
          },
          {
            kind: 'p',
            text: 'Atlassian nennt den letzten Tag „End of Support“. Andernorts ist auch vom End of Life (EOL) von Opsgenie die Rede. Gemeint ist derselbe Tag: der 5. April 2027.',
          },
        ],
      },
      {
        id: 'end-of-sale',
        heading: 'Was sich am 4. Juni 2025 schon geändert hat',
        blocks: [
          {
            kind: 'list',
            items: [
              'Neue Kunden können Opsgenie nicht mehr kaufen.',
              'Bestehende Kunden können ihre Edition nicht mehr wechseln.',
              'Verlängerungen sind weiter möglich, solange die Laufzeit vor dem 5. April 2027 endet.',
            ],
          },
        ],
      },
      {
        id: 'end-of-support',
        heading: 'Was am 5. April 2027 passiert',
        blocks: [
          {
            kind: 'list',
            items: [
              'Der Zugang zu Opsgenie wird abgeschaltet. Niemand kann sich mehr anmelden, das Produkt ist nicht mehr verfügbar.',
              'Alle nicht umgezogenen Daten in Opsgenie werden gelöscht: Nutzer, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmverlauf.',
              'Jedes Monitoring-Tool, das noch Alarme an eine Opsgenie-Integration schickt, braucht vorher ein neues Ziel, sonst erreichen diese Alarme niemanden.',
            ],
          },
          {
            kind: 'note',
            text: 'Wer bis März 2027 wartet, hat kaum Zeit für einen Parallelbetrieb und einen Test in der Nacht. Der Umzug selbst passt in eine Woche, es gibt also keinen Grund, es knapp werden zu lassen.',
          },
        ],
      },
      {
        id: 'options',
        heading: 'Ihre drei Optionen',
        blocks: [
          {
            kind: 'cards',
            ours: 2,
            cards: [
              {
                title: 'Jira Service Management',
                text: 'Der Weg von Atlassian. Ein Migrationswerkzeug übernimmt den Großteil Ihrer Einrichtung, und Opsgenie bleibt 120 Tage parallel nutzbar. Passt, wenn Ihre Firma ohnehin mit Jira arbeitet.',
              },
              {
                title: 'Ein anderes Bereitschaftstool',
                text: 'Die meisten berechnen jede Person in Bereitschaft, die Rechnung wächst also mit dem Team. Prüfen Sie vor dem Vertrag, wie Dienstpläne und Eskalationsrichtlinien dorthin kommen.',
              },
              {
                title: 'Within24',
                text: 'Bereitschaft für Teams von 3 bis 20 Personen, ein Preis fürs Team, gehostet in der EU. Ihre Opsgenie-Einrichtung kommt in einem Schritt herüber, und Sie können es rückgängig machen.',
              },
            ],
          },
        ],
      },
      {
        id: 'jsm',
        heading: 'Umzug zu Jira Service Management',
        blocks: [
          { kind: 'p', text: 'Das sagt Atlassian über den eigenen Umzugsweg:' },
          {
            kind: 'list',
            items: [
              'Ein automatisches Migrationswerkzeug im Produkt übernimmt Dienstpläne, Eskalationsrichtlinien und Incident-Abläufe.',
              'Atlassian synchronisiert den Großteil Ihrer Opsgenie-Daten und -Einstellungen an einem Datum, das Sie wählen.',
              'Je nach Einrichtung müssen Sie einige Schritte von Hand erledigen.',
              'Opsgenie bleibt während der Einrichtung 120 Tage parallel nutzbar.',
              'Vor dem Umzug Ihrer eigenen Daten können Sie den Ablauf 14 Tage lang als Demo testen.',
            ],
          },
          {
            kind: 'p',
            text: 'Jira Service Management ist ein Servicedesk mit eingebauter Bereitschaft. Es passt zu Teams, die schon in Jira arbeiten und Incidents neben ihren Tickets wollen. Wenn Sie Opsgenie nur genutzt haben, um die richtige Person zu wecken, vergleichen Sie es zuerst mit einem einfacheren Bereitschaftstool.',
          },
        ],
      },
      {
        id: 'other-tool',
        heading: 'Umzug zu einem anderen Tool: was Sie prüfen sollten',
        blocks: [
          {
            kind: 'list',
            items: [
              'Dienstpläne: Bildet es Ihre Rotationen, Übergabezeiten, Zeitzonen und Vertretungen ab? Gibt es Bereitschaft nur zu bestimmten Zeiten?',
              'Eskalation: wie viele Schritte, wer ein Ziel sein kann (Person, Plan, Team) und was die Eskalation stoppt.',
              'Kanäle: Anrufe, SMS, mobile App, Chat. Prüfen Sie, was im Preis enthalten ist und was extra kostet.',
              'Integrationen: Jedes Tool, das heute Alarme schickt, braucht eine neue URL oder einen Connector.',
              'Datenumzug: Gibt es einen Import aus Opsgenie, oder bauen Sie Dienstpläne von Hand nach?',
              'Preis: pro Person in Bereitschaft oder pro Team, und was mit der Rechnung passiert, wenn das Team wächst.',
              'Hosting: wo Alarme, Telefonnummern und der Incident-Verlauf gespeichert werden.',
            ],
          },
        ],
      },
      {
        id: 'within24',
        heading: 'Umzug zu Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 liest Ihr Opsgenie-Konto mit einem API-Schlüssel nur zum Lesen und legt Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen in einem Schritt an. Danach sehen Sie eine kurze Liste, was anders übernommen wurde, und können den ganzen Import rückgängig machen.',
          },
          {
            kind: 'list',
            ordered: true,
            items: [
              'In Opsgenie einen API-Schlüssel nur zum Lesen anlegen und in Within24 einfügen.',
              'Importierte Dienstpläne und Richtlinien prüfen und einen Testalarm senden.',
              'Alarme auf die neuen Alarm-URLs umstellen, beide Tools eine Woche laufen lassen, dann Opsgenie abschalten.',
            ],
          },
          {
            kind: 'links',
            links: [
              { label: 'So funktioniert der Opsgenie-Import', href: '/opsgenie-import/' },
              { label: 'Within24 vs. Opsgenie', href: '/opsgenie-vs-within24/' },
            ],
          },
        ],
      },
      {
        id: 'timeline',
        heading: 'Ein Zeitplan für den Wechsel',
        blocks: [
          {
            kind: 'table',
            columns: ['Wann', 'Was zu tun ist'],
            rows: [
              [
                'Tag 1',
                'Auflisten, was Opsgenie für Sie tut: Dienstpläne, Eskalationsrichtlinien, Integrationen, die Kanäle jeder Person, Heartbeats.',
              ],
              ['Tag 1', 'Das neue Tool wählen und die Einrichtung dorthin übernehmen.'],
              [
                'Tag 2 bis 7',
                'Jeden Alarm an beide Tools schicken. Vergleichen, was ankommt, wie schnell und wer geweckt wird.',
              ],
              [
                'Eine Nacht',
                'Einen Testalarm mit der echten Person in Bereitschaft auslösen und an die zweite Person eskalieren lassen.',
              ],
              [
                'Nach einer ruhigen Woche',
                'Opsgenie-Integrationen entfernen und die Verlängerung kündigen.',
              ],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich Opsgenie bis April 2027 weiter nutzen?',
        a: 'Ja. Verlängerungen sind möglich, solange die Laufzeit vor dem 5. April 2027 endet. Danach gibt es das Produkt nicht mehr.',
      },
      {
        q: 'Was passiert mit meinen Daten, wenn ich nichts tue?',
        a: 'Atlassian löscht nicht umgezogene Opsgenie-Daten, wenn das Produkt am 5. April 2027 abgeschaltet wird.',
      },
      {
        q: 'Muss ich zu Jira Service Management wechseln?',
        a: 'Nein. Es ist der Weg, den Atlassian anbietet, keine Pflicht. Sie können zu jedem Bereitschaftstool wechseln.',
      },
      {
        q: 'Speichert Within24 meinen Opsgenie-API-Schlüssel?',
        a: 'Nein. Er wird beim Import benutzt, um Ihr Konto zu lesen, und dann verworfen. Danach können Sie ihn in Opsgenie löschen.',
      },
    ],
  },
  import: {
    title: 'Opsgenie-Einrichtung in Within24 importieren: so geht es',
    description:
      'Schritt für Schritt: ein Opsgenie-API-Schlüssel nur zum Lesen, was importiert wird, was sich ändert, neue Alarm-URLs und das Zurücknehmen.',
    breadcrumb: 'Opsgenie-Import',
    heading: 'So importieren Sie Ihre Opsgenie-Einrichtung in Within24',
    ogHighlight: 'in Within24',
    lead: 'Der Import liest Ihr Opsgenie-Konto einmal und legt Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen in einem Schritt an. Meist dauert das unter einer Minute, und Sie können es rückgängig machen.',
    checked: 'Zuletzt geprüft am 27. Dezember 2026 anhand der aktuellen Version der App.',
    sections: [
      {
        id: 'before',
        heading: 'Was Sie brauchen',
        blocks: [
          {
            kind: 'cards',
            cards: [
              {
                title: 'Einen Within24-Arbeitsbereich',
                text: 'Nur Inhaber des Arbeitsbereichs können den Import starten.',
              },
              {
                title: 'Einen Opsgenie-API-Schlüssel',
                text: 'Mit Read- und Configuration-Zugriff. Create, Update oder Delete braucht er nicht.',
              },
              {
                title: 'Ihre Opsgenie-Region',
                text: 'EU (app.eu.opsgenie.com) oder US (app.opsgenie.com).',
              },
            ],
          },
        ],
      },
      {
        id: 'key',
        heading: 'Schritt 1. Einen Lese-Schlüssel in Opsgenie anlegen',
        blocks: [
          {
            kind: 'list',
            ordered: true,
            items: [
              'Öffnen Sie in Opsgenie Settings → API key management.',
              'Legen Sie einen neuen API-Schlüssel mit Read- und Configuration-Zugriff an.',
              'Kopieren Sie ihn. Öffnen Sie in Within24 „Import aus Opsgenie“, fügen Sie ihn ein und wählen Sie die Region.',
            ],
          },
          {
            kind: 'note',
            text: 'Der Schlüssel wird einmal benutzt, um Ihr Konto zu lesen, und dann vergessen. Wir speichern ihn nicht. Danach können Sie ihn in Opsgenie löschen.',
          },
        ],
      },
      {
        id: 'run',
        heading: 'Schritt 2. Den Import starten',
        blocks: [
          {
            kind: 'p',
            text: 'Drücken Sie „Aus Opsgenie importieren“. Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen kommen nacheinander herüber, und Sie sehen jeden Schritt fertig werden. Ein großes Konto kann ein paar Minuten dauern; lassen Sie die Seite offen.',
          },
          {
            kind: 'p',
            text: 'Schlägt ein Schritt fehl, wird in Within24 nichts geändert. Unser Team erfährt es sofort, und wir behalten 14 Tage lang eine Kopie dessen, was Opsgenie geschickt hat, nie den Schlüssel, um das Problem zu finden.',
          },
        ],
      },
      {
        id: 'what',
        heading: 'Was importiert wird',
        blocks: [
          {
            kind: 'table',
            columns: ['In Opsgenie', 'In Within24', 'Hinweise'],
            rows: [
              [
                'Nutzer',
                'Personen',
                'Gesperrte Nutzer und Nutzer ohne E-Mail-Adresse bleiben außen vor. Eine unbekannte Zeitzone wird UTC.',
              ],
              ['Teams', 'Teams', 'Mit ihren Mitgliedern.'],
              [
                'Dienstpläne',
                'Dienstpläne',
                'Mit ihren Rotationen und Zeiten, bis zu 6 Rotationen pro Dienstplan. Ausgeschaltete Pläne und beendete Rotationen bleiben außen vor.',
              ],
              [
                'Vertretungen',
                'Vertretungen',
                'Nur Vertretungen für eine Person, für den ganzen Dienstplan und kürzer als ein Jahr.',
              ],
              [
                'Eskalationsrichtlinien',
                'Eskalationsrichtlinien',
                'Bis zu 10 Schritte und 5 Wiederholungen. Eine Wartezeit über einen Tag wird zu 24 Stunden.',
              ],
              [
                'Integrationen',
                'Alarmquellen (Dienste)',
                'Jede bekommt eine neue Alarm-URL, die einmal gezeigt wird.',
              ],
              ['Heartbeats', 'Nicht importiert', 'Unter Heartbeats neu anlegen.'],
            ],
          },
        ],
      },
      {
        id: 'differences',
        heading: 'Was anders übernommen wird',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie und Within24 passen nicht eins zu eins. Nach dem Import sehen Sie eine Liste von allem, was sich unterwegs geändert hat. Die häufigsten Fälle:',
          },
          {
            kind: 'table',
            columns: ['In Opsgenie', 'In Within24'],
            rows: [
              [
                'Ein Dienstplan mit mehreren Rotationen',
                'Ein Dienstplan mit denselben Rotationen. Wo sich zwei überschneiden, hat nur eine Person Bereitschaft',
              ],
              [
                'Bereitschaft nur zu bestimmten Zeiten',
                'Bleibt erhalten. Nicht lesbare Zeiten werden zu rund um die Uhr',
              ],
              ['„Next“ oder „previous“ in Bereitschaft', 'Wer in dem Moment Bereitschaft hat'],
              ['„Team admins“ in einer Richtlinie', 'Alle Mitglieder des Teams'],
              ['Schritte „if not closed“', 'Enden mit der Bestätigung, wie „if not acknowledged“'],
              ['Mehrere Routing-Regeln für ein Team', 'Die Standardregel'],
              ['Eine Integration zu einem anderen Opsgenie-Konto (MSP)', 'Wird nicht importiert'],
            ],
          },
        ],
      },
      {
        id: 'alerts',
        heading: 'Schritt 3. Alarme auf Within24 umstellen',
        blocks: [
          {
            kind: 'p',
            text: 'Jede Alarmquelle bekommt eine neue Alarm-URL. Kopieren Sie sie sofort, denn sie wird nur einmal gezeigt, und fügen Sie sie in Grafana, Sentry, CloudWatch oder was sonst Alarme an Opsgenie geschickt hat ein. Eine verloren? Dienste → Neue Alarm-URL erzeugt eine neue.',
          },
          {
            kind: 'p',
            text: 'Importierte Personen bekommen Alarme per E-Mail, bis sie Telegram in ihrem Profil verknüpfen. Anrufe gehen an die Nummer aus Opsgenie, wo es eine gab.',
          },
        ],
      },
      {
        id: 'parallel',
        heading: 'Schritt 4. Beide eine Woche laufen lassen',
        blocks: [
          {
            kind: 'p',
            text: 'Lassen Sie Opsgenie weiterlaufen und schicken Sie jeden Alarm an beide Tools. Vergleichen Sie, was ankommt und wer geweckt wird. Lösen Sie nachts einen Testalarm mit der echten Person in Bereitschaft aus und lassen Sie ihn an die zweite Person eskalieren. Schalten Sie Opsgenie nach einer ruhigen Woche ab.',
          },
        ],
      },
      {
        id: 'undo',
        heading: 'Rückgängig machen und erneut importieren',
        blocks: [
          {
            kind: 'p',
            text: '„Import rückgängig machen“ löscht die Personen, Teams, Dienstpläne, Richtlinien und Dienste, die dieser Import angelegt hat. Was vorher in Ihrem Arbeitsbereich war, bleibt. Wird etwas aus dem Import schon benutzt, zum Beispiel ein Dienst mit Vorfällen, wird nichts gelöscht, und Sie sehen, was Sie zuerst ändern müssen.',
          },
          {
            kind: 'p',
            text: 'Seitdem etwas in Opsgenie geändert? Drücken Sie „Opsgenie erneut lesen“: Nur Neues wird angelegt.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Wird mein API-Schlüssel gespeichert?',
        a: 'Nein. Er wird beim Import benutzt, um Ihr Konto zu lesen, und dann verworfen.',
      },
      {
        q: 'Kann ich in einen Arbeitsbereich importieren, in dem schon Personen sind?',
        a: 'Ja. Bestehende Personen und Teams bleiben. Rückgängig entfernt nur, was dieser Import angelegt hat.',
      },
      {
        q: 'Was, wenn Opsgenie nicht alles lesen lässt?',
        a: 'Sie sehen, welcher Teil fehlte. Prüfen Sie die Zugriffsrechte des Schlüssels und lesen Sie Opsgenie erneut.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs. Opsgenie: Bereitschaft zum Preis pro Team',
    description:
      'Ein ehrlicher Vergleich für 3 bis 20 Personen: Dienstpläne, Eskalation, Anrufe, Integrationen, Preis pro Team, EU-Hosting und was uns noch fehlt.',
    breadcrumb: 'Within24 vs. Opsgenie',
    heading: 'Within24 vs. Opsgenie: ein ehrlicher Vergleich',
    lead: 'Opsgenie kann viel und wird am 5. April 2027 abgeschaltet. Within24 macht, was ein Team von 3 bis 20 Personen jede Nacht braucht, zu einem Preis fürs Team. Wo beide sich decken, wo nicht und was uns noch fehlt.',
    checked:
      'Zuletzt geprüft am 4. Dezember 2026. Angaben zu Opsgenie stammen von den Seiten von Atlassian, Angaben zu Within24 beschreiben die App heute.',
    sections: [
      {
        id: 'short',
        heading: 'Die kurze Antwort',
        blocks: [
          {
            kind: 'cards',
            ours: 1,
            cards: [
              {
                title: 'Der Weg von Atlassian passt, wenn',
                text: 'Ihre Firma ohnehin mit Jira arbeitet und die Bereitschaft dort haben will, oder Sie heute SMS, eine mobile App oder Dutzende fertige Integrationen brauchen.',
              },
              {
                title: 'Within24 passt, wenn',
                text: 'Sie 3 bis 20 Personen in Bereitschaft sind, eine Rechnung fürs Team wollen, die Einrichtung in einer Minute umziehen und Ihre Daten in der EU behalten wollen.',
              },
            ],
          },
        ],
      },
      {
        id: 'table',
        heading: 'Nebeneinander',
        blocks: [
          {
            kind: 'table',
            columns: ['', 'Opsgenie', 'Within24'],
            win: [2],
            rows: [
              ['Verfügbar nach dem 5. April 2027', 'Nein', 'Ja'],
              [
                'Dienstpläne und Rotationen',
                'Ja, mit Zeitbeschränkungen',
                'Rotationen mit festen Zeiten, Tausch und Vertretungen, im Kalender bearbeitet',
              ],
              [
                'Eskalationsrichtlinien',
                'Ja',
                'Schritte an eine Person, einen Plan oder ein Team, mit Prüfung, was passieren wird',
              ],
              ['Anrufe', 'Ja', 'Ja, in der Sprache der Person, in jedem bezahlten Plan'],
              ['SMS', 'Ja', 'Noch nicht'],
              ['Mobile App', 'Ja', 'Noch nicht; stattdessen Telegram, Slack und E-Mail'],
              ['Heartbeats', 'Ja', 'Ja'],
              [
                'Integrationen',
                'Viele fertige',
                'Anleitungen für die gängigen Monitoring-Tools, ein Webhook für alles andere, Tickets in Jira und Linear',
              ],
              [
                'EU-Meldefristen (CRA, NIS2, DSGVO)',
                'Nein',
                'Ja, wenn ein Vorfall gemeldet werden muss',
              ],
              ['Abrechnung', 'Pro Responder-Nutzer', 'Ein Preis fürs Team'],
              [
                'Umzug',
                'Das Werkzeug von Atlassian zieht Sie zu Jira Service Management um',
                'Import aus Opsgenie in einem Schritt, mit Rückgängig',
              ],
            ],
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Dienstpläne und Eskalation',
        blocks: [
          {
            kind: 'p',
            text: 'Beide Tools decken die Grundlagen ab: eine wöchentliche Rotation, Vertretungen, wenn jemand weg ist, und Eskalation an eine zweite Person, wenn niemand antwortet.',
          },
          {
            kind: 'p',
            text: 'Beide können eine Rotation auf bestimmte Zeiten begrenzen und mehrere Rotationen in einem Dienstplan kombinieren, in Within24 bis zu sechs. Within24 zeigt außerdem Lücken, bevor die Nacht kommt. Übergaben verschieben Sie per Drag-and-drop im Kalender, und vor dem Speichern einer Richtlinie prüfen Sie, wer zu einem beliebigen Zeitpunkt geweckt würde.',
          },
        ],
      },
      {
        id: 'channels',
        heading: 'Wie Personen geweckt werden',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie bietet Anrufe, SMS, E-Mail und eine mobile App. Within24 ruft die Person in ihrer Sprache an und schreibt per Telegram, Slack und E-Mail. Die Eskalation endet, sobald jemand auf „Ich übernehme“ drückt.',
          },
          {
            kind: 'p',
            text: 'SMS und eine mobile App haben wir noch nicht. Wenn Ihr Team darauf angewiesen ist, sagen Sie es uns in der App: Das entscheidet, was wir als Nächstes bauen.',
          },
        ],
      },
      {
        id: 'integrations',
        heading: 'Integrationen',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie hat viele fertige Integrationen. Within24 hat weniger: Es versteht Alarme von Grafana, Prometheus Alertmanager, Zabbix, Sentry, Datadog, Amazon CloudWatch und Uptime Kuma; alles andere kann JSON an die Alarm-URL senden. Wiederholte Alarme werden zu einem Vorfall zusammengefasst. Vorfälle können in Slack und Microsoft Teams erscheinen und Tickets in Jira oder Linear anlegen.',
          },
        ],
      },
      {
        id: 'price',
        heading: 'Preis',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie berechnet pro Responder-Nutzer, die Rechnung wächst also mit jeder Person im Plan. Within24 berechnet pro Team: Starter deckt bis zu 5 Personen in Bereitschaft für insgesamt 49 € im Monat ab, Team bis zu 20 für 149 €. Anrufe sind inklusive.',
          },
          { kind: 'links', links: [{ label: 'Pläne vergleichen', href: '/pricing/' }] },
        ],
      },
      {
        id: 'reporting',
        heading: 'EU-Meldefristen',
        blocks: [
          {
            kind: 'p',
            text: 'Wenn Sie Software oder Geräte in der EU verkaufen, müssen manche Vorfälle innerhalb von Stunden an Behörden gemeldet werden, nach dem Cyber Resilience Act, NIS2 oder der DSGVO. In Within24 markieren Sie einen Vorfall als meldepflichtig, und die Fristen laufen neben der Alarmierung. Opsgenie hat nichts Vergleichbares.',
          },
          { kind: 'links', links: [{ label: 'Meldefristen berechnen', href: '/deadlines/' }] },
        ],
      },
      {
        id: 'moving',
        heading: 'Umzug von Opsgenie',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 importiert Personen, Teams, Dienstpläne, Eskalationsrichtlinien und Alarmquellen in einem Schritt mit einem Lese-Schlüssel. Danach sehen Sie, was anders übernommen wurde, und können es rückgängig machen.',
          },
          {
            kind: 'links',
            links: [{ label: 'So funktioniert der Opsgenie-Import', href: '/opsgenie-import/' }],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich Within24 testen, während Opsgenie noch läuft?',
        a: 'Ja. Importieren, Alarme eine Woche an beide Tools schicken und Opsgenie abschalten, wenn sich nichts unterscheidet.',
      },
      {
        q: 'Wo liegen meine Daten?',
        a: 'Auf Servern in der EU.',
      },
      {
        q: 'Passt Within24 für Teams mit mehr als 20 Personen?',
        a: 'Die Pläne decken bis zu 20 Personen in Bereitschaft ab. Schreiben Sie uns, wenn Sie größer sind.',
      },
    ],
  },
};
