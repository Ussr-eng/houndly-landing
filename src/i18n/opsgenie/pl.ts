import type { OpsgenieStrings } from './types';

export const pl: OpsgenieStrings = {
  common: {
    breadcrumbHub: 'Koniec wsparcia Opsgenie',
    faqHeading: 'Pytania',
    relatedHeading: 'Odejście z Opsgenie',
    links: {
      end: 'Koniec wsparcia Opsgenie: daty i możliwości',
      import: 'Jak działa import z Opsgenie',
      vs: 'Within24 vs Opsgenie',
      plan: 'Plan migracji w tydzień',
      pricing: 'Cennik',
    },
    source: 'Źródło: Atlassian',
    checked: 'Daty sprawdzone w ogłoszeniu Atlassian {date}.',
    checkedDate: '4 grudnia 2026',
  },
  end: {
    title: 'Koniec wsparcia Opsgenie: co zrobić przed 5 kwietnia 2027',
    description:
      'Opsgenie zostanie wyłączony 5 kwietnia 2027, a nieprzeniesione dane usunięte. Daty, Twoje możliwości i jak przenieść dyżury w jednym kroku.',
    breadcrumb: 'Koniec wsparcia Opsgenie',
    heading: 'Opsgenie zostanie wyłączony 5 kwietnia 2027.',
    headingMuted: 'Przenieś dyżury wcześniej.',
    intro:
      'Tego dnia Atlassian wyłącza Opsgenie i usuwa dane, których nie przeniesiesz. Within24 importuje osoby, zespoły, grafiki i polityki eskalacji w jednym kroku, a import możesz cofnąć.',
    perks: ['Import w jednym kroku', 'Jedna cena dla zespołu', 'Hosting w UE'],
    note: 'Potem naciśnij w aplikacji „Importuj z Opsgenie”. Potrzebujesz klucza API Opsgenie.',
    countdown: {
      label: 'Dni do wyłączenia Opsgenie',
      date: '5 kwietnia 2027',
      over: 'Opsgenie został wyłączony.',
    },
    dates: {
      heading: 'Daty',
      rows: [
        {
          date: '4 czerwca 2025',
          what: 'Koniec sprzedaży. Bez nowych subskrypcji i zmian edycji. Odnowienia są nadal możliwe, jeśli okres kończy się przed 5 kwietnia 2027.',
        },
        {
          date: '5 kwietnia 2027',
          what: 'Koniec wsparcia. Opsgenie zostaje wyłączony, a nieprzeniesione dane są usuwane.',
        },
      ],
      alias:
        'Atlassian nazywa drugą datę „end of support”. Spotkasz też określenie koniec życia Opsgenie, czyli EOL. To ten sam dzień.',
    },
    ways: {
      heading: 'Trzy drogi wyjścia',
      intro: 'Każdy zespół w Opsgenie musi wybrać jedną przed 5 kwietnia 2027.',
      cards: [
        {
          title: 'Jira Service Management',
          text: 'Droga samego Atlassian. Jego narzędzie migracji przenosi większość konfiguracji, a z Opsgenie możesz równolegle korzystać przez 120 dni. Niektóre konfiguracje wymagają ręcznych kroków. Pasuje, jeśli Twoja firma już pracuje w Jirze.',
        },
        {
          title: 'Inne narzędzie do dyżurów',
          text: 'Większość liczy opłatę za każdą osobę na dyżurze, więc rachunek rośnie z zespołem. Zanim podpiszesz, sprawdź, jak przeniesiesz tam grafiki i polityki eskalacji.',
        },
        {
          title: 'Within24',
          text: 'Dyżury dla zespołów od 3 do 20 osób, jedna cena dla zespołu, hosting w UE. Zaimportuj konfigurację z Opsgenie w jednym kroku i cofnij import, jeśli coś się nie zgadza.',
        },
      ],
      ours: 2,
    },
    steps: {
      heading: 'Przeprowadzka w jednym kroku',
      intro: 'Import raz odczytuje Twoje konto Opsgenie i tworzy wszystko naraz.',
      items: [
        {
          title: 'Wklej klucz API Opsgenie',
          text: 'Wystarczy klucz do odczytu. Używamy go do importu i nie zapisujemy.',
        },
        {
          title: 'Zobacz, jak przechodzi każda część',
          text: 'Osoby, zespoły, grafiki, polityki eskalacji i źródła alertów. Jeśli coś się nie uda, nic się nie zmienia.',
        },
        {
          title: 'Sprawdź i przetestuj',
          text: 'Przejrzyj grafiki, wyślij alert testowy, potem skieruj alerty do Within24. Zmiana planów? Cofnij import.',
        },
      ],
      more: 'Jak działa import z Opsgenie',
    },
    faq: [
      {
        q: 'Czy mogę korzystać z Opsgenie do kwietnia 2027?',
        a: 'Tak. Odnowienia są możliwe, o ile okres kończy się przed 5 kwietnia 2027. Po tej dacie produktu już nie ma.',
      },
      {
        q: 'Co stanie się z moimi danymi, jeśli nic nie zrobię?',
        a: 'Atlassian usuwa nieprzeniesione dane z Opsgenie, gdy wyłącza produkt 5 kwietnia 2027.',
      },
      {
        q: 'Czy muszę przejść na Jira Service Management?',
        a: 'Nie. To droga, którą proponuje Atlassian, a nie obowiązek. Możesz przejść na dowolne narzędzie do dyżurów.',
      },
      {
        q: 'Co przenosi import do Within24?',
        a: 'Osoby, zespoły, grafiki (jeden na rotację z Opsgenie), polityki eskalacji i źródła alertów. Każde źródło dostaje nowy adres alertów. Heartbeaty i ograniczenia czasowe nie są importowane.',
      },
      {
        q: 'Czy mój klucz API Opsgenie jest przechowywany?',
        a: 'Nie. Służy do odczytu konta podczas importu, potem go odrzucamy. Później możesz usunąć klucz w Opsgenie.',
      },
      {
        q: 'Ile trwa przeprowadzka?',
        a: 'Sam import trwa zwykle poniżej minuty. Zaplanuj tydzień: prowadź oba narzędzia równolegle, potem przetestuj nocny alert z prawdziwą osobą na dyżurze.',
      },
    ],
  },
  import: {
    title: 'Import konfiguracji z Opsgenie do Within24 w jednym kroku',
    description:
      'Wklej klucz API Opsgenie i przenieś osoby, zespoły, grafiki, polityki eskalacji i źródła alertów. Zobacz, co się zmienia i jak cofnąć import.',
    breadcrumb: 'Import z Opsgenie',
    heading: 'Przenieś konfigurację z Opsgenie',
    headingMuted: 'w jednym kroku.',
    intro:
      'Wklej klucz API, naciśnij „Importuj z Opsgenie”, a osoby, zespoły, grafiki, polityki eskalacji i źródła alertów powstaną naraz. Jeśli coś się nie zgadza, cofnij import.',
    perks: ['Klucz tylko do odczytu', 'Zwykle poniżej minuty', 'Cofniesz w każdej chwili'],
    note: 'Import znajdziesz w aplikacji w „Import z Opsgenie”. Uruchomić go może tylko właściciel przestrzeni.',
    steps: {
      heading: 'Jak to działa',
      key: {
        title: 'Utwórz klucz do odczytu w Opsgenie',
        items: [
          'W Opsgenie otwórz Settings → API key management.',
          'Dodaj nowy klucz API z dostępem Read i Configuration. Nie potrzebuje Create, Update ani Delete.',
          'Wklej go w Within24 i wybierz, gdzie jest Twoje konto: UE (app.eu.opsgenie.com) lub US (app.opsgenie.com).',
        ],
        after:
          'Klucz służy raz do odczytu konta, potem o nim zapominamy. Po wszystkim możesz go usunąć w Opsgenie.',
      },
      watch: {
        title: 'Zobacz, jak przechodzi każda część',
        text: 'Osoby, zespoły, grafiki, polityki eskalacji i źródła alertów przechodzą jedna po drugiej. Zwykle trwa to poniżej minuty, przy dużym koncie kilka minut. Jeśli któraś część się nie uda, nic się nie zmienia, a nasz zespół od razu o tym wie.',
      },
      check: {
        title: 'Sprawdź, co przeszło inaczej',
        text: 'Opsgenie i Within24 nie pasują do siebie jeden do jednego. Po imporcie widzisz krótką listę tego, co zmieniło się po drodze, na przykład:',
        columns: ['W Opsgenie', 'W Within24'],
        rows: [
          ['Grafik z kilkoma rotacjami', 'Jeden grafik na rotację'],
          ['Dyżur tylko w określonych godzinach', 'Dyżur przez całą dobę; możesz to zmienić'],
          ['„Next” lub „previous” na dyżurze', 'Osoba, która ma dyżur w tej chwili'],
          ['„Team admins” w polityce', 'Wszyscy członkowie zespołu'],
          ['Kilka reguł routingu dla zespołu', 'Reguła domyślna'],
          ['Integracja z innym kontem Opsgenie (MSP)', 'Nie jest importowana'],
          ['Heartbeaty', 'Nie są importowane; utwórz je ponownie w Heartbeats'],
        ],
      },
      point: {
        title: 'Skieruj alerty do Within24',
        text: 'Każde źródło alertów dostaje nowy adres. Skopiuj go od razu, bo pokazujemy go raz, i wklej w Grafanie, Sentry, CloudWatch lub tam, skąd alerty szły do Opsgenie. Zostaw Opsgenie na tydzień, potem go wyłącz.',
      },
    },
    undo: {
      title: 'Cofnij, jeśli trzeba',
      text: '„Cofnij import” usuwa osoby, zespoły, grafiki, polityki i usługi utworzone przez ten import. To, co było w przestrzeni wcześniej, zostaje. Zmieniłeś coś w Opsgenie? Odczytaj je ponownie: powstanie tylko to, co nowe.',
    },
    faq: [
      {
        q: 'Czy mój klucz API jest przechowywany?',
        a: 'Nie. Służy do odczytu konta podczas importu, potem go odrzucamy.',
      },
      {
        q: 'A jeśli Opsgenie nie pozwoli odczytać wszystkiego?',
        a: 'Zobaczysz, której części brakowało. Kopię tego, co przysłał Opsgenie, nigdy klucza, trzymamy 14 dni, żeby znaleźć problem.',
      },
      {
        q: 'Czy ludzie od razu dostają alerty?',
        a: 'Tak, e-mailem, dopóki nie połączą Telegrama. Połączenia idą na numer z Opsgenie, jeśli tam był.',
      },
      {
        q: 'Czy są limity?',
        a: 'Polityka zachowuje do 10 kroków i 5 powtórzeń, rotacja do 100 osób. Wszystko, co obcięliśmy, widać na liście po imporcie.',
      },
    ],
  },
  vs: {
    title: 'Within24 vs Opsgenie: dyżury dla małych zespołów',
    description:
      'Within24 i Opsgenie dla zespołu od 3 do 20 osób: grafiki, eskalacja, połączenia, cena za zespół, hosting w UE i czego jeszcze nie mamy.',
    breadcrumb: 'Within24 vs Opsgenie',
    heading: 'Within24 vs Opsgenie.',
    headingMuted: 'To, czego mały zespół używa co noc.',
    intro:
      'Opsgenie robi dużo i zostanie wyłączony 5 kwietnia 2027. Within24 robi to, czego mały zespół potrzebuje w nocy, za jedną cenę dla zespołu. Oto gdzie się pokrywają, a gdzie nie.',
    perks: ['Import z Opsgenie w jednym kroku', 'Połączenia w cenie', 'Hosting w UE'],
    note: 'Wolisz najpierw poczytać?',
    table: {
      heading: 'Obok siebie',
      intro:
        'To, co oferuje Opsgenie, pochodzi ze stron Atlassian; to, co oferuje Within24, jest dziś w aplikacji.',
      columns: ['', 'Opsgenie', 'Within24'],
      rows: [
        { what: 'Dostępny po 5 kwietnia 2027', them: 'Nie', us: 'Tak', usWins: true },
        {
          what: 'Grafiki i rotacje',
          them: 'Tak, z ograniczeniami czasowymi',
          us: 'Tygodniowe grafiki, zamiany i zastępstwa, edytowane w kalendarzu',
        },
        {
          what: 'Polityki eskalacji',
          them: 'Tak',
          us: 'Kroki do osoby, grafiku lub zespołu, z podglądem, co się stanie',
        },
        {
          what: 'Połączenia telefoniczne',
          them: 'Tak',
          us: 'Tak, w języku danej osoby, w każdym płatnym planie',
        },
        { what: 'SMS', them: 'Tak', us: 'Jeszcze nie' },
        {
          what: 'Aplikacja mobilna',
          them: 'Tak',
          us: 'Jeszcze nie; zamiast niej Telegram, Slack i e-mail',
        },
        { what: 'Heartbeaty', them: 'Tak', us: 'Tak' },
        {
          what: 'Integracje',
          them: 'Wiele gotowych',
          us: 'Jeden webhook alertów dla wszystkiego, co wysyła HTTP',
        },
        {
          what: 'Unijne terminy zgłoszeń (CRA, NIS2, RODO)',
          them: 'Nie',
          us: 'Tak, gdy incydent trzeba zgłosić',
          usWins: true,
        },
        { what: 'Rozliczenie', them: 'Za użytkownika', us: 'Jedna cena dla zespołu', usWins: true },
        {
          what: 'Przeprowadzka',
          them: 'Narzędzie Atlassian przenosi Cię do Jira Service Management',
          us: 'Import z Opsgenie w jednym kroku, z cofnięciem',
          usWins: true,
        },
      ],
    },
    pick: {
      them: {
        title: 'Droga Atlassian pasuje, jeśli',
        items: [
          'Twoja firma już pracuje w Jirze i chce mieć tam dyżury.',
          'Już dziś potrzebujesz SMS, aplikacji mobilnej lub dziesiątek gotowych integracji.',
        ],
      },
      us: {
        title: 'Within24 pasuje, jeśli',
        items: [
          'Na dyżurze jest od 3 do 20 osób i chcesz jeden rachunek za zespół.',
          'Chcesz przenieść konfigurację w minutę, a nie w projekcie.',
          'Sprzedajesz oprogramowanie w UE i chcesz terminy CRA, NIS2 i RODO obok powiadomień.',
          'Chcesz trzymać dane w UE.',
        ],
      },
    },
    faq: [
      {
        q: 'Czy mogę wypróbować Within24, gdy Opsgenie jeszcze działa?',
        a: 'Tak. Zaimportuj, przez tydzień wysyłaj alerty do obu narzędzi i wyłącz Opsgenie, gdy nic się nie różni.',
      },
      {
        q: 'Czy dodacie SMS i aplikację mobilną?',
        a: 'Są na naszej liście. Daj znać w aplikacji, jeśli ich potrzebujesz, a napiszemy, gdy będą gotowe.',
      },
      {
        q: 'Gdzie są moje dane?',
        a: 'Na serwerach w UE.',
      },
      {
        q: 'Ile to kosztuje?',
        a: 'Starter obejmuje do 5 osób na dyżurze za 49 € miesięcznie łącznie, Team do 20 za 149 €. Nie płacisz za osobę.',
      },
    ],
  },
};
