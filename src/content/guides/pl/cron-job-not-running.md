---
title: 'Zadanie cron nie działa: 8 przyczyn i jak je sprawdzić'
description: 'Lista kontrolna dla zadania cron, które się nie uruchamia albo po cichu kończy błędem, z poleceniem dla każdej przyczyny i sposobem na alarm.'
slug: cron-job-not-running
locale: pl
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
  - 'Zadanie cron zawodzi na dwa sposoby: cron w ogóle go nie uruchamia albo uruchamia, a ono kończy się, nikogo nie informując.'
  - 'Większość cichych awarii bierze się ze środowiska: cron wykonuje polecenia przez /bin/sh, bez profilu Twojej powłoki.'
  - 'Kontrola heartbeat powiadamia człowieka, że zadanie się nie zgłosiło, w tej samej godzinie zamiast w następnym tygodniu.'
---

Zadanie cron zawodzi na dwa sposoby: cron w ogóle go nie uruchamia albo uruchamia, a ono kończy się, nikogo nie informując. Przejdź listę po kolei. Każdy krok zajmuje minutę.

## cron w ogóle nie uruchamia zadania

1. **Sam cron nie działa.** Sprawdź poleceniem `systemctl status cron` (w systemach z rodziny Red Hat usługa nazywa się `crond`).
2. **Zadanie jest w crontabie innego użytkownika.** `crontab -l` pokazuje tylko Twój. Sprawdź przez `sudo crontab -l -u <user>` i zajrzyj do `/etc/crontab` oraz `/etc/cron.d/`.
3. **W wierszu systemowego crontaba brakuje pola użytkownika.** Wiersze w `/etc/crontab` i `/etc/cron.d/` wymagają nazwy użytkownika między pięcioma polami czasu a poleceniem. Wiersze w osobistym crontabie nie mogą jej mieć.
4. **Harmonogram znaczy coś innego.** Jeśli ustawiono i dzień miesiąca, i dzień tygodnia, zadanie uruchamia się, gdy pasuje którykolwiek z nich, a nie oba. `30 4 1,15 * 5` uruchamia się 1. i 15. dnia miesiąca oraz w każdy piątek. Sprawdź też strefę czasową serwera poleceniem `date`.

Czy cron w ogóle próbował, pokaże jego dziennik: `grep CRON /var/log/syslog` albo `journalctl -u cron`.

## cron uruchamia zadanie, a ono kończy się błędem

5. **Środowisko nie jest środowiskiem Twojej powłoki.** cron wykonuje polecenie przez `/bin/sh` z okrojonym środowiskiem. Nie ma w nim Twojego `.bashrc`, dodatków do `PATH` ani wyeksportowanych zmiennych. Używaj pełnych ścieżek do programów albo ustaw `PATH` na początku crontaba.
6. **Znak procentu w poleceniu.** cron zamienia niepoprzedzony ukośnikiem `%` na znak nowej linii, a wszystko po nim przekazuje poleceniu jako wejście. `date +%F` w crontabie trzeba zapisać jako `date +\%F`.
7. **Ścieżki względne.** Zadanie startuje w katalogu domowym użytkownika, a nie tam, gdzie leży skrypt. Zacznij skrypt od `cd` do właściwego miejsca.
8. **Uprawnienia.** Skrypt nie jest wykonywalny albo użytkownik, jako który cron go uruchamia, nie może odczytać potrzebnego pliku.

Aby zobaczyć błąd, skieruj wyjście tam, gdzie możesz je przeczytać:

```
*/5 * * * * /opt/app/backup.sh >> /var/log/backup.log 2>&1
```

cron wysyła też wyjście e-mailem do właściciela crontaba albo na adres z `MAILTO`, o ile maszyna może wysyłać pocztę. Na wielu serwerach w chmurze nie może.

## Dowiedz się o następnej awarii w tej samej godzinie

Plik dziennika mówi, dlaczego zadanie się nie powiodło, dopiero gdy przyjdzie Ci do głowy tam zajrzeć. Zwykle dowiadujesz się od klienta, który pyta, gdzie jest raport z ostatniej nocy.

Kontrola heartbeat odwraca tę sytuację. Zadanie wywołuje adres za każdym razem, gdy się zakończy. Jeśli wywołanie nie przyjdzie na czas, dowiaduje się o tym człowiek.

```
0 3 * * * /opt/app/backup.sh && curl -fsS <Twój adres URL heartbeat>
```

W Within24 otwórz **Heartbeaty**, kliknij **Nowy heartbeat** i podaj, jak często zadanie się uruchamia i ile czekać przed podniesieniem alarmu. Dostajesz adres URL do wywołania. Jeśli kopia zapasowa się nie zgłosi, osoba dyżurna dostaje wiadomość w Telegramie z przyciskiem potwierdzenia, a jeśli nie odpowie, telefon. Kim jest ta osoba i kto jest następny, wynika z Twojej [polityki eskalacji](/guides/escalation-policy/).

[Plan Free](/pricing/) zawiera 5 kontroli heartbeat. Więcej o [dyżurach w Within24](/on-call/).
