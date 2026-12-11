---
title: 'Zabbix-Alarme in Telegram, danach ein Anruf'
description: 'Zabbix-Probleme mit dem eingebauten Medientyp nach Telegram senden, dann eine Person in Bereitschaft und einen Anruf für dringende Alarme ergänzen.'
slug: zabbix-telegram-alerts
locale: de
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Zabbix integrations: Telegram webhook'
    url: https://www.zabbix.com/integrations/telegram
    publisher: Other
  - title: 'Zabbix 7.0 manual: Webhook media type'
    url: https://www.zabbix.com/documentation/7.0/manual/config/notifications/media/webhook
    publisher: Other
related: [grafana-telegram-alerts, escalation-policy, on-call-rotation-small-team]
summary:
  - 'Zabbix sendet Probleme mit seinem eigenen Telegram-Medientyp nach Telegram: Ein Bot-Token und eine Chat-ID genügen.'
  - 'Eine Chat-Nachricht lässt ein stummes Telefon nicht klingeln, und in einer Gruppe ist niemand als zuständig benannt.'
  - 'Für Alarme, die nicht warten können, geht dasselbe Problem an eine Person in Bereitschaft, mit einem Anruf, wenn sie nicht reagiert.'
draft: true
---

Zabbix kann jedes Problem ohne zusätzliche Software in einen Telegram-Chat senden. Dieser Leitfaden richtet das ein und zeigt dann, was dazukommt, wenn eine Nachricht im Chat um 3 Uhr nachts nicht reicht. Die Bezeichnungen in Zabbix stehen hier auf Englisch, so wie in der Dokumentation.

## Teil 1. Zabbix nach Telegram

1. Senden Sie in Telegram `/newbot` an `@BotFather` und folgen Sie den Schritten. Bewahren Sie das Token auf.
2. Ermitteln Sie die Chat-ID. Für eine Person: Senden Sie `/getid` an `@myidbot` und danach `/start` an Ihren neuen Bot, sonst darf der Bot Ihnen nicht schreiben. Für eine Gruppe: Fügen Sie `@myidbot` und Ihren Bot zur Gruppe hinzu und senden Sie `/getgroupid@myidbot`. Gruppen-IDs sind negative Zahlen.
3. Öffnen Sie in Zabbix **Alerts > Media types** und suchen Sie **Telegram**. Fehlt der Eintrag, importieren Sie `media_telegram.yaml` aus dem Zabbix-Repository.
4. Öffnen Sie den Medientyp, fügen Sie das Token in den Parameter `api_token` ein, setzen Sie den Haken bei **Enabled** und klicken Sie auf **Update**.
5. Öffnen Sie **Users > Users**, wählen Sie den Benutzer, der die Nachrichten bekommen soll, und klicken Sie im Reiter **Media** auf **Add**. Wählen Sie den Typ **Telegram** und tragen Sie die Chat-ID in **Send to** ein.
6. Stellen Sie sicher, dass eine Trigger-Aktion Nachrichten an diesen Benutzer sendet und dass er die betroffenen Hosts sehen darf.

Kommen keine Nachrichten an, hat meist niemand `/start` an den Bot gesendet.

## Was eine Chat-Nachricht nicht leistet

- Ein stummes Telefon klingelt bei einer Telegram-Nachricht nicht.
- In einem Gruppenchat nimmt jeder an, dass ein anderer es gesehen hat.
- Zabbix-Aktionen können in Schritten eskalieren, wissen aber nicht, wer diese Woche Bereitschaft hat, und können nicht anrufen.

Für eine Festplatte bei 80 % ist das in Ordnung. Für eine ausgefallene Datenbank brauchen Sie eine benannte Person, eine Möglichkeit zu sagen „ich übernehme“ und einen lauteren Kanal, wenn sie still bleibt. Eine kurze [Eskalationsrichtlinie](/guides/escalation-policy/) hält das fest.

## Teil 2. Eine Person in Bereitschaft und ein Anruf

Within24 nimmt dasselbe Zabbix-Problem und schickt es an die Person in Bereitschaft. Die Telegram-Nachricht hat eine Schaltfläche zum Übernehmen. Drückt sie niemand innerhalb der gewählten Minuten, ruft Within24 diese Person an, danach die nächste in Ihrer Eskalationsrichtlinie.

1. Öffnen Sie in Within24 **Services**, legen Sie einen Service an und kopieren Sie seine Alarm-URL. Die Seite zeigt die Zabbix-Parameter und das Skript zum Einfügen.
2. Öffnen Sie in Zabbix **Alerts > Media types** und klicken Sie auf **Create media type**. Wählen Sie den Typ **Webhook**.
3. Tragen Sie die Parameter ein, die die Within24-Seite auflistet, und fügen Sie das Skript ein.
4. Geben Sie diesen Medientyp einem Zabbix-Benutzer im Reiter **Media** und nehmen Sie den Benutzer in Ihre Trigger-Aktion auf.
5. Jede Person verbindet Telegram einmal in ihrem Within24-Profil.

Meldet Zabbix das Problem als behoben, schließt Within24 den Vorfall und ruft nicht mehr an.

Der [Free-Tarif](/pricing/) deckt 3 Personen und 10 Anrufe im Monat ab, genug, um das mit echten Alarmen auszuprobieren. Mehr über [Bereitschaft in Within24](/on-call/).
