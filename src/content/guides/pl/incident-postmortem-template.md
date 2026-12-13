---
title: 'Szablon post-mortem incydentu do skopiowania'
description: 'Krótki szablon post-mortem bez szukania winnych: sekcje, które mają znaczenie, cztery zasady, dzięki którym dokument się przydaje, i pomijana część.'
slug: incident-postmortem-template
locale: pl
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
  - 'Post-mortem zapisuje, co incydent zrobił użytkownikom, co zrobiliście, dlaczego do niego doszło i co się zmieni.'
  - 'Napisz go w ciągu kilku dni i zmieść na dwóch stronach.'
  - 'Opisuj systemy i decyzje, nie ludzi, i daj każdemu działaniu jednego właściciela i termin.'
---

Post-mortem to pisemny zapis incydentu: co zrobił użytkownikom, co zrobiliście, dlaczego do niego doszło i co się zmieni. Napisz go po każdej awarii zauważonej przez użytkowników, po każdej utracie danych, po każdym incydencie, którego naprawa trwała za długo, i po każdym, którego nie wychwycił monitoring.

Napisz go w ciągu kilku dni, póki ludzie pamiętają. Zmieść na dwóch stronach.

## Szablon

```
# <Krótka nazwa incydentu>, <data>

Autorzy:
Status: szkic | przejrzany | działania wykonane

## Podsumowanie
Dwa lub trzy zdania. Co przestało działać, na jak długo, dla kogo.

## Wpływ
Kogo dotknęło i jak. Liczby tam, gdzie je macie:
nieudane żądania, klienci, minuty, pieniądze.

## Oś czasu (jedna strefa czasowa, podana)
02:14  Pierwszy alert
02:16  Osoba dyżurna potwierdziła
02:40  Znaleziono przyczynę
03:05  Wdrożono poprawkę
03:20  Potwierdzono, że działa

## Wykrycie
Jak się dowiedzieliśmy? Z alertu, od klienta, przypadkiem?
Ile czasu po rozpoczęciu?

## Przyczyna
Co to umożliwiło i co to wywołało.
Opisuj systemy i decyzje, nie ludzi.

## Rozwiązanie
Co zatrzymało szkody i co naprawiło problem na stałe.

## Co poszło dobrze

## Co poszło źle

## Gdzie mieliśmy szczęście

## Działania
| Działanie | Właściciel | Termin | Zrobione |
```

## Cztery zasady, dzięki którym się przydaje

1. **Bez szukania winnych.** Załóż, że każdy działał rozsądnie przy tym, co wiedział. „Skrypt wdrożeniowy pozwalał na wydanie bez sprawdzenia migracji” prowadzi do poprawki. „Alex zapomniał o migracji” prowadzi do ukrywania błędów.
2. **Czasy z zapisów, nie z pamięci.** Oś czasu weź z historii alertów, czatu i logów wdrożeń.
3. **Każde działanie ma jednego właściciela i termin.** Działanie bez właściciela to życzenie.
4. **Wykrycie ma własną sekcję.** Jeśli klient powiedział Wam wcześniej niż monitoring, to pierwsza rzecz do naprawy.

## Część, którą się pomija: gdzie mieliśmy szczęście

To najtańsze źródło przyczyny następnego incydentu. Jeśli jedyna osoba znająca system akurat nie spała, zapisz to i zrób z tego działanie: druga osoba uczy się systemu, a [grafik dyżurów](/guides/on-call-rotation-small-team/) obejmuje noce.

## Skąd wziąć oś czasu

Najwolniejsza część post-mortem to odtwarzanie, kto co wiedział i kiedy. Narzędzie do dyżurów, które to zapisuje, oszczędza tę pracę: Within24 przechowuje czas nadejścia alertu, kogo powiadomiono i jakim kanałem, kto potwierdził i kiedy incydent zamknięto. Więcej o [dyżurach w Within24](/on-call/) i o [polityce eskalacji](/guides/escalation-policy/), z której biorą się te czasy.
