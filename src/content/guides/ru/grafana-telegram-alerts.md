---
title: 'Алерты Grafana в Telegram: по шагам'
description: 'Создайте бота в Telegram, добавьте его как контактную точку в Grafana Alerting и привяжите к правилу. И добавьте звонок для алертов, которые не ждут.'
slug: grafana-telegram-alerts
locale: ru
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Документация Grafana: Configure Telegram for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/configure-telegram/
    publisher: Other
  - title: 'Документация Grafana: Configure the webhook notifier for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/
    publisher: Other
related: [cron-job-not-running, escalation-policy, on-call-rotation-small-team]
summary:
  - 'В Grafana Alerting интеграция с Telegram встроена: нужны бот, ID чата и одна контактная точка.'
  - 'Сообщение в Telegram вмещает 4096 символов, поэтому шаблоны алертов должны быть короткими.'
  - 'Групповой чат сообщает всем и не будит никого. Для срочных алертов добавьте вторую контактную точку, которая доходит до дежурного.'
---

В Grafana Alerting интеграция с Telegram встроена. Нужны бот, ID чата и одна контактная точка. Названия в Grafana приведены на английском, как в документации.

## Часть 1. Из Grafana в Telegram

1. В Telegram найдите **BotFather** и отправьте `/newbot`. Выберите имя, которое заканчивается на «bot». Скопируйте API-токен.
2. Откройте группу, которая должна получать алерты, или создайте новую, и добавьте в неё бота.
3. Откройте эту группу в браузерной версии Telegram и скопируйте число после `#` в адресной строке. Это ID чата. У группы оно начинается со знака минус.
4. В Grafana перейдите в **Alerts & IRM > Alerting > Notification configuration** и откройте вкладку **Contact points**.
5. Нажмите **+ Add contact point**, дайте точке имя и выберите **Telegram** в списке **Integration**.
6. Вставьте токен в поле **BOT API Token**, а число в поле **Chat ID**.
7. Нажмите **Test**, затем **Save contact point**.
8. Откройте **Alerting > Alert rules**, отредактируйте правило, прокрутите до **Configure labels and notifications**, нажмите **Select contact point** и выберите созданную точку. Нажмите **Save rule and exit**.

Одно ограничение: сообщение в Telegram вмещает 4096 символов. Длинный шаблон алерта обрезается, а если задан режим разметки, обрезка может сломать сообщение так, что оно не дойдёт совсем. Делайте шаблоны короткими.

## Чего не делает сообщение в чате

Групповой чат сообщает всем и не будит никого. Ответственный не назван, нельзя сказать «я взял», и ничего не происходит, если сообщение не прочитали. Кто следующий и через сколько минут, решает [политика эскалации](/guides/escalation-policy/).

## Часть 2. Добавьте дежурного и звонок

Within24 получает тот же алерт через вторую контактную точку и отправляет его дежурному в Telegram с кнопкой «Взять в работу». Если он не нажал её вовремя, Within24 звонит ему, потом следующему.

1. В Within24 откройте **Сервисы**, добавьте сервис и скопируйте его адрес для алертов.
2. В Grafana добавьте ещё одну контактную точку и выберите **Webhook** в списке **Integration**. Вставьте адрес в поле **URL** и сохраните.
3. Привяжите эту точку к правилам, которым нужен человек, а группу в Telegram оставьте для остальных.
4. Каждый участник один раз нажимает **Подключить Telegram** в своём профиле Within24.

Когда Grafana присылает алерт как решённый, Within24 закрывает инцидент.

[Тариф Free](/pricing/) покрывает 3 человек и 10 звонков в месяц. Подробнее о [дежурствах в Within24](/on-call/).
