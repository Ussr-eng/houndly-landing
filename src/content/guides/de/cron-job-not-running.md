---
title: 'Cronjob läuft nicht: 8 Ursachen und wie Sie sie prüfen'
description: 'Checkliste für einen Cronjob, der nicht startet oder still scheitert, mit dem Befehl zu jeder Ursache und einem Weg, vom nächsten Ausfall zu erfahren.'
slug: cron-job-not-running
locale: de
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'crontab(5): tables for driving cron'
    url: https://manpages.debian.org/bookworm/cron/crontab.5.en.html
    publisher: Other
related: [grafana-telegram-alerts, incident-postmortem-template, escalation-policy]
summary:
  - 'Ein Cronjob scheitert auf zwei Arten: cron startet ihn nie, oder cron startet ihn und er bricht ab, ohne dass es jemand erfährt.'
  - 'Die meisten stillen Ausfälle kommen aus der Umgebung: cron führt Befehle mit /bin/sh und ohne Ihr Shell-Profil aus.'
  - 'Eine Heartbeat-Prüfung meldet einem Menschen, dass ein Job sich nicht gemeldet hat, in derselben Stunde statt in der nächsten Woche.'
---

Ein Cronjob scheitert auf zwei Arten: cron startet ihn nie, oder cron startet ihn und er bricht ab, ohne dass es jemand erfährt. Gehen Sie die Liste der Reihe nach durch. Jeder Schritt dauert eine Minute.

## cron startet den Job nie

1. **cron selbst läuft nicht.** Prüfen Sie mit `systemctl status cron` (auf Systemen der Red-Hat-Familie heißt der Dienst `crond`).
2. **Der Job steht in der crontab eines anderen Benutzers.** `crontab -l` zeigt nur Ihre eigene. Prüfen Sie mit `sudo crontab -l -u <user>` und sehen Sie in `/etc/crontab` und `/etc/cron.d/` nach.
3. **Der Zeile in einer System-crontab fehlt das Benutzerfeld.** Zeilen in `/etc/crontab` und `/etc/cron.d/` brauchen einen Benutzernamen zwischen den fünf Zeitfeldern und dem Befehl. Zeilen in einer persönlichen crontab dürfen keinen haben.
4. **Der Zeitplan bedeutet etwas anderes.** Sind Tag des Monats und Wochentag beide gesetzt, läuft der Job, wenn eines von beiden passt, nicht beide. `30 4 1,15 * 5` läuft am 1., am 15. und jeden Freitag. Prüfen Sie mit `date` auch die Zeitzone des Servers.

Ob cron es überhaupt versucht hat, zeigt sein Protokoll: `grep CRON /var/log/syslog` oder `journalctl -u cron`.

## cron startet den Job, und er scheitert

5. **Die Umgebung ist nicht die Ihrer Shell.** cron führt den Befehl mit `/bin/sh` und einer knappen Umgebung aus. Ihre `.bashrc`, Ihre Ergänzungen zu `PATH` und Ihre exportierten Variablen fehlen. Verwenden Sie vollständige Pfade zu Programmen oder setzen Sie `PATH` am Anfang der crontab.
6. **Ein Prozentzeichen im Befehl.** cron macht aus einem nicht maskierten `%` einen Zeilenumbruch und übergibt alles danach als Eingabe an den Befehl. `date +%F` muss in einer crontab `date +\%F` heißen.
7. **Relative Pfade.** Der Job startet im Home-Verzeichnis des Benutzers, nicht dort, wo das Skript liegt. Beginnen Sie das Skript mit `cd` an den richtigen Ort.
8. **Rechte.** Das Skript ist nicht ausführbar, oder der Benutzer, unter dem cron es startet, darf eine benötigte Datei nicht lesen.

Um den Fehler zu sehen, leiten Sie die Ausgabe dorthin, wo Sie sie lesen können:

```
*/5 * * * * /opt/app/backup.sh >> /var/log/backup.log 2>&1
```

cron schickt die Ausgabe außerdem per Mail an den Besitzer der crontab oder an die Adresse in `MAILTO`, wenn die Maschine Mail versenden kann. Auf vielen Cloud-Servern kann sie das nicht.

## Vom nächsten Ausfall in derselben Stunde erfahren

Eine Logdatei sagt Ihnen erst dann, warum ein Job gescheitert ist, wenn Sie nachsehen. Meist erfährt man es von einem Kunden, der nach dem Bericht von letzter Nacht fragt.

Eine Heartbeat-Prüfung dreht das um. Der Job ruft jedes Mal eine Adresse auf, wenn er fertig ist. Kommt der Aufruf nicht rechtzeitig, erfährt es ein Mensch.

```
0 3 * * * /opt/app/backup.sh && curl -fsS <Ihre Heartbeat-URL>
```

Öffnen Sie in Within24 **Heartbeats**, klicken Sie auf **Neuer Heartbeat** und geben Sie an, wie oft der Job läuft und wie lange gewartet wird, bevor Alarm geschlagen wird. Sie bekommen die URL für den Aufruf. Meldet sich das Backup nicht, bekommt die Person in Bereitschaft eine Telegram-Nachricht mit einer Schaltfläche zum Übernehmen und einen Anruf, wenn sie nicht reagiert. Wer diese Person ist und wer danach kommt, steht in Ihrer [Eskalationsrichtlinie](/guides/escalation-policy/).

Der [Free-Tarif](/pricing/) enthält 5 Heartbeat-Prüfungen. Mehr über [Bereitschaft in Within24](/on-call/).
