import type { OpsgenieStrings } from './types';

export const pl: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Koniec wsparcia Opsgenie',
    toc: 'Na tej stronie',
    faqHeading: 'Pytania',
    relatedHeading: 'Więcej o odejściu z Opsgenie',
    links: {
      end: 'Koniec wsparcia Opsgenie: daty i możliwości',
      import: 'Jak działa import z Opsgenie',
      vs: 'Within24 a Opsgenie',
      plan: 'Plan przeprowadzki w tydzień',
      pricing: 'Cennik',
    },
    cta: {
      heading: 'Wypróbuj import na swoim koncie',
      text: 'Zarejestruj się służbowym e-mailem i otwórz w aplikacji „Import z Opsgenie”. Import możesz cofnąć.',
      price: '49 € miesięcznie do 5 osób, nie za osobę. Telefony w cenie.',
      short:
        'Within24 to dyżury dla zespołów od 3 do 20 osób. Zaimportuj konfigurację z Opsgenie, pierwszy miesiąc za darmo.',
      button: 'Zacznij za darmo',
    },
    sources: 'Źródła',
  },
  end: {
    title: 'Koniec wsparcia Opsgenie: co zrobić przed 5 kwietnia 2027',
    description:
      'Opsgenie zostanie wyłączone 5 kwietnia 2027, a nieprzeniesione dane usunięte. Daty, co się zmienia, jakie masz wyjścia i jak zdążyć z przeprowadzką.',
    breadcrumb: 'Koniec wsparcia Opsgenie',
    heading: 'Koniec wsparcia Opsgenie: co się zmienia 5 kwietnia 2027',
    ogHighlight: '5 kwietnia 2027',
    ogAccent: 'amber',
    lead: 'Atlassian wyłącza Opsgenie. Sprzedaż zakończyła się 4 czerwca 2025, a 5 kwietnia 2027 produkt zostanie wyłączony, a dane, których nie przeniesiesz, usunięte. Oto co to oznacza dla zespołu dyżurnego i jak zdążyć z przeprowadzką.',
    checked:
      'Sprawdzone 4 grudnia 2026 na podstawie ogłoszenia Atlassian, strony o migracji i strony o licencjach.',
    cta: {
      heading: 'Przenieś dyżury do Within24',
      text: 'Dyżury dla zespołów od 3 do 20 osób, hostowane w UE. Osoby, grafiki i polityki eskalacji przechodzą z Opsgenie w jednym kroku i możesz to cofnąć.',
    },
    stats: {
      sale: { value: '4 czerwca 2025', label: 'Koniec sprzedaży' },
      support: { value: '5 kwietnia 2027', label: 'Koniec wsparcia' },
      left: { label: 'dni zostało', over: 'Opsgenie zostało wyłączone' },
    },
    sections: [
      {
        id: 'announcement',
        heading: 'Co ogłosił Atlassian',
        blocks: [
          {
            kind: 'p',
            text: 'W marcu 2025 Atlassian ogłosił, że Opsgenie nie będzie już sprzedawane, a później zostanie wyłączone. Klienci Opsgenie mają przenieść alerty i dyżury do Jira Service Management, własnego service desku Atlassian.',
          },
          {
            kind: 'p',
            text: 'Atlassian nazywa ostatni dzień „end of support”. Spotkasz też określenie koniec życia Opsgenie, czyli EOL. To ten sam dzień: 5 kwietnia 2027.',
          },
        ],
      },
      {
        id: 'end-of-sale',
        heading: 'Co zmieniło się już 4 czerwca 2025',
        blocks: [
          {
            kind: 'list',
            items: [
              'Nowi klienci nie mogą już kupić Opsgenie.',
              'Obecni klienci nie mogą już zmienić edycji na wyższą ani niższą.',
              'Odnowienia są nadal możliwe, o ile okres subskrypcji kończy się przed 5 kwietnia 2027.',
            ],
          },
        ],
      },
      {
        id: 'end-of-support',
        heading: 'Co się stanie 5 kwietnia 2027',
        blocks: [
          {
            kind: 'list',
            items: [
              'Dostęp do Opsgenie zostanie odcięty. Nikt się nie zaloguje, a produkt przestanie być dostępny.',
              'Wszystkie nieprzeniesione dane w Opsgenie zostaną usunięte: użytkownicy, zespoły, grafiki, polityki eskalacji i historia alertów.',
              'Każde narzędzie monitorujące, które nadal wysyła alerty do integracji Opsgenie, potrzebuje do tego czasu nowego celu, inaczej te alerty nie dotrą do nikogo.',
            ],
          },
          {
            kind: 'note',
            text: 'Czekanie do marca 2027 zostawia mało miejsca na równoległe działanie i nocny test. Samo przejście mieści się w tygodniu, więc nie ma powodu zostawiać tego na ostatnią chwilę.',
          },
        ],
      },
      {
        id: 'options',
        heading: 'Trzy możliwości',
        blocks: [
          {
            kind: 'cards',
            ours: 2,
            cards: [
              {
                title: 'Jira Service Management',
                text: 'Droga Atlassian. Narzędzie migracji kopiuje większość konfiguracji, a Opsgenie możesz trzymać równolegle przez 120 dni. Dobre, jeśli Twoja firma już pracuje w Jirze.',
              },
              {
                title: 'Inne narzędzie do dyżurów',
                text: 'Większość liczy opłatę za każdą osobę na dyżurze, więc rachunek rośnie z zespołem. Zanim podpiszesz, sprawdź, jak przeniosą się grafiki i polityki eskalacji.',
              },
              {
                title: 'Within24',
                text: 'Dyżury dla zespołów od 3 do 20 osób, w jednej cenie za zespół, hostowane w UE. Konfiguracja z Opsgenie przechodzi w jednym kroku i możesz to cofnąć.',
              },
            ],
          },
        ],
      },
      {
        id: 'jsm',
        heading: 'Przeprowadzka do Jira Service Management',
        blocks: [
          { kind: 'p', text: 'Tak Atlassian opisuje własną ścieżkę migracji:' },
          {
            kind: 'list',
            items: [
              'Automatyczne narzędzie migracji w produkcie przenosi grafiki dyżurów, polityki eskalacji i przepływy incydentów.',
              'Atlassian synchronizuje większość danych i konfiguracji Opsgenie w wybranym przez Ciebie dniu.',
              'W zależności od konfiguracji niektóre kroki trzeba dokończyć ręcznie.',
              'Przez 120 dni możesz równolegle korzystać z Opsgenie, gdy wszystko ustawiasz.',
              'Przed przeniesieniem własnych danych możesz przez 14 dni przetestować wersję demo procesu migracji.',
            ],
          },
          {
            kind: 'p',
            text: 'Jira Service Management to service desk z wbudowanymi dyżurami. Pasuje zespołom, które już pracują w Jirze i chcą mieć incydenty obok zgłoszeń. Jeśli Opsgenie służyło Ci tylko do budzenia właściwej osoby, najpierw porównaj je z prostszym narzędziem do dyżurów.',
          },
        ],
      },
      {
        id: 'other-tool',
        heading: 'Przeprowadzka do innego narzędzia: co sprawdzić',
        blocks: [
          {
            kind: 'list',
            items: [
              'Grafiki: czy obsłuży Twoje rotacje, godziny przekazania, strefy czasowe i zastępstwa? Czy pozwala na dyżur tylko w określonych godzinach?',
              'Eskalacja: ile kroków, kto może być celem (osoba, grafik, zespół) i co zatrzymuje eskalację.',
              'Kanały: połączenia telefoniczne, SMS, aplikacja mobilna, czat. Sprawdź, które są w cenie, a które kosztują dodatkowo.',
              'Integracje: każde narzędzie, które dziś wysyła alerty, potrzebuje nowego adresu URL lub konektora.',
              'Przeniesienie danych: czy jest import z Opsgenie, czy grafiki trzeba odbudować ręcznie?',
              'Cena: za osobę na dyżurze czy za zespół i co dzieje się z rachunkiem, gdy zespół rośnie.',
              'Hosting: gdzie są przechowywane alerty, numery telefonów i historia incydentów.',
            ],
          },
        ],
      },
      {
        id: 'within24',
        heading: 'Przeprowadzka do Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 odczytuje Twoje konto Opsgenie kluczem API tylko do odczytu i w jednym kroku tworzy osoby, zespoły, grafiki, polityki eskalacji i źródła alertów. Potem widzisz krótką listę tego, co przeszło inaczej, i możesz cofnąć cały import.',
          },
          {
            kind: 'list',
            ordered: true,
            items: [
              'Utwórz w Opsgenie klucz API tylko do odczytu i wklej go w Within24.',
              'Sprawdź zaimportowane grafiki i polityki, wyślij alert testowy.',
              'Skieruj alerty na nowe adresy URL, przez tydzień używaj obu narzędzi, potem wyłącz Opsgenie.',
            ],
          },
          {
            kind: 'links',
            links: [
              { label: 'Jak działa import z Opsgenie', href: '/opsgenie-import/' },
              { label: 'Within24 a Opsgenie', href: '/opsgenie-vs-within24/' },
            ],
          },
        ],
      },
      {
        id: 'timeline',
        heading: 'Harmonogram migracji',
        blocks: [
          {
            kind: 'table',
            columns: ['Kiedy', 'Co zrobić'],
            rows: [
              [
                'Dzień 1',
                'Spisz, co robi dla Ciebie Opsgenie: grafiki, polityki eskalacji, integracje, kanały, na których polega każda osoba, heartbeats.',
              ],
              ['Dzień 1', 'Wybierz nowe narzędzie i przenieś tam konfigurację.'],
              [
                'Dni 2–7',
                'Wysyłaj każdy alert do obu narzędzi. Porównaj, co dociera, jak szybko i kto zostaje obudzony.',
              ],
              [
                'Jedna noc',
                'Wywołaj alert testowy z prawdziwą osobą na dyżurze. Pozwól mu eskalować do drugiej osoby.',
              ],
              ['Po spokojnym tygodniu', 'Usuń integracje Opsgenie i anuluj odnowienie.'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Czy mogę korzystać z Opsgenie do kwietnia 2027?',
        a: 'Tak. Odnowienia są możliwe, o ile okres kończy się przed 5 kwietnia 2027. Po tej dacie produktu już nie będzie.',
      },
      {
        q: 'Co stanie się z moimi danymi, jeśli nic nie zrobię?',
        a: 'Atlassian usunie nieprzeniesione dane Opsgenie, gdy wyłączy produkt 5 kwietnia 2027.',
      },
      {
        q: 'Czy muszę przejść na Jira Service Management?',
        a: 'Nie. To ścieżka, którą proponuje Atlassian, a nie obowiązek. Możesz przejść do dowolnego narzędzia do dyżurów.',
      },
      {
        q: 'Czy Within24 przechowuje mój klucz API Opsgenie?',
        a: 'Nie. Służy do odczytania konta podczas importu, a potem jest odrzucany. Później możesz usunąć klucz w Opsgenie.',
      },
    ],
  },
  import: {
    title: 'Jak zaimportować konfigurację Opsgenie do Within24',
    description:
      'Krok po kroku: klucz API Opsgenie tylko do odczytu, co jest importowane, co przechodzi inaczej, nowe adresy URL alertów i jak cofnąć import.',
    breadcrumb: 'Import z Opsgenie',
    heading: 'Jak zaimportować konfigurację Opsgenie do Within24',
    ogHighlight: 'do Within24',
    lead: 'Import raz odczytuje Twoje konto Opsgenie i w jednym kroku tworzy osoby, zespoły, grafiki, polityki eskalacji i źródła alertów. Zwykle trwa to mniej niż minutę i możesz go cofnąć.',
    checked: 'Sprawdzone 27 grudnia 2026 na aktualnej wersji aplikacji.',
    sections: [
      {
        id: 'before',
        heading: 'Czego potrzebujesz',
        blocks: [
          {
            kind: 'cards',
            cards: [
              {
                title: 'Przestrzeń robocza Within24',
                text: 'Import może uruchomić tylko właściciel przestrzeni.',
              },
              {
                title: 'Klucz API Opsgenie',
                text: 'Z dostępem Read i Configuration. Nie potrzebuje Create, Update ani Delete.',
              },
              {
                title: 'Region Opsgenie',
                text: 'UE (app.eu.opsgenie.com) albo USA (app.opsgenie.com).',
              },
            ],
          },
        ],
      },
      {
        id: 'key',
        heading: 'Krok 1. Utwórz w Opsgenie klucz tylko do odczytu',
        blocks: [
          {
            kind: 'list',
            ordered: true,
            items: [
              'W Opsgenie otwórz Settings → API key management.',
              'Dodaj nowy klucz API z dostępem Read i Configuration.',
              'Skopiuj klucz. W Within24 otwórz „Import z Opsgenie”, wklej go i wybierz region.',
            ],
          },
          {
            kind: 'note',
            text: 'Klucz służy raz do odczytania konta, a potem go zapominamy. Nie przechowujemy go. Po wszystkim możesz usunąć go w Opsgenie.',
          },
        ],
      },
      {
        id: 'run',
        heading: 'Krok 2. Uruchom import',
        blocks: [
          {
            kind: 'p',
            text: 'Naciśnij „Importuj z Opsgenie”. Osoby, zespoły, grafiki, polityki eskalacji i źródła alertów przechodzą po kolei, a Ty widzisz, jak kończy się każdy krok. Duże konto może zająć kilka minut; nie zamykaj strony.',
          },
          {
            kind: 'p',
            text: 'Jeśli krok się nie uda, w Within24 nic się nie zmienia. Nasz zespół od razu dostaje zgłoszenie, a przez 14 dni trzymamy kopię tego, co wysłało Opsgenie, nigdy klucz, aby znaleźć problem.',
          },
        ],
      },
      {
        id: 'what',
        heading: 'Co jest importowane',
        blocks: [
          {
            kind: 'table',
            columns: ['W Opsgenie', 'W Within24', 'Uwagi'],
            rows: [
              [
                'Users',
                'Osoby',
                'Zablokowani użytkownicy i użytkownicy bez adresu e-mail są pomijani. Nieznana strefa czasowa staje się UTC.',
              ],
              ['Teams', 'Zespoły', 'Razem z członkami.'],
              [
                'Schedules',
                'Grafiki',
                'Z rotacjami i godzinami, do 6 rotacji w grafiku. Wyłączone grafiki i zakończone rotacje są pomijane.',
              ],
              [
                'Overrides',
                'Zastępstwa',
                'Tylko zastępstwa dla osoby, na cały grafik i krótsze niż rok.',
              ],
              [
                'Escalation policies',
                'Polityki eskalacji',
                'Do 10 kroków i 5 powtórzeń. Oczekiwanie dłuższe niż dzień staje się 24 godzinami.',
              ],
              [
                'Integrations',
                'Źródła alertów (usługi)',
                'Każde dostaje nowy adres URL alertów, pokazany raz.',
              ],
              ['Heartbeats', 'Nie są importowane', 'Ustaw je ponownie w sekcji Heartbeats.'],
            ],
          },
        ],
      },
      {
        id: 'differences',
        heading: 'Co przechodzi inaczej',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie i Within24 nie pasują do siebie jeden do jednego. Po imporcie widzisz listę wszystkiego, co zmieniło się po drodze. Najczęstsze przypadki:',
          },
          {
            kind: 'table',
            columns: ['W Opsgenie', 'W Within24'],
            rows: [
              [
                'Grafik z kilkoma rotacjami',
                'Jeden grafik z tymi samymi rotacjami. Gdy dwie się nakładają, dyżur ma tylko jedna osoba',
              ],
              [
                'Dyżur tylko w określonych godzinach',
                'Zostaje. Godziny, których nie da się odczytać, zmieniają się w całą dobę',
              ],
              ['„Następna” lub „poprzednia” osoba na dyżurze', 'Ta, która ma dyżur w danej chwili'],
              ['„Team admins” w polityce', 'Każdy członek zespołu'],
              [
                'Kroki „if not closed”',
                'Zatrzymują się, gdy ktoś przejmie alert, jak „if not acknowledged”',
              ],
              ['Kilka reguł routingu dla zespołu', 'Reguła domyślna'],
              ['Integracja z innym kontem Opsgenie (MSP)', 'Nie jest importowana'],
            ],
          },
        ],
      },
      {
        id: 'alerts',
        heading: 'Krok 3. Skieruj alerty do Within24',
        blocks: [
          {
            kind: 'p',
            text: 'Każde źródło alertów dostaje nowy adres URL. Skopiuj go od razu, bo widać go tylko raz, i wklej w Grafanie, Sentry, CloudWatch lub w tym, co wysyłało alerty do Opsgenie. Zgubiłeś któryś? Usługi → Nowy URL alertów tworzy nowy.',
          },
          {
            kind: 'p',
            text: 'Zaimportowane osoby dostają alerty e-mailem, dopóki nie podłączą Telegrama w profilu. Połączenia telefoniczne idą na numer z Opsgenie, jeśli tam był.',
          },
        ],
      },
      {
        id: 'parallel',
        heading: 'Krok 4. Przez tydzień używaj obu',
        blocks: [
          {
            kind: 'p',
            text: 'Nie wyłączaj Opsgenie i wysyłaj każdy alert do obu narzędzi. Porównaj, co dociera i kto zostaje obudzony. Wywołaj jeden alert testowy w nocy z prawdziwą osobą na dyżurze i pozwól mu eskalować do drugiej osoby. Wyłącz Opsgenie po spokojnym tygodniu.',
          },
        ],
      },
      {
        id: 'undo',
        heading: 'Cofnij i zaimportuj ponownie',
        blocks: [
          {
            kind: 'p',
            text: '„Cofnij import” usuwa osoby, zespoły, grafiki, polityki i usługi utworzone przez import. To, co było w przestrzeni wcześniej, zostaje. Jeśli coś z importu jest już używane, na przykład usługa z incydentami, nic nie jest usuwane, a Ty widzisz, co najpierw zmienić.',
          },
          {
            kind: 'p',
            text: 'Zmieniłeś coś w Opsgenie od tego czasu? Naciśnij „Odczytaj Opsgenie ponownie”: powstanie tylko to, co nowe.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Czy mój klucz API jest przechowywany?',
        a: 'Nie. Służy do odczytania konta podczas importu, a potem jest odrzucany.',
      },
      {
        q: 'Czy mogę importować do przestrzeni, w której już są osoby?',
        a: 'Tak. Istniejące osoby i zespoły zostają. Cofnięcie usuwa tylko to, co utworzył ten import.',
      },
      {
        q: 'Co, jeśli Opsgenie nie pozwoli odczytać wszystkiego?',
        a: 'Zobaczysz, której części brakuje. Sprawdź uprawnienia klucza i odczytaj Opsgenie ponownie.',
      },
    ],
  },
  vs: {
    title: 'Within24 a Opsgenie: dyżury w jednej cenie za zespół',
    description:
      'Uczciwe porównanie dla zespołu od 3 do 20 osób: grafiki, eskalacja, połączenia, integracje, cena za zespół, hosting w UE i czego jeszcze nie mamy.',
    breadcrumb: 'Within24 a Opsgenie',
    heading: 'Within24 a Opsgenie: uczciwe porównanie',
    lead: 'Opsgenie potrafi dużo i zostanie wyłączone 5 kwietnia 2027. Within24 robi to, czego zespół od 3 do 20 osób używa co noc, w jednej cenie za zespół. Oto gdzie się zgadzają, gdzie nie i czego jeszcze nie mamy.',
    checked:
      'Sprawdzone 4 grudnia 2026. Fakty o Opsgenie pochodzą ze stron Atlassian; fakty o Within24 opisują aplikację dzisiaj.',
    sections: [
      {
        id: 'short',
        heading: 'Krótka odpowiedź',
        blocks: [
          {
            kind: 'cards',
            ours: 1,
            cards: [
              {
                title: 'Droga Atlassian pasuje, jeśli',
                text: 'Twoja firma już pracuje w Jirze i chce mieć w niej dyżury albo już dziś potrzebujesz SMS, aplikacji mobilnej lub dziesiątek gotowych integracji.',
              },
              {
                title: 'Within24 pasuje, jeśli',
                text: 'Na dyżurach jest od 3 do 20 osób, chcesz jeden rachunek za zespół, przeniesienia konfiguracji w minutę i danych w UE.',
              },
            ],
          },
        ],
      },
      {
        id: 'table',
        heading: 'Obok siebie',
        blocks: [
          {
            kind: 'table',
            columns: ['', 'Opsgenie', 'Within24'],
            win: [2],
            rows: [
              ['Dostępne po 5 kwietnia 2027', 'Nie', 'Tak'],
              [
                'Grafiki i rotacje',
                'Tak, z ograniczeniami czasowymi',
                'Rotacje w ustalonych godzinach, zamiany i zastępstwa, edytowane w kalendarzu',
              ],
              [
                'Polityki eskalacji',
                'Tak',
                'Kroki do osoby, grafiku lub zespołu, ze sprawdzeniem, co się stanie',
              ],
              ['Połączenia telefoniczne', 'Tak', 'Tak, w języku osoby, w każdym płatnym planie'],
              ['SMS', 'Tak', 'Jeszcze nie'],
              ['Aplikacja mobilna', 'Tak', 'Jeszcze nie; zamiast niej Telegram, Slack i e-mail'],
              ['Heartbeats', 'Tak', 'Tak'],
              [
                'Integracje',
                'Wiele gotowych',
                'Instrukcje dla popularnych narzędzi monitoringu, webhook dla reszty, zgłoszenia w Jira i Linear',
              ],
              [
                'Terminy zgłoszeń w UE (CRA, NIS2, RODO)',
                'Nie',
                'Tak, gdy incydent trzeba zgłosić',
              ],
              ['Sposób płatności', 'Za użytkownika na dyżurze', 'Jedna cena za zespół'],
              [
                'Przeprowadzka',
                'Narzędzie Atlassian przenosi do Jira Service Management',
                'Import z Opsgenie w jednym kroku, z możliwością cofnięcia',
              ],
            ],
          },
        ],
      },
      {
        id: 'schedules',
        heading: 'Grafiki i eskalacja',
        blocks: [
          {
            kind: 'p',
            text: 'Oba narzędzia obejmują podstawy: tygodniową rotację, zastępstwa, gdy ktoś jest nieobecny, i eskalację do drugiej osoby, jeśli nikt nie odpowiada.',
          },
          {
            kind: 'p',
            text: 'Oba mogą ograniczyć rotację do określonych godzin i połączyć kilka rotacji w jednym grafiku, w Within24 do sześciu. Within24 pokazuje też luki, zanim nadejdzie noc. Przekazania przesuwasz, przeciągając je w kalendarzu, a przed zapisaniem polityki możesz sprawdzić, kto zostałby obudzony w dowolnej chwili.',
          },
        ],
      },
      {
        id: 'channels',
        heading: 'Jak budzimy ludzi',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie oferuje połączenia telefoniczne, SMS, e-mail i aplikację mobilną. Within24 dzwoni do osoby w jej języku i wysyła wiadomości przez Telegram, Slack i e-mail. Eskalacja kończy się w chwili, gdy ktoś naciśnie „Przejmuję”.',
          },
          {
            kind: 'p',
            text: 'Nie mamy jeszcze SMS ani aplikacji mobilnej. Jeśli Twój zespół od nich zależy, napisz o tym w aplikacji: to decyduje, co zbudujemy dalej.',
          },
        ],
      },
      {
        id: 'integrations',
        heading: 'Integracje',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie ma wiele gotowych integracji. Within24 ma ich mniej: rozumie alerty z Grafana, Prometheus Alertmanager, Zabbix, Sentry, Datadog, Amazon CloudWatch i Uptime Kuma, a każde inne narzędzie może wysłać JSON na adres alertów. Powtarzające się alerty są łączone w jeden incydent. Incydenty mogą pojawiać się w Slacku i Microsoft Teams oraz tworzyć zgłoszenia w Jira lub Linear.',
          },
        ],
      },
      {
        id: 'price',
        heading: 'Cena',
        blocks: [
          {
            kind: 'p',
            text: 'Opsgenie liczy opłatę za użytkownika na dyżurze, więc rachunek rośnie z każdą osobą w grafiku. Within24 liczy za zespół: Starter obejmuje do 5 osób na dyżurze za łącznie 49 € miesięcznie, Team do 20 osób za 149 €. Połączenia telefoniczne są w cenie.',
          },
          { kind: 'links', links: [{ label: 'Porównaj plany', href: '/pricing/' }] },
        ],
      },
      {
        id: 'reporting',
        heading: 'Terminy zgłoszeń w UE',
        blocks: [
          {
            kind: 'p',
            text: 'Jeśli sprzedajesz oprogramowanie lub urządzenia w UE, niektóre incydenty trzeba zgłosić organom w ciągu kilku godzin na mocy Cyber Resilience Act, NIS2 lub RODO. W Within24 oznaczasz incydent jako podlegający zgłoszeniu, a zegary startują obok powiadamiania. Opsgenie nie ma niczego takiego.',
          },
          {
            kind: 'links',
            links: [{ label: 'Oblicz swoje terminy zgłoszeń', href: '/deadlines/' }],
          },
        ],
      },
      {
        id: 'moving',
        heading: 'Przeprowadzka z Opsgenie',
        blocks: [
          {
            kind: 'p',
            text: 'Within24 importuje osoby, zespoły, grafiki, polityki eskalacji i źródła alertów w jednym kroku kluczem tylko do odczytu. Potem widzisz, co przeszło inaczej, i możesz to cofnąć.',
          },
          {
            kind: 'links',
            links: [{ label: 'Jak działa import z Opsgenie', href: '/opsgenie-import/' }],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Czy mogę wypróbować Within24, gdy Opsgenie jeszcze działa?',
        a: 'Tak. Zaimportuj, przez tydzień kieruj alerty do obu narzędzi i wyłącz Opsgenie, gdy nic się nie różni.',
      },
      {
        q: 'Gdzie są moje dane?',
        a: 'Na serwerach w UE.',
      },
      {
        q: 'Czy Within24 działa dla zespołu większego niż 20 osób?',
        a: 'Plany obejmują do 20 osób na dyżurze. Napisz do nas, jeśli jest Was więcej.',
      },
    ],
  },
};
