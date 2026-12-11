---
title: 'Alerty z Grafany w Telegramie, krok po kroku'
description: 'Utwórz bota w Telegramie, dodaj go jako punkt kontaktowy w Grafana Alerting i podepnij do reguły. Potem dodaj telefon dla pilnych alertów.'
slug: grafana-telegram-alerts
locale: pl
regimes: []
topic: on-call
datePublished: 2026-12-11
dateModified: 2026-12-11
lastVerified: 2026-12-11
sources:
  - title: 'Dokumentacja Grafany: Configure Telegram for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/configure-telegram/
    publisher: Other
  - title: 'Dokumentacja Grafany: Configure the webhook notifier for Alerting'
    url: https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/
    publisher: Other
related: [cron-job-not-running, escalation-policy, on-call-rotation-small-team]
summary:
  - 'Grafana Alerting ma wbudowaną integrację z Telegramem: potrzebujesz bota, identyfikatora czatu i jednego punktu kontaktowego.'
  - 'Wiadomość w Telegramie mieści 4096 znaków, więc szablony alertów powinny być krótkie.'
  - 'Czat grupowy informuje wszystkich i nikogo nie budzi. Dla pilnych alertów dodaj drugi punkt kontaktowy, który dociera do osoby dyżurnej.'
---

Grafana Alerting ma wbudowaną integrację z Telegramem. Potrzebujesz bota, identyfikatora czatu i jednego punktu kontaktowego. Nazwy z interfejsu Grafany podajemy po angielsku, tak jak w jej dokumentacji.

## Część 1. Z Grafany do Telegrama

1. W Telegramie znajdź **BotFather** i wyślij `/newbot`. Wybierz nazwę kończącą się na „bot”. Skopiuj token API.
2. Otwórz grupę, która ma dostawać alerty, albo załóż nową, i dodaj do niej swojego bota.
3. Otwórz tę grupę w przeglądarkowej wersji Telegrama i skopiuj liczbę po znaku `#` w pasku adresu. To identyfikator czatu. Dla grupy zaczyna się od minusa.
4. W Grafanie przejdź do **Alerts & IRM > Alerting > Notification configuration** i otwórz kartę **Contact points**.
5. Kliknij **+ Add contact point**, nadaj nazwę i na liście **Integration** wybierz **Telegram**.
6. Wklej token w polu **BOT API Token**, a liczbę w polu **Chat ID**.
7. Kliknij **Test**, potem **Save contact point**.
8. Otwórz **Alerting > Alert rules**, edytuj regułę, przewiń do **Configure labels and notifications**, kliknij **Select contact point** i wybierz utworzony punkt. Kliknij **Save rule and exit**.

Jedno ograniczenie, o którym warto wiedzieć: wiadomość w Telegramie mieści 4096 znaków. Długi szablon alertu zostaje ucięty, a przy ustawionym trybie parsowania ucięcie może zepsuć wiadomość tak, że w ogóle nie dojdzie. Szablony powinny być krótkie.

## Czego wiadomość na czacie nie robi

Czat grupowy informuje wszystkich i nikogo nie budzi. Nikt nie jest wskazany jako odpowiedzialny, nikt nie może powiedzieć „biorę to”, i nic się nie dzieje, gdy wiadomość pozostaje nieprzeczytana. Kto jest następny i po ilu minutach, ustala [polityka eskalacji](/guides/escalation-policy/).

## Część 2. Osoba dyżurna i telefon

Within24 odbiera ten sam alert przez drugi punkt kontaktowy i wysyła go do osoby dyżurnej, w Telegramie, z przyciskiem potwierdzenia. Jeśli nie naciśnie go na czas, Within24 dzwoni do niej, a potem do następnej osoby.

1. W Within24 otwórz **Usługi**, dodaj usługę i skopiuj jej adres URL alertów.
2. W Grafanie dodaj kolejny punkt kontaktowy i na liście **Integration** wybierz **Webhook**. Wklej adres w polu **URL** i zapisz.
3. Podepnij ten punkt kontaktowy do reguł, które wymagają człowieka, a grupę w Telegramie zostaw dla reszty.
4. Każda osoba raz łączy Telegram w swoim profilu Within24.

Gdy Grafana wyśle alert jako rozwiązany, Within24 zamyka incydent.

[Plan Free](/pricing/) obejmuje 3 osoby i 10 połączeń miesięcznie. Więcej o [dyżurach w Within24](/on-call/).
