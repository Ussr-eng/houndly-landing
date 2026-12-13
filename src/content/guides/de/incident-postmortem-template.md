---
title: 'Postmortem-Vorlage für Vorfälle zum Kopieren'
description: 'Eine kurze Postmortem-Vorlage ohne Schuldzuweisung mit den Abschnitten, auf die es ankommt, vier Regeln und dem Teil, den die meisten Teams auslassen.'
slug: incident-postmortem-template
locale: de
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Site Reliability Engineering: Postmortem Culture: Learning from Failure'
    url: https://sre.google/sre-book/postmortem-culture/
    publisher: Other
  - title: 'Site Reliability Engineering: Example Postmortem'
    url: https://sre.google/sre-book/example-postmortem/
    publisher: Other
related: [escalation-policy, cron-job-not-running, on-call-rotation-small-team]
summary:
  - 'Ein Postmortem hält fest, was ein Vorfall für die Nutzer bedeutete, was Sie getan haben, warum er passierte und was sich ändert.'
  - 'Schreiben Sie es innerhalb weniger Tage und bleiben Sie bei zwei Seiten.'
  - 'Beschreiben Sie Systeme und Entscheidungen, nicht Personen, und geben Sie jeder Maßnahme einen Verantwortlichen und ein Datum.'
---

Ein Postmortem ist die schriftliche Aufzeichnung eines Vorfalls: was er für die Nutzer bedeutete, was Sie getan haben, warum er passierte und was sich ändert. Schreiben Sie eines nach jedem Ausfall, den Nutzer bemerkt haben, nach jedem Datenverlust, nach jedem Vorfall, dessen Behebung zu lange dauerte, und nach jedem Vorfall, den Ihr Monitoring übersehen hat.

Schreiben Sie es innerhalb weniger Tage, solange sich alle erinnern. Bleiben Sie bei zwei Seiten.

## Die Vorlage

```
# <Kurzer Name des Vorfalls>, <Datum>

Autoren:
Status: Entwurf | geprüft | Maßnahmen erledigt

## Zusammenfassung
Zwei oder drei Sätze. Was fiel aus, wie lange, für wen.

## Auswirkungen
Wer war betroffen und wie. Zahlen, wo es sie gibt:
fehlgeschlagene Anfragen, Kunden, Minuten, Geld.

## Zeitverlauf (eine Zeitzone, genannt)
02:14  Erster Alarm
02:16  Person in Bereitschaft hat übernommen
02:40  Ursache gefunden
03:05  Fix ausgerollt
03:20  Wieder gesund, bestätigt

## Erkennung
Wie haben wir es erfahren? Durch einen Alarm, einen Kunden, durch Zufall?
Wie lange nach dem Beginn?

## Ursache
Was es möglich gemacht hat und was es ausgelöst hat.
Systeme und Entscheidungen beschreiben, nicht Personen.

## Behebung
Was den Schaden gestoppt hat und was das Problem dauerhaft behoben hat.

## Was gut lief

## Was schlecht lief

## Wo wir Glück hatten

## Maßnahmen
| Maßnahme | Verantwortlich | Fällig | Erledigt |
```

## Vier Regeln, damit es nützlich bleibt

1. **Ohne Schuldzuweisung.** Gehen Sie davon aus, dass alle mit ihrem Wissensstand vernünftig gehandelt haben. „Das Deploy-Skript ließ ein Release ohne Migrationsprüfung zu“ führt zu einer Lösung. „Alex hat die Migration vergessen“ führt dazu, dass Fehler versteckt werden.
2. **Zeiten aus Aufzeichnungen, nicht aus dem Gedächtnis.** Nehmen Sie den Zeitverlauf aus Alarmverlauf, Chat und Deploy-Logs.
3. **Jede Maßnahme hat einen Verantwortlichen und ein Datum.** Eine Maßnahme ohne Verantwortlichen ist ein Wunsch.
4. **Die Erkennung bekommt einen eigenen Abschnitt.** Hat ein Kunde es vor Ihrem Monitoring gemeldet, ist das als Erstes zu beheben.

## Der Teil, den viele auslassen: wo wir Glück hatten

Er ist die günstigste Quelle für die Ursache des nächsten Vorfalls. War die einzige Person, die das System kannte, zufällig wach, schreiben Sie das auf und machen Sie eine Maßnahme daraus: Eine zweite Person lernt das System, und der [Bereitschaftsplan](/guides/on-call-rotation-small-team/) deckt die Nächte ab.

## Woher der Zeitverlauf kommt

Am längsten dauert bei einem Postmortem die Rekonstruktion, wer wann was wusste. Ein Bereitschaftswerkzeug, das es aufzeichnet, erspart diese Arbeit: Within24 hält fest, wann der Alarm kam, wer über welchen Kanal benachrichtigt wurde, wer übernommen hat und wann der Vorfall geschlossen wurde. Mehr über [Bereitschaft in Within24](/on-call/) und die [Eskalationsrichtlinie](/guides/escalation-policy/) hinter diesen Zeiten.
