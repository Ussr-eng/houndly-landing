---
title: 'Grafana alerts in Telegram, step by step'
description: 'Create a Telegram bot, add it as a contact point in Grafana Alerting and attach it to an alert rule. Then add a phone call for alerts that cannot wait.'
slug: grafana-telegram-alerts
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Grafana documentation: Configure Telegram for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/configure-telegram/
    publisher: Other
  - title: 'Grafana documentation: Configure the webhook notifier for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/
    publisher: Other
related: [cron-job-not-running, escalation-policy, on-call-rotation-small-team]
summary:
  - 'Grafana Alerting has a Telegram integration built in: you need a bot, a chat ID and one contact point.'
  - 'A Telegram message holds 4096 characters, so keep alert templates short.'
  - 'A group chat tells everyone and wakes no one. For urgent alerts add a second contact point that reaches the person on call.'
---

Grafana Alerting has a Telegram integration built in. You need a bot, a chat ID and one contact point.

## Part 1. Grafana to Telegram

1. In Telegram, find **BotFather** and send `/newbot`. Choose a name that ends in "bot". Copy the API token.
2. Open the group that should get the alerts, or start a new one, and add your bot to it.
3. Open that group in the browser version of Telegram and copy the number after the `#` in the address bar. That is the chat ID. For a group it starts with a minus sign.
4. In Grafana, go to **Alerts & IRM > Alerting > Notification configuration** and open the **Contact points** tab.
5. Press **+ Add contact point**, give it a name and choose **Telegram** in the **Integration** list.
6. Paste the token into **BOT API Token** and the number into **Chat ID**.
7. Press **Test**, then **Save contact point**.
8. Open **Alerting > Alert rules**, edit a rule, scroll to **Configure labels and notifications**, press **Select contact point** and choose the one you made. Press **Save rule and exit**.

One limit to know: a Telegram message holds 4096 characters. A long alert template gets cut, and with a parse mode set the cut can break the message so that it is not delivered at all. Keep templates short.

## What a chat message does not do

A group chat tells everyone and wakes no one. Nobody is named as responsible, there is no way to say "I have it", and nothing happens if the message is not read. Deciding who is next, and after how many minutes, is what an [escalation policy](/guides/escalation-policy/) is for.

## Part 2. Add an on-call person and a phone call

Within24 receives the same alert through a second contact point and sends it to whoever is on call, in Telegram, with an Acknowledge button. If they do not press it in time, it phones them, then the next person.

1. In Within24, open **Services**, add a service and copy its alert URL.
2. In Grafana, add another contact point and choose **Webhook** in the **Integration** list. Paste the address into **URL** and save.
3. Attach this contact point to the rules that need a person, and keep the Telegram group for the rest.
4. Each person presses **Link Telegram** once in their Within24 profile.

When Grafana sends the alert as resolved, Within24 closes the incident.

The [Free plan](/pricing/) covers 3 people and 10 phone calls a month. More about [on-call in Within24](/on-call/).
