---
title: 'Zabbix alerts in Telegram, and a phone call after'
description: 'Send Zabbix problems to Telegram with the built-in media type, then add an on-call person and a phone call for the alerts that cannot wait.'
slug: zabbix-telegram-alerts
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
  - 'Zabbix posts problems to Telegram with its own Telegram media type: a bot token and a chat ID are all it needs.'
  - 'A chat message does not ring a phone on silent, and nobody in a group is named as responsible.'
  - 'For alerts that cannot wait, send the same problem to an on-call person, with a phone call if they do not answer.'
draft: true
---

Zabbix can post every problem to a Telegram chat without any extra software. This guide sets that up, then shows what to add when a message in a chat is not enough at 3 a.m.

## Part 1. Zabbix to Telegram

1. In Telegram, send `/newbot` to `@BotFather` and follow the prompts. Save the token it gives you.
2. Get the chat ID. For one person: send `/getid` to `@myidbot`, then send `/start` to your new bot, otherwise the bot is not allowed to write to you. For a group: add both `@myidbot` and your bot to the group and send `/getgroupid@myidbot`. Group IDs are negative numbers.
3. In Zabbix, open **Alerts > Media types** and find **Telegram**. If it is not in the list, import `media_telegram.yaml` from the Zabbix repository.
4. Open the media type, paste the token into the `api_token` parameter, tick **Enabled** and press **Update**.
5. Open **Users > Users**, pick the user who should get the messages, and on the **Media** tab press **Add**. Choose type **Telegram** and put the chat ID into **Send to**.
6. Make sure a trigger action sends messages to that user, and that the user can see the hosts in question.

If messages do not arrive, the usual cause is that nobody sent `/start` to the bot.

## What a chat message does not do

- A phone on silent does not ring for a Telegram message.
- In a group chat everyone assumes somebody else has seen it.
- Zabbix actions can escalate in steps, but they do not know who is on call this week, and they cannot place a phone call.

For a disk at 80% that is fine. For a database that is down, you want one named person, a way for them to say "I have it", and a louder channel if they stay silent. A short [escalation policy](/guides/escalation-policy/) writes that down.

## Part 2. Add an on-call person and a phone call

Within24 takes the same Zabbix problem and sends it to whoever is on call. The Telegram message has an Acknowledge button. If nobody presses it within the minutes you chose, Within24 phones that person, then the next one in your escalation policy.

1. In Within24, open **Services**, add a service and copy its alert URL. The page shows the Zabbix parameters and script to paste.
2. In Zabbix, open **Alerts > Media types** and press **Create media type**. Choose type **Webhook**.
3. Add the parameters the Within24 page lists and paste the script.
4. Give this media type to a Zabbix user on the **Media** tab and include that user in your trigger action.
5. Each person presses **Link Telegram** once in their Within24 profile.

When Zabbix reports the problem as resolved, Within24 closes the incident and stops calling.

The [Free plan](/pricing/) covers 3 people and 10 phone calls a month, which is enough to try this on real alerts. More about [on-call in Within24](/on-call/).
