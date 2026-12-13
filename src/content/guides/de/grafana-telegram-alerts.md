---
title: 'Grafana-Alarme in Telegram, Schritt für Schritt'
description: 'Telegram-Bot anlegen, als Kontaktpunkt in Grafana Alerting eintragen und an eine Alarmregel hängen. Dazu ein Anruf für Alarme, die nicht warten können.'
slug: grafana-telegram-alerts
locale: de
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Grafana-Dokumentation: Configure Telegram for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/configure-telegram/
    publisher: Other
  - title: 'Grafana-Dokumentation: Configure the webhook notifier for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/
    publisher: Other
related: [cron-job-not-running, escalation-policy, on-call-rotation-small-team]
summary:
  - 'Grafana Alerting bringt eine Telegram-Integration mit: Sie brauchen einen Bot, eine Chat-ID und einen Kontaktpunkt.'
  - 'Eine Telegram-Nachricht fasst 4096 Zeichen. Halten Sie Alarmvorlagen deshalb kurz.'
  - 'Ein Gruppenchat informiert alle und weckt niemanden. Für dringende Alarme kommt ein zweiter Kontaktpunkt dazu, der die Person in Bereitschaft erreicht.'
---

Grafana Alerting bringt eine Telegram-Integration mit. Sie brauchen einen Bot, eine Chat-ID und einen Kontaktpunkt. Die Bezeichnungen in Grafana stehen hier auf Englisch, so wie in der Dokumentation.

## Teil 1. Grafana nach Telegram

1. Suchen Sie in Telegram **BotFather** und senden Sie `/newbot`. Wählen Sie einen Namen, der auf „bot“ endet. Kopieren Sie das API-Token.
2. Öffnen Sie die Gruppe, die die Alarme bekommen soll, oder legen Sie eine neue an, und fügen Sie Ihren Bot hinzu.
3. Öffnen Sie diese Gruppe in der Browser-Version von Telegram und kopieren Sie die Zahl hinter dem `#` in der Adresszeile. Das ist die Chat-ID. Bei einer Gruppe beginnt sie mit einem Minuszeichen.
4. Gehen Sie in Grafana zu **Alerts & IRM > Alerting > Notification configuration** und öffnen Sie den Reiter **Contact points**.
5. Klicken Sie auf **+ Add contact point**, vergeben Sie einen Namen und wählen Sie in der Liste **Integration** den Eintrag **Telegram**.
6. Fügen Sie das Token in **BOT API Token** und die Zahl in **Chat ID** ein.
7. Klicken Sie auf **Test**, dann auf **Save contact point**.
8. Öffnen Sie **Alerting > Alert rules**, bearbeiten Sie eine Regel, scrollen Sie zu **Configure labels and notifications**, klicken Sie auf **Select contact point** und wählen Sie den neuen Kontaktpunkt. Klicken Sie auf **Save rule and exit**.

Eine Grenze sollten Sie kennen: Eine Telegram-Nachricht fasst 4096 Zeichen. Eine lange Alarmvorlage wird abgeschnitten, und mit gesetztem Parse-Modus kann der Schnitt die Nachricht so beschädigen, dass sie gar nicht zugestellt wird. Halten Sie Vorlagen kurz.

## Was eine Chat-Nachricht nicht leistet

Ein Gruppenchat informiert alle und weckt niemanden. Niemand ist als zuständig benannt, niemand kann sagen „ich übernehme“, und es passiert nichts, wenn die Nachricht ungelesen bleibt. Wer als Nächstes dran ist und nach wie vielen Minuten, legt eine [Eskalationsrichtlinie](/guides/escalation-policy/) fest.

## Teil 2. Eine Person in Bereitschaft und ein Anruf

Within24 bekommt denselben Alarm über einen zweiten Kontaktpunkt und schickt ihn an die Person in Bereitschaft, in Telegram, mit einer Schaltfläche zum Übernehmen. Drückt sie nicht rechtzeitig, ruft Within24 sie an, danach die nächste Person.

1. Öffnen Sie in Within24 **Services**, legen Sie einen Service an und kopieren Sie seine Alarm-URL.
2. Legen Sie in Grafana einen weiteren Kontaktpunkt an und wählen Sie in der Liste **Integration** den Eintrag **Webhook**. Fügen Sie die Adresse in **URL** ein und speichern Sie.
3. Hängen Sie diesen Kontaktpunkt an die Regeln, die einen Menschen brauchen, und behalten Sie die Telegram-Gruppe für den Rest.
4. Jede Person verbindet Telegram einmal in ihrem Within24-Profil.

Meldet Grafana den Alarm als behoben, schließt Within24 den Vorfall.

Der [Free-Tarif](/pricing/) deckt 3 Personen und 10 Anrufe im Monat ab. Mehr über [Bereitschaft in Within24](/on-call/).
