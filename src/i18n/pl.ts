// Polish UI strings: a full translation of en.ts. Typed as UiStrings, so a key missing here
// fails the build. Legal facts are the same as in English (articles, dates, numbers); only the
// wording is translated. Links in hrefs stay English paths: non-English pages get them rewritten
// to /pl/… at build time (src/middleware.ts).
import type { PrivacySection, UiStrings } from './en';

export const pl: UiStrings = {
  skipToContent: 'Przejdź do treści',
  language: {
    short: 'PL',
    name: 'Polski',
    switcherLabel: 'Język',
    hint: {
      text: 'Ta strona jest dostępna także po polsku.',
      link: 'Czytaj po polsku',
      close: 'Zamknij',
    },
  },
  nav: {
    label: 'Nawigacja główna',
    home: 'Strona główna',
    oncall: 'Dyżury',
    reporting: 'Zgłoszenia w UE',
    opsgenie: 'Alternatywa dla Opsgenie',
    calculator: 'Kalkulator terminów',
    guides: 'Poradniki',
    kit: 'Incident Kit',
    pricing: 'Cennik',
    logIn: 'Zaloguj się',
    startFree: 'Zacznij za darmo',
    product: 'Produkt',
    resources: 'Materiały',
    menu: 'Menu',
    signIn: 'Zaloguj się',
    signUp: 'Załóż konto',
    faq: 'FAQ',
    notes: {
      oncall: 'Grafiki dyżurów, eskalacja, telefony',
      reporting: 'Terminy CRA, NIS2 i RODO',
      opsgenie: 'Import przed 5 kwietnia 2027',
      guides: 'Poradniki o CRA, NIS2 i dyżurach',
      calculator: 'Wszystkie terminy zgłoszeń w UE, za darmo',
      kit: 'Szablony zgłoszeń i listy kontrolne',
      faq: 'Krótkie odpowiedzi',
    },
  },
  consent: {
    title: 'Reklamowe pliki cookie',
    text: 'Tylko po to, by wiedzieć, które reklamy przyprowadzają ludzi do Within24.',
    note: 'Bez twojej zgody nic od Google się nie ładuje.',
    allow: 'Zezwól',
    deny: 'Odrzuć',
    privacy: 'Szczegóły',
  },
  footer: {
    cookieSettings: 'Ustawienia cookie',
    rulesVersion: 'Reguły {version}',
    rulesUnverified: 'jeszcze niesprawdzone z tekstami urzędowymi',
    rulesVerified: 'sprawdzone {date}',
    links: 'Informacje prawne',
    privacy: 'Prywatność',
    legal: 'Nota prawna',
    craHeading: 'CRA',
    craLinks: {
      asks: 'Czego wymaga CRA',
      dates: 'Kluczowe daty',
      reports: 'Trzy zgłoszenia',
      scope: 'Czy dotyczy Ciebie',
    },
    oncallHeading: 'Dyżury',
    oncallLinks: {
      overview: 'Jak działają dyżury',
      rotas: 'Grafiki',
      support: 'Od wsparcia do programisty',
      opsgenie: 'Alternatywa dla Opsgenie',
    },
    toolsHeading: 'Narzędzia',
    faq: 'FAQ',
  },
  breadcrumbs: { label: 'Ścieżka nawigacji', home: 'Strona główna', guides: 'Poradniki' },
  guides: {
    title: 'Poradniki o zgłaszaniu incydentów w UE i dyżurach',
    description:
      'Proste poradniki o terminach zgłoszeń z CRA, NIS2 i RODO oraz o dyżurach w Twoim zespole. Każdy cytuje teksty urzędowe.',
    intro:
      'Czego wymaga prawo, gdy coś pójdzie nie tak, i jak Twój zespół pozostaje gotowy odpowiedzieć o 3 w nocy. Każde stwierdzenie prawne odsyła do artykułu, z którego pochodzi.',
    topics: { law: 'Zgłoszenia według prawa UE', 'on-call': 'Prowadzenie dyżurów' },
    faqLink: 'Krótkie odpowiedzi: najczęstsze pytania',
  },
  guide: {
    lastVerified: 'Ostatnio sprawdzono',
    notVerified: 'Jeszcze niesprawdzone z tekstami urzędowymi',
    sources: 'Źródła',
    related: 'Powiązane poradniki',
    calculatorCta: 'Oblicz swoje terminy',
    published: 'Opublikowano',
    updated: 'Zaktualizowano',
    readInThisLanguage: 'Przeczytaj ten poradnik po polsku',
    readTime: '{n} min czytania',
    onPage: 'Na tej stronie',
    inShort: 'W skrócie',
    keepReading: 'Czytaj dalej',
    startFree: 'Zacznij za darmo',
    product: {
      'on-call': {
        heading: 'Wprowadź to w życie z Within24',
        text: 'Grafiki dyżurów w kalendarzu, który pokazuje luki, eskalacja, którą przetestujesz przed nocą, gdy będzie potrzebna, i połączenia w języku każdej osoby. Jedna cena za zespół, pierwszy miesiąc za darmo.',
        secondary: 'Jak działają dyżury',
        side: 'Dyżury dla całego zespołu w jednej cenie. Pierwszy miesiąc za darmo, bez karty.',
      },
      law: {
        heading: 'Terminy liczą się od chwili, gdy wiesz',
        text: 'Oznacz incydent w Within24 jako podlegający zgłoszeniu, a terminy z CRA, NIS2 i RODO ruszą od chwili, gdy się o nim dowiedziałeś, z projektem każdego zgłoszenia do sprawdzenia i wysłania.',
        secondary: 'Oblicz swoje terminy',
        side: 'Terminy zgłoszeń wbudowane w dyżury. Pierwszy miesiąc za darmo, bez karty.',
      },
    },
  },
  deadlinesPage: {
    title: 'Kalkulator terminów zgłaszania incydentów w UE',
    description:
      'Oblicz terminy zgłoszenia incydentu z CRA, NIS2 i RODO w swojej strefie czasowej. Za darmo, bez rejestracji.',
    appName: 'Kalkulator terminów {site}',
    lead: 'Podaj, kiedy dowiedziałeś się o aktywnie wykorzystywanej podatności lub incydencie. Otrzymasz każdy termin zgłoszenia z Cyber Resilience Act (CRA), NIS2 i RODO w swojej strefie czasowej i w strefie organu.',
  },
  notFound: {
    title: 'Nie znaleziono strony',
    body: 'Ta strona nie istnieje albo została przeniesiona.',
  },
  bridge: {
    heading: 'Terminy obliczone. Kto wstanie o 3 w nocy?',
    intro: 'Within24 pilnuje tych zegarów za Twój zespół.',
    steps: [
      'Zarejestruj incydent raz. Startuje każdy zegar prawny, który ma zastosowanie.',
      'Przed każdym terminem osoba dyżurna jest powiadamiana, aż ktoś potwierdzi.',
      'AI przygotowuje projekt każdego zgłoszenia na podstawie incydentu; sprawdzasz go i składasz.',
    ],
    link: 'Zobacz plany',
  },
  form: {
    email: 'E-mail',
    required: '(wymagane)',
    optional: '(opcjonalnie)',
    company: 'Firma',
    productType: 'Rodzaj produktu',
    productTypeNone: 'Wybierz…',
    productTypes: {
      mobile: 'Aplikacja mobilna',
      desktop: 'Oprogramowanie desktopowe',
      self_hosted: 'Oprogramowanie self-hosted lub on-prem',
      iot: 'Urządzenie połączone lub IoT',
      sdk: 'SDK lub biblioteka',
      saas: 'Tylko SaaS',
      other: 'Inne',
    },
    productTypeQuestion: 'Co dostarczasz?',
    interest: 'Czego potrzebujesz najpierw?',
    interests: { oncall: 'Dyżury', cra: 'Zgłoszenia CRA', both: 'Obu' },
    companySize: 'Wielkość firmy',
    companySizes: {
      '1-9': '1–9',
      '10-49': '10–49',
      '50-249': '50–249',
      '250+': '250+',
    },
    oncallTool: 'Dyżury dziś',
    oncallTools: {
      pagerduty: 'PagerDuty',
      opsgenie: 'Opsgenie',
      grafana_oncall: 'Grafana OnCall',
      other_tool: 'Inne narzędzie',
      phone_chat: 'Telefon lub czat',
      nobody: 'Nikt nie ma dyżuru',
    },
    sellsEu: 'Czy sprzedajesz w UE?',
    sellsEuOptions: { yes: 'Tak', no: 'Nie', unsure: 'Nie wiem' },
    channels: 'Jakich kanałów potrzebujesz?',
    channelsHint: '(opcjonalnie, dowolne)',
    channelLabels: {
      phone_call: 'Połączenie telefoniczne',
      sms: 'SMS',
      telegram: 'Telegram',
      email: 'E-mail',
      app_push: 'Powiadomienie push',
    },
    note: 'Coś jeszcze?',
    noteHint: 'Na przykład co najbardziej boli w Twoich dyżurach dziś. Do 300 znaków.',
    laws: 'Obowiązujące przepisy',
    lawLabels: { CRA: 'CRA', NIS2: 'NIS2', GDPR: 'RODO', unsure: 'Nie wiem' },
    honeypot: 'Zostaw to pole puste',
    sending: 'Wysyłanie…',
    errors: {
      summary: 'Sprawdź zaznaczone pola.',
      required: 'Wpisz swój adres e-mail.',
      invalid: 'Wpisz poprawny adres e-mail, np. imie@firma.pl.',
      too_long: 'To jest za długie.',
      verification:
        'Nie udało się potwierdzić, że to zgłoszenie pochodzi od człowieka. Spróbuj ponownie.',
      unavailable: 'Zapisy są teraz niedostępne. Spróbuj ponownie później.',
      network: 'Nie udało się wysłać formularza. Sprawdź połączenie i spróbuj ponownie.',
    },
    privacyNote: 'Używamy Twoich danych tylko do tego, co opisuje ten formularz. Zobacz {link}.',
    privacyLink: 'politykę prywatności',
  },
  kit: {
    title: 'Incident Kit do zgłaszania incydentów z CRA',
    description:
      'Szablony trzech zgłoszeń CRA, lista kontrolna platformy ENISA i runbook na pierwszą godzinę incydentu podlegającego zgłoszeniu. Za darmo, na e-mail.',
    intro:
      'Szablony i listy kontrolne na pierwsze godziny incydentu podlegającego zgłoszeniu. Za darmo, wysyłane na e-mail.',
    insideHeading: 'Co jest w środku',
    items: [
      {
        name: 'Szablony zgłoszeń',
        text: 'Wczesne ostrzeżenie, powiadomienie i sprawozdanie końcowe.',
      },
      {
        name: 'Lista gotowości',
        text: 'Do pojedynczej platformy zgłoszeń ENISA (SRP): co mieć gotowe przed zgłoszeniem.',
      },
      {
        name: 'Runbook pierwszych 60 minut',
        text: 'Kto co robi w pierwszej godzinie po tym, jak się dowiedziałeś.',
      },
    ],
    formHeading: 'Odbierz kit',
    news: 'Wysyłajcie mi też nowości o produkcie (mniej więcej raz w miesiącu). Mogę zrezygnować w każdej chwili.',
    submit: 'Wyślijcie mi kit',
    nextHeading: 'Co dalej',
    next: [
      'Potwierdź adres e-mail linkiem, który wyślemy.',
      'Kit przyjdzie e-mailem.',
      'Nie udostępniamy Twojego adresu.',
    ],
    success: 'Prawie gotowe. Sprawdź skrzynkę i potwierdź adres e-mail, aby otrzymać kit.',
    checkEmail: {
      title: 'Sprawdź skrzynkę',
      description: 'Potwierdź adres e-mail, aby otrzymać Incident Kit.',
      body: 'Wysłaliśmy Ci link potwierdzający. Otwórz go, aby otrzymać Incident Kit e-mailem.',
      hint: 'Po kilku minutach nic nie ma? Sprawdź folder spam.',
      back: 'Wróć do kalkulatora terminów',
    },
    confirmed: {
      title: 'Adres potwierdzony',
      description: 'Twój adres e-mail jest potwierdzony. Incident Kit jest w drodze.',
      body: 'Dziękujemy. Incident Kit jest w drodze do Twojej skrzynki.',
      back: 'Wróć do kalkulatora terminów',
    },
  },
  pricing: {
    title: 'Cennik',
    // <title> and the link preview; the breadcrumb and menus keep the short title.
    metaTitle: 'Cennik: dyżury dla całego zespołu w jednej cenie',
    // The page heading on /pricing/.
    heading: 'Dyżury dla całego zespołu w jednej cenie',
    description:
      'Za darmo do 3 osób. 49 € miesięcznie do 5 osób, 149 € do 20. Telefony, eskalacja i terminy zgłoszeń w UE w cenie. Bez karty.',
    intro:
      'Każda nowa przestrzeń robocza ma przez pierwszy miesiąc wszystko z planu Team. Potem zostaje w planie Free, dopóki nie wybierzesz planu. Nic nie jest usuwane.',
    perMonth: '/ mies.',
    noPayment: 'Plan Free bez daty końca: do 3 osób i 10 połączeń miesięcznie. Bez karty.',
    choose: 'Zacznij za darmo z planem {plan}',
    useCalculator: 'Użyj kalkulatora',
    perTeam:
      'Ceny są za zespół, nie za osobę: Starter obejmuje do {people} osób dyżurnych za łącznie {price} € miesięcznie.',
    callsFairUse:
      'Połączenia są wliczone w ramach uczciwego użytkowania. Jeśli w danym miesiącu będzie ich więcej, nadal dzwonimy, a do Ciebie napiszemy, żeby ustalić wyższy limit.',
    priceLock:
      'Zespoły, które zaczną we wczesnym dostępie, zachowują tę cenę przez 12 miesięcy od startu płatnych planów.',
    consultant: 'Jesteś konsultantem z kilkoma klientami? Napisz nam na czacie pomocy w aplikacji.',
    pagerDuty:
      'Używasz już PagerDuty albo Opsgenie? Starter z nimi współpracuje: wysyłaj alerty przez webhook.',
    oncallOnly:
      'Potrzebujesz tylko dyżurów? Każdy plan działa bez części CRA: zegary prawne startują dopiero, gdy oznaczysz incydent jako podlegający zgłoszeniu.',
    soonLabel: 'Wkrótce',
    recommended: 'Polecany',
    perTeamMonth: '/ mies. za zespół',
    planSize: 'Do {people} osób dyżurnych · {calls} połączeń miesięcznie',
    included: 'W cenie',
    everythingIn: 'Wszystko z planu {plan}, a do tego',
    perks: ['Plan Free bez daty końca', 'Pierwszy miesiąc ze wszystkim z planu Team', 'Bez karty'],
    freePeriod: 'bez karty, bez daty końca',
    freeSize: 'Do {people} osób · {calls} połączeń miesięcznie',
    chooseFree: 'Zacznij za darmo',
    faq: [
      {
        q: 'Co się dzieje po darmowym miesiącu?',
        a: 'Jeśli masz do 3 osób, 5 kontroli URL i 5 kontroli heartbeat, przestrzeń robocza przechodzi na plan Free i działa dalej. Jeśli masz więcej, zostaje wstrzymana, dopóki nie wybierzesz planu albo nie usuniesz tego, co przekracza limit. Konfiguracja zostaje w obu przypadkach.',
      },
      {
        q: 'Co się dzieje, gdy 10 darmowych połączeń się skończy?',
        a: 'Alerty nadal przychodzą przez Telegram, e-mail i powiadomienia przeglądarki. Połączenia wracają pierwszego dnia następnego miesiąca albo od razu w płatnym planie.',
      },
      {
        q: 'Czy możemy zostać w planie Free na zawsze?',
        a: 'Tak. Free nie ma daty końca. Prosimy o płatność, gdy zespół przekroczy 3 osoby albo potrzebuje więcej połączeń.',
      },
    ],
    freeTools: 'Darmowe narzędzia',
    freeToolsText: 'Kalkulator terminów i poradniki. Bez rejestracji.',
    plans: {
      free: {
        name: 'Free',
        description: 'Dla zespołu do 3 osób, tak długo, jak chcesz.',
        features: [
          'Grafiki dyżurów i eskalacja telefonem, przez Telegram i e-mail',
          'Webhooki alertów i import z Opsgenie',
          '{checks} kontroli URL i {heartbeats} kontroli heartbeat dla zadań cron',
          'Terminy CRA, NIS2 i RODO',
          'Tablica incydentu odświeżana na żywo',
        ],
        soon: [],
      },
      starter: {
        name: 'Starter',
        description: 'Dla jednego zespołu produktowego do 5 osób.',
        features: [
          '1 produkt',
          'Webhooki alertów',
          'Eskalacja przez połączenie, Telegram i e-mail',
          'Import z Opsgenie',
          'Zegary CRA, NIS2 i RODO',
          'Projekty każdego zgłoszenia od AI',
          'AI na tablicy incydentu: pytania, analiza logu, zadania na później',
        ],
        soon: [],
      },
      team: {
        name: 'Team',
        description: 'Dla zespołów z działem wsparcia i kilkoma produktami.',
        features: [
          'Bez limitu produktów',
          'Wstępna ocena każdego alertu przez AI',
          'Przycisk „Zadzwoń do programisty” dla wsparcia',
        ],
        soon: ['Eksport audytowy'],
      },
    },
    formHeading: 'Dołącz do wczesnego dostępu',
    formIntro:
      'Napiszemy, gdy Twój plan będzie gotowy. Kilka szybkich kliknięć, żebyśmy najpierw zbudowali to, co trzeba. Bez płatności.',
    plan: 'Plan',
    planNone: 'Jeszcze nie wiem',
    submit: 'Dołącz do wczesnego dostępu',
    success:
      'Sprawdź skrzynkę, aby potwierdzić. Skontaktujemy się przed startem; wtedy zdecydujesz, czy kupić.',
    thanks: {
      title: 'Potwierdź e-mail, aby dołączyć do wczesnego dostępu',
      description: 'Potwierdź adres e-mail, aby dołączyć do listy wczesnego dostępu.',
      body: 'Sprawdź skrzynkę, aby potwierdzić. Skontaktujemy się przed startem; wtedy zdecydujesz, czy kupić.',
      back: 'Wróć do cennika',
    },
    confirmed: {
      title: 'Jesteś na liście wczesnego dostępu',
      description: 'Twój adres e-mail jest potwierdzony dla wczesnego dostępu do Within24.',
      body: 'Dziękujemy. Skontaktujemy się przed startem.',
      back: 'Wróć do kalkulatora terminów',
    },
  },
  home: {
    title: 'Within24: dyżury i incydenty w UE, jedna cena za zespół',
    description:
      'Dyżury dla całego zespołu w jednej cenie: 49 € miesięcznie do 5 osób. Telefony, eskalacja, import z Opsgenie i terminy CRA, NIS2 i RODO.',
    heading: 'Dyżury dla całego zespołu.',
    headingMuted: 'Jedna cena.',
    intro:
      '49 € miesięcznie do 5 osób, nie za osobę. Telefony, eskalacja i terminy zgłoszeń w UE w cenie.',
    primary: 'Zacznij za darmo',
    secondary: 'Oblicz terminy zgłoszeń',
    status: 'Pierwszy miesiąc za darmo, 10 połączeń w cenie. Bez karty.',
    guide: {
      label: 'Opisz swój problem. W kilka sekund zobaczysz, czy go rozwiązujemy.',
      hint: 'Enter wysyła pytanie. Shift+Enter zaczyna nową linię.',
      examples: [
        'Odchodzimy z Opsgenie przed kwietniem i potrzebujemy połączeń w nocy',
        'Wsparcie nie ma jak obudzić programisty',
        'Sprzedajemy urządzenie w UE. Co zgłaszamy w ramach CRA?',
        'Jedna burza alertów budzi trzy osoby naraz',
      ],
      button: 'Zapytaj przewodnika AI',
      buttonBusy: 'AI odpowiada',
      tryLabel: 'Spróbuj:',
      chips: [
        {
          label: 'Odejście z Opsgenie',
          text: 'Jesteśmy zespołem 8 inżynierów i odchodzimy z Opsgenie przed kwietniem. Potrzebujemy grafików, eskalacji i połączeń telefonicznych.',
        },
        {
          label: 'Zgłoszenia CRA',
          text: 'Sprzedajemy w UE urządzenie połączone z siecią i musimy zgłaszać podatności w ramach CRA.',
        },
        {
          label: 'Wsparcie musi dotrzeć do programisty',
          text: 'Nasz dział wsparcia potrzebuje sposobu, by w nocy zadzwonić do dyżurnego programisty.',
        },
      ],
      thinking: 'Porównujemy Twój problem z każdym modułem',
      verdicts: {
        fits: 'Pasuje',
        partly: 'Pasuje częściowo',
        not_yet: 'Jeszcze nie',
        not_for_us: 'Tym się nie zajmujemy',
        off_topic: 'Nie na temat',
      },
      offTopic:
        'Odpowiadam tylko na jedno pytanie: czy Within24 rozwiąże Twój problem. Opisz, czego potrzebuje Twój zespół, na przykład jak budzicie się w nocy albo jakie zgłoszenia musicie składać.',
      statuses: {
        available: 'Dostępne',
        building: 'W budowie',
        next: 'Wkrótce',
        not_planned: 'Nie planujemy',
        unknown: 'Zapytamy zespół',
      },
      emailLabel: 'Otrzymaj pełną analizę e-mailem',
      emailHint: 'Który plan pasuje, co skonfigurować najpierw i czego jeszcze nie ma.',
      emailPlaceholder: 'ty@firma.pl',
      emailButton: 'Wyślijcie mi analizę',
      emailSending: 'Wysyłanie…',
      consent:
        'Analizę wysyłamy od razu. Za pierwszym razem drugi e-mail poprosi o potwierdzenie miejsca we wczesnym dostępie.',
      privacy: 'Polityka prywatności',
      sent: {
        heading: 'Sprawdź skrzynkę.',
        text: 'Pełna analiza jest w drodze.',
      },
      again: 'Zapytaj o coś innego',
      left: 'Możesz zadać do {max} pytań dziennie. Dziś zostało: {left}.',
      lastOne: 'Możesz zadać do {max} pytań dziennie. To było ostatnie na dziś.',
      errors: {
        short: 'Najpierw opisz problem w kilku słowach.',
        email: 'Wpisz poprawny adres e-mail.',
        network: 'Brak połączenia. Sprawdź internet i spróbuj ponownie.',
        robot:
          'Nie udało się potwierdzić, że nie jesteś robotem. Odśwież stronę i spróbuj ponownie.',
        tooMany: 'Możesz zadać do 5 pytań dziennie. Wróć jutro.',
        expired: 'Ta odpowiedź wygasła. Zapytaj ponownie.',
        already: 'Już wysłaliśmy tę analizę. Sprawdź skrzynkę.',
        unavailable: 'Przewodnik AI jest teraz niedostępny. Spróbuj ponownie później.',
      },
    },
    start: {
      label: 'Służbowy e-mail',
      placeholder: 'Twój służbowy e-mail',
      button: 'Zacznij za darmo',
      perks: ['Pierwszy miesiąc za darmo', 'Bez karty', 'Hosting w UE'],
      opsgenie:
        'Odchodzisz z Opsgenie przed 5 kwietnia 2027? Zaimportuj osoby, grafiki dyżurów i polityki eskalacji w aplikacji.',
      opsgenieLink: 'Jak działa import',
    },
    showcase: {
      label: 'Ekrany Within24',
      slide: 'Ekran {n} z {total}',
      prev: 'Poprzedni ekran',
      next: 'Następny ekran',
      show: 'Pokaż ekran {n}',
      captions: {
        incidents: 'Jeden problem, jeden incydent, jasny następny krok',
        oncall: 'Kto ma dyżur, z lukami wykrytymi przed nocą',
        escalation: 'Zobacz, co się stanie, zanim się stanie',
        clocks: 'Terminy CRA, NIS2 i RODO startują razem z incydentem',
        import: 'Zaimportowane w jednym kroku, z cofnięciem',
        board: 'Cały incydent na jednej tablicy, AI czyta log',
      },
    },
    screens: {
      escalation: {
        rows: [
          { when: 'od razu', who: 'Mia Novak', how: 'Telegram, e-mail' },
          { when: 'po 5 min', who: 'Mia Novak', how: 'telefon' },
          { when: 'po 15 min', who: 'Zespół Backend', how: 'telefon, Telegram, e-mail' },
          { when: 'po 30 min', who: 'Ostatnie wezwanie', how: 'właściciele przestrzeni' },
        ],
      },
      import: {
        counts: ['osoby', 'zespoły', 'grafiki', 'polityki eskalacji'],
      },
    },
    worksWith: {
      label: 'Przyjmuje alerty z Twojego stacku, dociera do ludzi tam, gdzie są',
      names: ['Grafana', 'Prometheus', 'Zabbix', 'Sentry', 'Slack', 'Microsoft Teams', 'Telegram'],
    },
    compare: {
      heading: 'Płać za zespół.',
      headingMuted: 'Nie za każdą osobę w grafiku.',
      text: 'Dodaj nowego inżyniera do grafiku, a rachunek się nie zmieni. Połączenia telefoniczne są w cenie.',
      euro: '{n} €',
      dollar: '{n} $',
      link: 'Zobacz cennik',
      size: 'Osoby na dyżurze',
      perPerson: 'Narzędzie z ceną za osobę',
      ours: 'Within24 {plan}',
      perMonth: '/ miesiąc',
      note: 'Szacunek przy {price} za osobę miesięcznie, płatne rocznie. Starter obejmuje do {starter} osób, Team do {team}.',
    },
    features: {
      heading: 'Co dzieje się o 3 w nocy',
      prev: 'Poprzednie karty',
      next: 'Następne karty',
      link: 'Jak działają dyżury',
      fit: 'Pasuje do Twojego problemu',
      calls: {
        title: 'Telefony, aż ktoś odbierze',
        text: 'Najpierw Telegram i e-mail, potem telefon. Kończy się, gdy tylko ktoś przejmie incydent.',
        rows: [
          { what: 'Telegram do Mii', state: 'wysłano' },
          { what: 'Dzwonię do Mii', state: 'dzwoni' },
          { what: 'Mia: „Przejmuję”', state: 'eskalacja stop' },
        ],
      },
      rota: {
        title: 'Grafiki, które same znajdują luki',
        text: 'Przeciągaj dyżury w kalendarzu, zastąp chorobowe, zamień tydzień. Dyżury trafiają do Twojego kalendarza.',
        days: ['P', 'W', 'Ś', 'C', 'P', 'S', 'N'],
        gap: 'Nikt nie dyżuruje od pt. 19:00 do sob. 09:00',
      },
      escalation: {
        title: 'Eskalacja, którą możesz przetestować',
        text: 'Wybierz godzinę i zobacz dokładnie, kto zostałby obudzony, jak i kiedy, zanim to się wydarzy.',
      },
      opsgenie: {
        title: 'Odejdź z Opsgenie',
        text: 'Zaimportuj osoby, grafiki i eskalację w jednym kroku. Cofnij import usuwa wszystko, jeśli zmienisz zdanie.',
        preview: 'Within24',
      },
      clocks: {
        title: 'Terminy zgłoszeń w UE',
        text: 'Oznacz incydent jako podlegający zgłoszeniu, a terminy CRA, NIS2 i RODO wystartują, z projektem każdego raportu.',
        due: 'Wczesne ostrzeżenie za 14:47:12',
      },
      chat: {
        title: 'Odpowiadaj ze Slacka lub Teams',
        text: 'Przejmij lub zamknij incydent bez otwierania aplikacji. Heartbeats budzą Cię, gdy zadanie cron ucichnie.',
        message: 'P1 · Checkout API: 5xx powyżej 5% · Mia ma dyżur',
      },
      board: {
        title: 'Tablica incydentu, która wypełnia się sama',
        text: 'Alert, kto został powiadomiony, zgłoszenie i przegląd na jednej planszy. Wklej log, a AI zaproponuje zadania na później.',
      },
    },
    ask: {
      heading: 'Nie wiesz, czy to pasuje do Twojego zespołu?',
      text: 'Opisz swój problem jednym zdaniem. Nasz przewodnik AI w kilka sekund powie, co Within24 obejmuje, a czego jeszcze nie.',
    },

    example: {
      caption:
        'Przykładowy incydent: Sam zajął się nim 4 minuty po alercie, a trzy zegary CRA biegną od 9 godzin.',
      badge: 'Przykład',
      id: 'INC-0412',
      name: 'Aktywnie wykorzystywana podatność',
      status: 'Zegary biegną',
      oncall: {
        label: 'Dyżur',
        events: [
          { time: '03:12', text: 'Alert z Sentry: próby exploita na API logowania' },
          { time: '03:13', text: 'Dzwonimy do Sama, który ma dyżur w tym tygodniu' },
          { time: '03:16', text: 'Sam: „Zajmuję się tym”' },
        ],
      },
      clocksLabel: 'Zegary CRA',
      axis: ['sob. 03:12', '+24 h', '+48 h', '+72 h'],
      now: 'Teraz',
      lanes: {
        earlyWarning: 'Wczesne ostrzeżenie',
        earlyWarningValue: 'zostało 14:47:12',
        notification: 'Powiadomienie',
        notificationValue: 'Termin: wt. 03:12',
        finalReport: 'Sprawozdanie końcowe',
        finalReportValue: 'Czeka na „poprawka dostępna od”',
      },
      draft: 'Projekt wczesnego ostrzeżenia gotowy: 9 stwierdzeń, 9 źródeł',
    },
    faq: {
      heading: 'Pytania',
      items: [
        {
          q: 'Czy składacie za nas zgłoszenia do ENISA?',
          a: 'Nie. Pojedyncza platforma zgłoszeń ENISA nie ma API, a decyzja o zgłoszeniu należy do człowieka. Within24 budzi właściwą osobę i przygotowuje tekst.',
        },
        {
          q: 'Jakie dane widzi AI?',
          a: 'Tylko to, co jej wyślesz: treść alertów i oś czasu incydentu. Dane osobowe są maskowane, zanim trafią do modelu, a AI nigdy nie decyduje sama.',
        },
        {
          q: 'Używamy już PagerDuty. Czy musimy zmieniać?',
          a: 'Nie. Wysyłaj alerty do Within24 przez webhook. PagerDuty dalej budzi Twój zespół; Within24 dodaje zegary prawne i projekty zgłoszeń.',
        },
        {
          q: 'Odchodzimy z Opsgenie. Czy możemy używać Within24 bez części CRA?',
          a: 'Tak. Zegary prawne startują dopiero, gdy oznaczysz incydent jako podlegający zgłoszeniu.',
        },
        {
          q: 'Czy mogę zacząć już dziś?',
          a: 'Tak. Zarejestruj się służbowym adresem e-mail: pierwszy miesiąc jest za darmo, z 10 połączeniami i bez karty. Potem przestrzeń robocza zostaje w planie Free do 3 osób albo wybierasz plan; wszystko, co skonfigurujesz, zostaje.',
        },
      ],
    },
  },
  faqPage: {
    title: 'Zgłoszenia CRA i dyżury: najczęstsze pytania',
    description:
      'Krótkie odpowiedzi: kogo dotyczy CRA, jego terminy 24 h, 72 h i sprawozdania końcowego, związek z NIS2 i RODO oraz prowadzenie dyżurów.',
    intro:
      'Krótkie odpowiedzi, każda z artykułem, z którego pochodzi, i poradnikiem, który idzie głębiej.',
    verified:
      'Ostatnio sprawdzono: 27 października 2026 r., z tekstami rozporządzenia (UE) 2024/2847, dyrektywy (UE) 2022/2555 i rozporządzenia (UE) 2016/679.',
    more: 'Przeczytaj poradnik',
    productHeading: 'O Within24',
    groups: [
      {
        id: 'scope',
        heading: 'Czy CRA mnie dotyczy?',
        items: [
          {
            q: 'Czy Cyber Resilience Act dotyczy SaaS?',
            a: 'Zwykle nie bezpośrednio: motyw 12 kieruje SaaS, PaaS i IaaS do NIS2. Backend w chmurze jest objęty, gdy jest rozwiązaniem do zdalnego przetwarzania danych produktu, który dostarczasz, np. serwerem potrzebnym do działania Twojej aplikacji lub urządzenia (art. 3 pkt 1 i 2).',
            link: '/guides/cra-saas-scope/',
          },
          {
            q: 'Czy dotyczy oprogramowania darmowego lub open source?',
            a: 'Tylko oprogramowania dostarczanego w ramach działalności handlowej (motyw 18). Pobieranie opłat za produkt, za wsparcie ponad koszty albo monetyzacja przez produkt mogą się liczyć jako działalność handlowa (motyw 15). Podmioty zarządzające oprogramowaniem open source mają lżejsze obowiązki i nie są karane grzywną na podstawie CRA (art. 24, art. 64 ust. 10 lit. b)).',
          },
          {
            q: 'Nie mamy siedziby w UE. Czy to nas dotyczy?',
            a: 'Tak, jeśli Twój produkt jest udostępniany na rynku UE (art. 2 ust. 1). Nadal zgłaszasz przez pojedynczą platformę zgłoszeń ENISA, do CSIRT wybranego według kolejności z art. 14 ust. 7: państwo Twojego upoważnionego przedstawiciela, potem importera, potem dystrybutora, potem to, w którym jest najwięcej Twoich użytkowników.',
          },
          {
            q: 'Czy obowiązek zgłaszania dotyczy produktów sprzedanych przed grudniem 2027?',
            a: 'Tak. Obowiązek zgłaszania z art. 14 dotyczy wszystkich objętych produktów, także wprowadzonych do obrotu przed 11 grudnia 2027 r. (art. 69 ust. 3).',
          },
          {
            q: 'Kto zgłasza: my czy nasz klient?',
            a: 'Producent: ten, kto opracowuje produkt lub zleca jego opracowanie i wprowadza go do obrotu pod własną nazwą lub znakiem towarowym (art. 3 pkt 13, art. 14 ust. 1).',
          },
        ],
      },
      {
        id: 'deadlines',
        heading: 'Terminy i zgłoszenia',
        items: [
          {
            q: 'Jakie są terminy zgłoszeń z CRA?',
            a: 'Wczesne ostrzeżenie w ciągu 24 godzin od powzięcia wiadomości, powiadomienie w ciągu 72 godzin, a potem sprawozdanie końcowe: 14 dni od udostępnienia poprawki w przypadku podatności albo miesiąc od powiadomienia w przypadku incydentu (art. 14 ust. 2 i 4).',
            link: '/guides/cra-reporting-deadlines/',
          },
          {
            q: 'Kiedy startuje zegar 24 godzin?',
            a: 'Gdy dowiadujesz się o aktywnie wykorzystywanej podatności lub poważnym incydencie (art. 14 ust. 2 lit. a)). Rozporządzenie nie definiuje tej chwili, więc przyjmij najwcześniejszą, której potrafisz bronić.',
            link: '/guides/cra-24-hour-clock/',
          },
          {
            q: 'Czy weekendy lub święta wstrzymują zegar?',
            a: 'Nie. Limity 24 i 72 godzin liczy się w godzinach, a art. 14 nie przewiduje przedłużenia na noce, weekendy ani święta. Limity 14 dni i jednego miesiąca traktujemy tak samo i nigdy ich nie przedłużamy.',
          },
          {
            q: 'A jeśli poprawka zajmie nam więcej niż 14 dni?',
            a: '14 dni na sprawozdanie końcowe o podatności zaczyna biec dopiero, gdy dostępny jest środek naprawczy lub łagodzący (art. 14 ust. 2 lit. c)). Do tego czasu nie ma daty sprawozdania końcowego, ale wczesne ostrzeżenie i powiadomienie nadal obowiązują.',
          },
          {
            q: 'Badacz zgłosił nam podatność. Czy musimy ją zgłosić?',
            a: 'Nie jako aktywnie wykorzystywaną podatność, jeśli nie ma dowodów, że wykorzystał ją złośliwy podmiot (art. 3 pkt 42, motyw 68). Możesz zgłosić ją dobrowolnie (art. 15).',
            link: '/guides/cra-what-to-report/',
          },
          {
            q: 'Czy organ może zażądać więcej po zgłoszeniu?',
            a: 'Tak. CSIRT, który otrzyma Twoje zgłoszenie, może zażądać sprawozdania okresowego z aktualizacjami statusu (art. 14 ust. 6).',
          },
          {
            q: 'Czy musimy też poinformować użytkowników?',
            a: 'Tak. Po powzięciu wiadomości poinformuj użytkowników, których to dotyczy, a w stosownych przypadkach wszystkich użytkowników, i napisz, co mogą zrobić, by ograniczyć skutki (art. 14 ust. 8).',
          },
          {
            q: 'Co się stanie, jeśli zgłosimy za późno?',
            a: 'Za naruszenie obowiązków z art. 14 grozi administracyjna kara pieniężna do 15 mln EUR lub 2,5% całkowitego rocznego światowego obrotu, w zależności od tego, która kwota jest wyższa (art. 64 ust. 2). Mikroprzedsiębiorstwa i małe przedsiębiorstwa nie są karane za niedotrzymanie terminu 24-godzinnego wczesnego ostrzeżenia (art. 64 ust. 10 lit. a)).',
          },
        ],
      },
      {
        id: 'laws',
        heading: 'CRA, NIS2 i RODO razem',
        items: [
          {
            q: 'Czym zgłoszenia z CRA różnią się od NIS2 i RODO?',
            a: 'Każdy akt ma własny wyzwalacz, adresata i zegar. CRA obejmuje Twój produkt, NIS2 usługę Twojej organizacji, RODO dane osobowe. Jeden incydent może podlegać wszystkim trzem.',
            link: '/guides/cra-nis2-gdpr-reporting/',
          },
          {
            q: 'Czy NIS2 nas dotyczy?',
            a: 'NIS2 obejmuje podmioty z sektorów wymienionych w jej załącznikach I i II, w tym dostawców usług przetwarzania w chmurze, które są co najmniej średnimi przedsiębiorstwami (NIS2 art. 2 ust. 1). Niektóre rodzaje podmiotów są objęte bez względu na wielkość (art. 2 ust. 2). Szczegóły określa prawo krajowe Twojego państwa.',
          },
          {
            q: 'Czy jedno zgłoszenie może objąć CRA, NIS2 i RODO?',
            a: 'Nie. Każde trafia do innego adresata: zgłoszenie z CRA do CSIRT i ENISA przez pojedynczą platformę zgłoszeń (CRA art. 14 ust. 7), NIS2 do krajowego CSIRT lub właściwego organu (NIS2 art. 23 ust. 1), RODO do organu ochrony danych (RODO art. 33 ust. 1). Pisz je na podstawie jednej osi czasu incydentu, aby fakty się zgadzały.',
          },
          {
            q: 'Jaki jest termin RODO na zgłoszenie naruszenia danych?',
            a: 'W miarę możliwości 72 godziny od stwierdzenia naruszenia, chyba że jest mało prawdopodobne, by skutkowało ono ryzykiem dla osób. Późniejsze zgłoszenie musi zawierać przyczyny opóźnienia (RODO art. 33 ust. 1).',
          },
        ],
      },
      {
        id: 'on-call',
        heading: 'Prowadzenie dyżurów',
        items: [
          {
            q: 'Ilu osób potrzebujemy do dyżurów?',
            a: 'Przy trzech osobach każda ma dyżur co trzeci tydzień: to działa, ale jest ciężkie; od pięciu osób da się to utrzymać. Jedna osoba główna, jedna zapasowa, tygodniowe zmiany, przekazanie w godzinach pracy.',
            link: '/guides/on-call-rotation-small-team/',
          },
          {
            q: 'Kogo budzić, jeśli dyżurny inżynier nie odbiera?',
            a: 'Spisz politykę eskalacji, zanim będzie potrzebna: na przykład osoba główna telefonicznie po 5 minutach, zapasowa po 15, lider zespołu inżynierów po 30.',
            link: '/guides/escalation-policy/',
          },
          {
            q: 'Czy nasz dział wsparcia może obudzić programistę?',
            a: 'Powinien mieć jeden przycisk lub numer, który zawsze łączy z osobą aktualnie dyżurującą, oraz pozwolenie, by z niego korzystać. Klient mówiący „widzę dane kogoś innego” może uruchomić zegar prawny.',
            link: '/guides/support-to-developer-escalation/',
          },
        ],
      },
    ],
  },
  oncall: {
    title: 'Grafiki dyżurów i eskalacja dla zespołów od 3 do 20 osób',
    description:
      'Grafiki w kalendarzu, testowalna eskalacja, telefony w języku każdej osoby, przyciski w Slacku i Teams. Dla zespołów od 3 do 20. Pierwszy miesiąc gratis.',
    breadcrumb: 'Dyżury',
    heading: 'Dyżury, które budzą właściwą osobę',
    highlight: 'właściwą osobę',
    intro:
      'Dla zespołów od 3 do 20 inżynierów. Twój monitoring wysyła alert, Within24 sprawdza, kto ma dyżur, i próbuje dalej (Telegram, e-mail, potem telefon, potem kolejna osoba), aż ktoś go przejmie.',
    status: 'Pierwszy miesiąc za darmo, 10 połączeń w cenie. Bez karty.',
    primary: 'Zacznij za darmo',
    secondary: 'Zobacz cennik',
    onPage: 'Na tej stronie',
    sections: [
      {
        id: 'alert',
        nav: 'Gdy przychodzi alert',
        heading: 'Co się dzieje, gdy przychodzi alert',
        paragraphs: ['Przykład: alert P1 w nocy i polityka eskalacji z trzema krokami.'],
        points: [
          {
            lead: '03:12',
            text: 'Grafana wysyła alert na adres alertów Twojej usługi Checkout. Within24 otwiera incydent P1: „Checkout API: 5xx above 5%”.',
          },
          {
            lead: '03:12',
            text: 'Mia ma dyżur w tym tygodniu. Dostaje wiadomość na Telegramie z przyciskiem Acknowledge i e-mail. Incydent pojawia się też na Twoim kanale w Slacku lub Teams.',
          },
          {
            lead: '03:17',
            text: 'Nikt nie potwierdził, więc Within24 dzwoni do Mii. Połączenie podaje priorytet, usługę i to, co się zepsuło, w języku Mii. Mia naciska 1, aby przejąć, albo 2, aby przekazać dalej.',
          },
          {
            lead: '03:19',
            text: 'Mia naciska 1. Eskalacja się zatrzymuje, nikt więcej nie jest budzony, a historia zapisuje, kto został powiadomiony, jak i kto przejął incydent.',
          },
        ],
        after: [
          'Gdyby Mia nie odebrała, kolejny krok zadzwoniłby do całego zespołu Backend. Gdy nikt nie odpowie na ostatni krok, polityka może zacząć od nowa, a właściciele przestrzeni roboczej dostają ostatni telefon. Powtórzenie tego samego alertu trafia do otwartego incydentu: nikogo nie budzi drugi raz.',
        ],
        links: [],
      },
      {
        id: 'rotas',
        nav: 'Grafiki',
        heading: 'Grafiki, które same znajdują luki',
        paragraphs: [
          'Ustaw rotację raz. Dyżury zmieniają się co tydzień, codziennie albo co kilka godzin, a jeden dyżur może trwać 12 godzin lub dwa tygodnie. Wybierasz godzinę przekazania i jej strefę czasową; przy zmianie czasu przekazanie zostaje o tej samej godzinie lokalnej.',
          'Kalendarz pokazuje najbliższe cztery tygodnie i wypisuje każdy okres bez dyżuru, zanim nastąpi.',
        ],
        points: [
          {
            lead: 'Edycja w kalendarzu.',
            text: 'Przeciągnij osobę na moment, w którym przejmuje dyżur, zaznacz okres i wybierz zastępstwo, albo upuść jeden dyżur na drugi, aby je zamienić. Cofnij wycofuje jeden krok, a nic nie jest zapisane przed naciśnięciem Zapisz.',
          },
          {
            lead: 'Każdy zarządza swoim czasem.',
            text: 'Każda osoba może oddać swój dyżur albo przejąć cudzy. Właściciele zmieniają kolejność rotacji.',
          },
          {
            lead: 'Dyżury we własnym kalendarzu.',
            text: 'Każda osoba dostaje prywatny link do swoich dyżurów dla Kalendarza Google, Kalendarza Apple lub Outlooka. Zamiany pojawiają się tam same.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Przeczytaj poradnik: grafik dyżurów w zespole 3–10 osób',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Eskalacja',
        heading: 'Eskalacja, którą możesz przetestować',
        paragraphs: [
          'Polityka to lista kroków. Każdy krok dociera do osoby dyżurnej w rotacji, do wskazanej osoby albo do całego zespołu, przez Telegram, e-mail lub telefon, a potem czeka kilka minut, aż ktoś przejmie incydent. Jeśli nikt tego nie zrobi, polityka może przejść jeszcze kilka razy, zanim właściciele dostaną ostatni telefon.',
        ],
        points: [
          {
            lead: 'Sprawdź, co się stanie.',
            text: 'Wybierz godzinę, na przykład sobotę 03:00, i zobacz, kto zostałby wezwany, kiedy i jak. Sprawdzenie nikogo nie budzi.',
          },
          {
            lead: 'Zobacz słabe punkty.',
            text: 'Sprawdzenie pokazuje krok, w którym nikt nie ma dyżuru, albo osobę, do której nie da się zadzwonić, bo brakuje jej numeru.',
          },
          {
            lead: 'Przetestuj prawdziwą ścieżkę.',
            text: 'Gdy wszystko się zgadza, wyślij alert testowy z usługi i zobacz, jak dociera do osoby dyżurnej.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Przeczytaj poradnik: startowa polityka eskalacji',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'incidents',
        nav: 'Incydenty',
        heading: 'Wszystkie incydenty na jednej liście',
        paragraphs: [
          'Każda monitorowana usługa, na przykład Checkout albo baza danych, ma własny adres alertów i własną politykę eskalacji. Wszystko, co wysyłają, trafia na jedną listę.',
        ],
        points: [
          {
            lead: 'Powtórzenia są liczone, nie wysyłane ponownie.',
            text: 'Gdy ten sam alert przychodzi znowu, a incydent jest otwarty, jest liczony przy tym incydencie, zamiast budzić kogoś dwanaście razy.',
          },
          {
            lead: 'Priorytet P1 do P5.',
            text: 'Brany z alertu albo z jego wagi, gdy alert go nie ma.',
          },
          {
            lead: 'Widoki i filtry.',
            text: 'Moje, niepotwierdzone, odłożone i zamknięte. Potwierdzaj lub zamykaj wiele incydentów naraz.',
          },
          {
            lead: 'Odkładanie, notatki, przekazywanie.',
            text: 'Odłóż incydent na chwilę: gdy czas minie, eskalacja zaczyna się znów od pierwszego kroku. Zostaw notatkę dla osoby, która przejmie, albo przekaż incydent do kolejnego kroku.',
          },
          {
            lead: 'Pełna historia.',
            text: 'Każda wysłana wiadomość, czy dotarła, i kto co zrobił i kiedy.',
          },
          {
            lead: 'Zgłoszenia w Jira i Linear.',
            text: 'Każdy nowy incydent może dostać własne zgłoszenie z linkiem zwrotnym. Przejęcie i zamknięcie incydentu dodaje do niego komentarz.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'board',
        nav: 'Tablica incydentu',
        heading: 'Po alercie: incydent na jednej tablicy',
        paragraphs: [
          'Każdy incydent ma swoją tablicę: alert, kto został powiadomiony, zgłoszenie w Jira lub Linear, komunikat na stronie statusu i przegląd, połączone strzałkami w kolejności zdarzeń. Tablica odświeża się na żywo, gdy zespół pracuje, a każdy może przesuwać karty i dodawać notatki.',
        ],
        points: [
          {
            lead: 'Wklej log.',
            text: 'Połóż na tablicy linie logu z czasu incydentu. AI znajduje linię, od której się zaczęło, i podaje prawdopodobną przyczynę. Adresy e-mail, adresy IP, klucze i imiona są usuwane, zanim AI go przeczyta.',
          },
          {
            lead: 'Pytania, na które oś czasu nie odpowiada.',
            text: 'AI pyta tylko o to, czego potrzebuje przegląd, a czego nikt nie zapisał. Twoje odpowiedzi trafiają do szkicu przeglądu.',
          },
          {
            lead: 'Zadania na później.',
            text: 'AI proponuje, co zrobić, żeby to się nie powtórzyło. Przyjmij zadanie i utwórz je w Jira lub Linear jednym kliknięciem.',
          },
          {
            lead: 'Zapytaj o incydent.',
            text: 'Kto został powiadomiony pierwszy? Ile minęło, zanim ktoś go przejął? Odpowiedź pochodzi z osi czasu.',
          },
        ],
        after: [
          'Tablica jest częścią każdego planu i wymaga ekranu komputera. AI na tablicy jest częścią płatnych planów i pierwszego miesiąca.',
        ],
        links: [],
      },
      {
        id: 'answer',
        nav: 'Odpowiadanie',
        heading: 'Odpowiadaj tam, gdzie właśnie jesteś',
        paragraphs: [],
        points: [
          {
            lead: 'Telefon.',
            text: 'W języku każdej osoby, z priorytetem, usługą i powodem połączenia. Naciśnij 1, aby przejąć, 2, aby przekazać dalej.',
          },
          {
            lead: 'Telegram i e-mail.',
            text: 'Wiadomość na Telegramie z przyciskiem Acknowledge i e-mail z linkiem.',
          },
          {
            lead: 'Slack i Microsoft Teams.',
            text: 'Każdy incydent pojawia się na Twoim kanale z przyciskami Acknowledge, Close i Open in Within24, a wiadomość aktualizuje się, gdy ktoś go przejmie.',
          },
        ],
        after: [
          'Kanał to dodatkowe miejsce do śledzenia incydentów: osobę dyżurną nadal budzi telefon, Telegram lub e-mail. Kto nie ma numeru telefonu, dostaje Telegram i e-mail zamiast połączenia, a każdy może wysłać sobie alert testowy ze swojego profilu.',
        ],
        links: [],
      },
      {
        id: 'heartbeats',
        nav: 'Heartbeats',
        heading: 'Heartbeats dla zadań, które cicho przestają działać',
        paragraphs: [
          'Kopia zapasowa, która przestała się uruchamiać, nigdy nie wyśle alertu. Daj każdemu zaplanowanemu zadaniu tajny adres URL i wywołuj go na końcu każdego przebiegu; wystarczy jedna linia z curl. Jeśli wywołanie nie przyjdzie na czas, Within24 otwiera incydent i eskaluje jak zwykle, a kolejny udany przebieg go zamyka.',
        ],
        points: [
          {
            lead: 'Zgłoś błąd.',
            text: 'Wywołanie adresu z /fail od razu wysyła alert.',
          },
          {
            lead: 'Okna ciszy.',
            text: 'Bez alertów w nocy lub w weekendy. Wywołanie pominięte w oknie wysyła alert, gdy okno się skończy.',
          },
          {
            lead: 'Sprawdzanie adresów URL.',
            text: 'Within24 może też otwierać Twój adres WWW nawet co minutę i budzi osobę dyżurną, gdy dwa razy z rzędu nie odpowie.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'response-times',
        nav: 'Czasy reakcji',
        heading: 'Zobacz, jak szybko reaguje Twój zespół',
        paragraphs: [
          'Czas do potwierdzenia (MTTA) i czas do rozwiązania (MTTR), średnia i mediana, za ostatnie 7, 30 lub 90 dni albo 12 miesięcy.',
        ],
        points: [
          {
            lead: 'Poza godzinami pracy.',
            text: 'Udział incydentów przed 08:00, od 20:00 lub w weekendy.',
          },
          {
            lead: 'Kto dźwiga ciężar.',
            text: 'Tabele według usługi, priorytetu i osoby, która potwierdziła. Przydatne, gdy oceniasz, czy grafik jest sprawiedliwy.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'monitoring',
        nav: 'Narzędzia monitoringu',
        heading: 'Działa z Twoim monitoringiem',
        paragraphs: [
          'Każda usługa dostaje adres alertów. Wklej go do narzędzia, które ją obserwuje.',
        ],
        points: [
          { lead: 'Grafana.', text: 'Dodaj punkt kontaktowy typu webhook z adresem alertów.' },
          { lead: 'Prometheus Alertmanager.', text: 'Receiver typu webhook z adresem alertów.' },
          {
            lead: 'Sentry.',
            text: 'Integracja WebHooks i akcja w regule alertu. Powtórzenia jednego issue z Sentry są liczone przy jednym incydencie.',
          },
          {
            lead: 'Zabbix, Datadog, Uptime Kuma i Amazon CloudWatch.',
            text: 'Aplikacja pokazuje, co wkleić w każdym z nich. Gdy problem minie, incydent zamyka się sam.',
          },
          {
            lead: 'Wszystko inne.',
            text: 'New Relic albo własne skrypty: wyślij JSON z tytułem i wagą. Ten sam tytuł ze statusem „resolve” zamyka incydent.',
          },
          { lead: 'Używasz PagerDuty?', text: 'Within24 może działać obok niego.' },
        ],
        after: [
          'Odchodzisz z Opsgenie? Zostanie wyłączony 5 kwietnia 2027. Zaimportuj osoby, zespoły, rotacje i polityki eskalacji w jednym kroku kluczem API Opsgenie, użytym raz i nigdy nie zapisanym. Wynik pokazuje, co zostało przeniesione inaczej, a Cofnij import usuwa wszystko, co utworzył.',
        ],
        links: [
          { label: 'Within24 jako alternatywa dla Opsgenie', href: '/opsgenie-alternative/' },
          {
            label: 'Przeczytaj poradnik: koniec wsparcia Opsgenie i przeprowadzka w tydzień',
            href: '/guides/opsgenie-migration/',
          },
        ],
      },
      {
        id: 'legal',
        nav: 'Zgłoszenia w UE',
        heading: 'Gdy incydent jest też sprawą prawną',
        paragraphs: [
          'Oznacz incydent jako podlegający zgłoszeniu, a terminy CRA, NIS2 i RODO ruszą od chwili, w której się o nim dowiedziałeś, z projektem każdego raportu. Do tego czasu alert to po prostu alert.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'Czego wymaga od Ciebie CRA', href: '/cra/' },
          { label: 'Oblicz swoje terminy zgłoszeń', href: '/deadlines/' },
        ],
      },
    ],
    visuals: {
      answer: {
        call: 'Telefon',
        callText:
          '„Incydent o priorytecie P1 w usłudze Checkout: 5xx above 5%. Masz dyżur w Backend main. Naciśnij 1, aby przejąć. Naciśnij 2, aby przekazać dalej.”',
        telegram: 'Telegram',
        incident: 'P1 · Checkout API: 5xx above 5%',
        acknowledge: 'Acknowledge',
        slack: 'Slack · #incidents',
        onCall: 'Mia Novak ma dyżur',
        close: 'Close',
        open: 'Open in Within24',
      },
    },
    notYet: {
      heading: 'Czego Within24 nie robi',
      lead: 'Żeby łatwiej było zdecydować:',
      items: [
        'Nie monitoruje Twoich serwerów: przyjmuje alerty od narzędzi, które to robią. Sam może sprawdzić, czy adres WWW odpowiada.',
        'Na razie bez SMS-ów i aplikacji mobilnej: alerty przychodzą telefonem, Telegramem, e-mailem, w Slacku i Teams.',
        'Na razie bez wspólnego kalendarza dyżurów całego zespołu; każda osoba ma własny.',
      ],
    },
    setup: {
      heading: 'Gotowe w około 15 minut',
      steps: [
        'Zarejestruj się służbowym e-mailem. Nie ma hasła: dostajesz link do logowania.',
        'Dodaj swój numer telefonu i wykonaj darmowe połączenie testowe. Krótka konfiguracja tworzy adresy alertów, tygodniowy grafik z Tobą i domyślną politykę eskalacji.',
        'Zaproś współpracowników. Każdy łączy Telegram i dodaje numer telefonu w swoim profilu.',
        'Wklej adres alertów do Grafany, Alertmanagera, Sentry lub innego narzędzia.',
        'Wyślij alert testowy i zobacz, jak dociera do osoby dyżurnej.',
      ],
      foot: 'Hosting w UE. Pierwszy miesiąc za darmo z 10 połączeniami, bez karty.',
    },
    pricing: {
      heading: 'Cennik',
      intro: 'Połączenia są w cenie obu planów.',
    },
    faq: {
      heading: 'Pytania',
      items: [
        {
          q: 'Czy musimy zrezygnować z PagerDuty?',
          a: 'Nie. Within24 może działać obok: wysyłaj do niego wybrane alerty albo używaj go tylko do terminów zgłoszeń w UE.',
        },
        {
          q: 'Co się dzieje, gdy osoba dyżurna śpi?',
          a: 'Eskalacja nie czeka w nieskończoność. Po ustawionych minutach kolejny krok dociera do następnej osoby lub całego zespołu, a właściciele przestrzeni roboczej dostają ostatni telefon, jeśli nikt nie odpowie.',
        },
        {
          q: 'Czy połączenia są w cenie?',
          a: 'Tak. Starter obejmuje 100 połączeń miesięcznie, a Team 500, w ramach uczciwego użytkowania. Po dojściu do tej liczby właściciele dostają jeden e-mail, a połączenia dalej działają. Pierwszy darmowy miesiąc obejmuje 10 połączeń.',
        },
        {
          q: 'Czy osoby dyżurne mogą same zarządzać swoimi dyżurami?',
          a: 'Tak. Każdy może oddać dyżur, przejąć cudzy i widzieć swoje dyżury we własnym kalendarzu. Właściciele ustawiają rotacje i eskalację.',
        },
        {
          q: 'Jak przenieść się z Opsgenie?',
          a: 'Zaimportuj osoby, zespoły, rotacje i polityki eskalacji w jednym kroku, przez tydzień wysyłaj alerty do obu narzędzi, a potem wyłącz Opsgenie. Poradnik przeprowadzki zawiera cały plan.',
        },
        {
          q: 'Gdzie są przechowywane nasze dane?',
          a: 'Within24 działa na serwerach w UE. Polityka prywatności wymienia każdą usługę, która przetwarza dla nas dane, na przykład dostawców połączeń i e-maili.',
        },
      ],
    },
    next: {
      heading: 'Uruchom dyżury dla swojego zespołu jeszcze dziś',
      text: 'Zarejestruj się służbowym e-mailem. Pierwszy miesiąc jest darmowy, z 10 połączeniami i bez karty.',
    },
  },
  opsgenieAlt: {
    title: 'Alternatywa dla Opsgenie dla zespołów od 3 do 20 osób',
    description:
      'Opsgenie kończy działanie 5 kwietnia 2027 r. Within24 to dyżury dla zespołów od 3 do 20 osób: grafiki, eskalacja, jedna cena za zespół, hosting w UE.',
    breadcrumb: 'Alternatywa dla Opsgenie',
    heading: 'Alternatywa dla Opsgenie dla zespołów od 3 do 20 osób',
    highlight: 'Alternatywa dla Opsgenie',
    intro:
      'Opsgenie zostanie wyłączone 5 kwietnia 2027. Within24 to dyżury dla zespołów od 3 do 20 osób: przenieś grafiki i polityki eskalacji w jednym kroku, sprawdź, kto zostałby obudzony, i płać jedną cenę za cały zespół.',
    primary: 'Zacznij za darmo',
    secondary: 'Zobacz cennik',
    status: 'Pierwszy miesiąc za darmo, 10 połączeń w cenie. Bez karty.',
    onPage: 'Na tej stronie',
    importMap: {
      title: 'Co przenosi import',
      columns: ['W Opsgenie', 'W Within24'],
      rows: [
        ['Users', 'Osoby'],
        ['Teams', 'Zespoły razem z członkami'],
        ['Schedules', 'Grafiki z ich rotacjami'],
        ['Overrides', 'Zastępstwa'],
        ['Escalation policies', 'Polityki eskalacji'],
        ['Integrations', 'Źródła alertów z nowymi adresami URL'],
        ['Heartbeats', 'Do ustawienia ponownie w Heartbeats'],
      ],
    },
    sections: [
      {
        id: 'import',
        nav: 'Import',
        heading: 'Przenieś konfigurację w jednym kroku',
        paragraphs: [
          'Wklej klucz API Opsgenie z dostępem tylko do odczytu, a Within24 utworzy Twoje osoby, zespoły, grafiki, polityki eskalacji i źródła alertów w jednym kroku. Zwykle trwa to krócej niż minutę.',
        ],
        points: [
          {
            lead: 'Klucz jest użyty raz.',
            text: 'Odczytuje konto, a potem jest zapominany. Nie przechowujemy go, a później możesz go usunąć w Opsgenie.',
          },
          {
            lead: 'Widzisz, co zmieniło się po drodze.',
            text: 'Opsgenie i Within24 nie pasują do siebie jeden do jednego, więc import kończy się krótką listą wszystkiego, co przeniesiono inaczej.',
          },
          {
            lead: 'Cofnij import.',
            text: 'Jeden przycisk usuwa wszystko, co utworzył import. To, co było wcześniej w Twoim workspace, zostaje.',
          },
        ],
        after: [],
        links: [{ label: 'Jak działa import z Opsgenie', href: '/opsgenie-import/' }],
      },
      {
        id: 'rotas',
        nav: 'Grafiki',
        heading: 'Twoje grafiki w kalendarzu',
        paragraphs: [
          'Każdy grafik z Opsgenie przechodzi ze swoimi rotacjami, osobami i godzinami. Kalendarz pokazuje cztery następne tygodnie i każdy odcinek, w którym nikt nie ma dyżuru, zanim nastąpi.',
        ],
        points: [
          {
            lead: 'Edycja w kalendarzu.',
            text: 'Przeciągnij przekazanie, wybierz, kto pokryje odcinek, albo przeciągnij jedną zmianę na drugą, żeby je zamienić. Nic się nie zapisze, dopóki nie naciśniesz Zapisz.',
          },
          {
            lead: 'Każdy zarządza swoim czasem.',
            text: 'Każda osoba może oddać zmianę albo przejąć cudzą i widzi swoje zmiany w Kalendarzu Google, Kalendarzu Apple lub Outlooku.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Przeczytaj poradnik: grafik dyżurów w zespole 3–10 osób',
            href: '/guides/on-call-rotation-small-team/',
          },
        ],
      },
      {
        id: 'escalation',
        nav: 'Eskalacja',
        heading: 'Eskalacja, którą możesz przetestować',
        paragraphs: [
          'Polityki przechodzą razem z krokami i czasami oczekiwania, do 10 kroków i 5 powtórzeń. Każdy krok dociera do osoby na dyżurze w rotacji, do wskazanej osoby albo do całego zespołu, przez Telegram, e-mail lub połączenie.',
        ],
        points: [
          {
            lead: 'Sprawdź, co się stanie.',
            text: 'Wybierz godzinę, na przykład sobotę 03:00, i zobacz, kto zostałby wezwany, kiedy i jak. Sprawdzenie nikogo nie budzi.',
          },
          {
            lead: 'Zobacz słabe punkty.',
            text: 'Krok bez osoby na dyżurze albo osoba bez numeru telefonu widać, zanim nadejdzie noc, w której to ważne.',
          },
          {
            lead: 'Zmieniają się dwie zasady.',
            text: 'Kroki „jeśli nie zamknięto” kończą się, gdy ktoś potwierdzi, a „administratorzy zespołu” w polityce stają się wszystkimi członkami zespołu.',
          },
        ],
        after: [],
        links: [
          {
            label: 'Przeczytaj poradnik: startowa polityka eskalacji',
            href: '/guides/escalation-policy/',
          },
        ],
      },
      {
        id: 'alerts',
        nav: 'Alerty',
        heading: 'Alerty z tych samych narzędzi, na jednej liście',
        paragraphs: [
          'Każda integracja Opsgenie staje się źródłem alertów z własnym adresem URL i polityką eskalacji. Wklej nowy adres w Grafanie, Prometheus Alertmanager, Sentry albo w dowolnym narzędziu, które wysyła JSON.',
        ],
        points: [
          {
            lead: 'Priorytet od P1 do P5.',
            text: 'Brany z alertu albo z jego ważności, gdy alert go nie ma.',
          },
          {
            lead: 'Powtórzenia są liczone, a nie wysyłane od nowa.',
            text: 'Gdy ten sam alert odpala się ponownie, a incydent jest otwarty, liczy się go przy tym incydencie.',
          },
          {
            lead: 'Odłóż, notatki, przekaż dalej.',
            text: 'Odłóż incydent na jakiś czas, zostaw notatkę temu, kto przejmie, albo przekaż go do następnego kroku. Potwierdzaj lub zamykaj wiele naraz.',
          },
        ],
        after: [],
        links: [
          { label: 'Konfiguracja dla każdego narzędzia monitoringu', href: '/on-call/#monitoring' },
        ],
      },
      {
        id: 'answer',
        nav: 'Odpowiadanie',
        heading: 'Budzi połączenie, Telegram, Slack albo Teams',
        paragraphs: [
          'Połączenia są w cenie każdego płatnego planu, w języku każdej osoby. Klawisz 1 przejmuje incydent, 2 przekazuje go dalej.',
        ],
        points: [
          {
            lead: 'Telegram i e-mail.',
            text: 'Wiadomość w Telegramie z przyciskiem Acknowledge i e-mail z linkiem.',
          },
          {
            lead: 'Slack i Microsoft Teams.',
            text: 'Każdy incydent pojawia się na Twoim kanale z przyciskami Acknowledge i Close.',
          },
          {
            lead: 'Jeszcze bez aplikacji mobilnej i SMS.',
            text: 'Jeśli Twój zespół ich potrzebuje, napisz o tym w aplikacji: to decyduje, co zbudujemy dalej.',
          },
        ],
        after: [],
        links: [],
      },
      {
        id: 'legal',
        nav: 'UE',
        heading: 'Hosting w UE i terminy prawne, gdy ich potrzebujesz',
        paragraphs: [
          'Within24 działa na serwerach w UE, a alerty, grafiki i historia incydentów tam zostają.',
          'Jeśli sprzedajesz oprogramowanie w UE, oznacz incydent jako podlegający zgłoszeniu, a terminy z CRA, NIS2 i RODO ruszą obok powiadamiania. Do tego czasu alert to tylko alert.',
        ],
        points: [],
        after: [],
        links: [
          { label: 'Czego wymaga od Ciebie CRA', href: '/cra/' },
          { label: 'Oblicz swoje terminy zgłoszeń', href: '/deadlines/' },
        ],
      },
    ],
    notYet: {
      heading: 'Czego nie da się przenieść',
      lead: 'Żeby zaplanować przeprowadzkę:',
      items: [
        'Heartbeaty: ustaw je ponownie w sekcji Heartbeats. Każdy dostaje nowy adres URL.',
        'Integracje z innym kontem Opsgenie (subkonta MSP).',
        'Jeszcze bez SMS i aplikacji mobilnej.',
        'Within24 nie monitoruje Twoich serwerów: przyjmuje alerty od narzędzi, które to robią. Sam może sprawdzić, czy adres WWW odpowiada.',
      ],
    },
    setup: {
      heading: 'Przeprowadzka w tydzień',
      steps: [
        'Zarejestruj się służbowym e-mailem i uruchom import z kluczem Opsgenie tylko do odczytu.',
        'Przeczytaj listę tego, co przeniesiono inaczej, i popraw grafiki oraz polityki.',
        'Dodaj nowe adresy URL alertów w monitoringu obok Opsgenie, żeby oba narzędzia dostawały każdy alert.',
        'Przez tydzień sprawdzaj, czy oba budzą tę samą osobę, i przetestuj ścieżkę o 3 w nocy z prawdziwą osobą na dyżurze.',
        'Wyłącz Opsgenie i usuń tam klucz API.',
      ],
      foot: 'Opsgenie zostanie wyłączone 5 kwietnia 2027, a nieprzeniesione dane zostaną usunięte.',
    },
    pricing: { heading: 'Cennik', intro: 'Połączenia są w cenie obu planów.' },
    faq: {
      heading: 'Pytania',
      items: [
        {
          q: 'Czy mogę wypróbować Within24, gdy Opsgenie jeszcze działa?',
          a: 'Tak. Zaimportuj, przez tydzień kieruj alerty do obu narzędzi i wyłącz Opsgenie, gdy nic się nie różni.',
        },
        {
          q: 'Czy Within24 przechowuje mój klucz API Opsgenie?',
          a: 'Nie. Służy do odczytania konta podczas importu, a potem jest odrzucany. Później możesz usunąć klucz w Opsgenie.',
        },
        {
          q: 'Czy muszę przejść na Jira Service Management?',
          a: 'Nie. To ścieżka, którą proponuje Atlassian, a nie obowiązek. Możesz przejść do dowolnego narzędzia do dyżurów.',
        },
        {
          q: 'Co stanie się z moimi danymi, jeśli nic nie zrobię?',
          a: 'Atlassian usunie nieprzeniesione dane Opsgenie, gdy wyłączy produkt 5 kwietnia 2027.',
        },
        {
          q: 'Czy połączenia są w cenie?',
          a: 'Tak. Starter obejmuje 100 połączeń miesięcznie, a Team 500, w ramach uczciwego użytkowania. Po dojściu do tej liczby właściciele dostają jeden e-mail, a połączenia dalej działają. Pierwszy darmowy miesiąc obejmuje 10 połączeń.',
        },
        {
          q: 'Czy Within24 działa dla zespołu większego niż 20 osób?',
          a: 'Plany obejmują do 20 osób na dyżurze. Napisz do nas, jeśli jest Was więcej.',
        },
      ],
    },
    next: {
      heading: 'Przenieś konfigurację z Opsgenie',
      text: 'Zarejestruj się służbowym e-mailem i uruchom import. Pierwszy miesiąc jest darmowy, z 10 połączeniami i bez karty.',
    },
  },
  cra: {
    title: 'Cyber Resilience Act: co i kiedy zgłaszać',
    description:
      'Czego wymaga unijny Cyber Resilience Act, gdy coś pójdzie nie tak: kto zgłasza, do kogo, terminy 24 h, 72 h i sprawozdania końcowego oraz kluczowe daty.',
    breadcrumb: 'CRA',
    verified:
      'Ostatnio sprawdzono: 25 października 2026 r., z tekstem opublikowanym w Dzienniku Urzędowym 20 listopada 2024 r.',
    asks: {
      heading: 'Czego wymaga od Ciebie Cyber Resilience Act',
      intro:
        'Cyber Resilience Act (rozporządzenie (UE) 2024/2847) ustala zasady bezpieczeństwa dla sprzętu i oprogramowania sprzedawanego w UE. Większość dotyczy tego, jak budujesz i utrzymujesz produkt. Jedna część dotyczy tego, co się dzieje, gdy coś pójdzie nie tak: zgłaszasz to, w określonym czasie.',
      facts: [
        {
          name: 'Kto',
          text: 'Producenci produktów z elementami cyfrowymi udostępnianych na rynku UE.',
          ref: 'Art. 2 ust. 1, art. 3 pkt 1 i 13',
        },
        {
          name: 'Co zgłaszać',
          text: 'Aktywnie wykorzystywane podatności w Twoim produkcie oraz poważne incydenty mające wpływ na jego bezpieczeństwo.',
          ref: 'Art. 14 ust. 1 i 3',
        },
        {
          name: 'Do kogo',
          text: 'Do CSIRT wyznaczonego jako koordynator i do ENISA, jednocześnie, przez pojedynczą platformę zgłoszeń ENISA.',
          ref: 'Art. 14 ust. 1 i 7 oraz art. 16',
        },
        {
          name: 'Jak szybko',
          text: 'Bez zbędnej zwłoki: wczesne ostrzeżenie w ciągu 24 godzin od powzięcia wiadomości, powiadomienie w ciągu 72 godzin, a potem sprawozdanie końcowe.',
          ref: 'Art. 14 ust. 2 i 4',
        },
      ],
      datesHeading: 'Kluczowe daty',
      upcoming: 'Za {months} mies.',
      upcomingSoon: 'Za mniej niż miesiąc',
      dates: [
        {
          date: '2024-12-10',
          label: '10 grudnia 2024',
          done: 'Obowiązuje',
          text: 'Rozporządzenie weszło w życie.',
          ref: 'Art. 71 ust. 1',
        },
        {
          date: '2026-06-11',
          label: '11 czerwca 2026',
          done: 'Stosuje się',
          text: 'Zaczynają się stosować przepisy o notyfikacji jednostek oceniających zgodność (rozdział IV, art. 35–51).',
          ref: 'Art. 71 ust. 2',
        },
        {
          date: '2026-09-11',
          label: '11 września 2026',
          done: 'Stosuje się już teraz',
          text: 'Startuje zgłaszanie. Art. 14 stosuje się od tej daty, także do produktów wprowadzonych do obrotu przed 2027 r.',
          ref: 'Art. 71 ust. 2 i art. 69 ust. 3',
        },
        {
          date: '2027-12-11',
          label: '11 grudnia 2027',
          done: 'Stosuje się',
          text: 'Stosuje się wszystko inne: zasadnicze wymagania, ocena zgodności i oznakowanie CE.',
          ref: 'Art. 71 ust. 2',
        },
      ],
      link: 'Oblicz terminy zgłoszeń',
    },
    reports: {
      heading: 'Trzy zgłoszenia, trzy zegary',
      intro:
        'Art. 14 przewiduje trzy etapy. Within24 uruchamia zegar dla każdego i na Twoje żądanie AI przygotowuje projekt. Każdy projekt sprawdzasz i sam składasz na pojedynczej platformie zgłoszeń ENISA.',
      due: 'Termin',
      covers: 'Co obejmuje zgłoszenie',
      within24: 'Co robi Within24',
      stages: [
        {
          name: 'Wczesne ostrzeżenie',
          due: 'Bez zbędnej zwłoki, najpóźniej 24 godziny po powzięciu wiadomości.',
          covers:
            'Że do tego doszło i w których państwach członkowskich Twój produkt jest dostępny. W przypadku incydentów: czy wygląda na spowodowany działaniem bezprawnym lub złośliwym.',
          within24:
            'Uruchamia zegary, gdy zespół oznaczy incydent jako podlegający zgłoszeniu. Dzwoni do osoby dyżurnej, aż ktoś odbierze. Przygotowuje projekt ostrzeżenia z alertu i pierwszych notatek.',
        },
        {
          name: 'Powiadomienie',
          due: 'Bez zbędnej zwłoki, najpóźniej 72 godziny po powzięciu wiadomości.',
          covers:
            'Co wiadomo do tej pory, co zrobiłeś, co użytkownicy mogą zrobić, aby ograniczyć skutki, i jak wrażliwe są informacje.',
          within24:
            'Buduje oś czasu incydentu w trakcie pracy: alerty, notatki, zmiany statusu. Przygotowuje projekt powiadomienia ze źródłem przy każdym stwierdzeniu.',
        },
        {
          name: 'Sprawozdanie końcowe',
          due: 'Podatność: 14 dni od udostępnienia poprawki lub środka łagodzącego. Incydent: miesiąc od złożenia powiadomienia.',
          covers:
            'Opis z wagą i skutkami. Dla podatności: złośliwy podmiot, jeśli jest znany, i aktualizacja zabezpieczeń. Dla incydentu: prawdopodobna przyczyna źródłowa i środki łagodzące.',
          within24:
            'Czeka na „poprawka dostępna od” i wtedy uruchamia ostatni zegar. Przygotowuje projekt sprawozdania końcowego z zamkniętego incydentu.',
        },
      ],
      users:
        'Musisz też poinformować dotkniętych użytkowników o problemie i o tym, co mogą zrobić (art. 14 ust. 8). Within24 przygotowuje projekt także tej wiadomości.',
    },
    scope: {
      heading: 'Czy CRA Cię dotyczy?',
      intro:
        'To zależy od tego, co dostarczasz, a nie od wielkości firmy. Potraktuj to jako pierwszą weryfikację, a potem porównaj swój przypadek z tekstem urzędowym.',
      shipHeading: 'Jeśli dostarczasz',
      usuallyHeading: 'Zwykle',
      items: [
        {
          name: 'Aplikacje mobilne, oprogramowanie desktopowe lub self-hosted',
          text: 'Objęte, gdy mogą się połączyć z urządzeniem lub siecią, co dotyczy prawie wszystkich (art. 2 ust. 1).',
        },
        {
          name: 'Urządzenia połączone i oprogramowanie układowe',
          text: 'Objęte. Niektóre kategorie produktów są wymienione jako ważne lub krytyczne (załączniki III i IV) i wymagają surowszej oceny zgodności (art. 7 i 8).',
        },
        {
          name: 'SDK i biblioteki',
          text: 'Objęte, gdy dostarczasz je w ramach działalności handlowej, odpłatnie lub za darmo (art. 3 pkt 22).',
        },
        {
          name: 'Tylko SaaS',
          text: 'Samo w sobie nieobjęte: usługi chmurowe podlegają raczej NIS2. Backend jest objęty, gdy jest zdalnym przetwarzaniem danych, którego produkt potrzebuje do działania, jak serwer za Twoją aplikacją (art. 3 pkt 2, motyw 12).',
        },
        {
          name: 'Open source bez działalności handlowej',
          text: 'Nieobjęte (motyw 18). Organizacje wspierające open source przeznaczone do użytku komercyjnego mają lżejsze obowiązki jako podmioty zarządzające oprogramowaniem open source (art. 24).',
        },
        {
          name: 'Spoza UE',
          text: 'Objęte w przypadku produktów udostępnianych na rynku UE, bez względu na siedzibę. Art. 14 ust. 7 określa, do którego CSIRT zgłaszasz.',
        },
      ],
      link: 'Sprawdź, które terminy dotyczą Twojego produktu',
    },
    faq: {
      heading: 'Pytania',
      items: [
        {
          q: 'Czy Cyber Resilience Act dotyczy SaaS?',
          a: 'Zwykle nie bezpośrednio. CRA obejmuje produkty z elementami cyfrowymi, a motyw 12 kieruje usługi chmurowe do NIS2. Backend w chmurze jest objęty, gdy jest zdalnym przetwarzaniem danych dla produktu, który dostarczasz, np. serwerem potrzebnym do działania aplikacji lub urządzenia (art. 3 pkt 1 i 2).',
        },
        {
          q: 'Od kiedy obowiązuje zgłaszanie z CRA?',
          a: 'Zgłaszanie aktywnie wykorzystywanych podatności i poważnych incydentów stosuje się od 11 września 2026 r. Pozostałe wymagania stosuje się od 11 grudnia 2027 r.',
        },
        {
          q: 'Czy zgłaszanie z CRA dotyczy produktów sprzedanych przed 2027 r.?',
          a: 'Tak. Obowiązki zgłaszania stosuje się od 11 września 2026 r. do wszystkich produktów z elementami cyfrowymi na rynku, także wprowadzonych do obrotu wcześniej (art. 69 ust. 3).',
        },
        {
          q: 'Czym to się różni od zgłoszeń z NIS2 i RODO?',
          a: 'Każdy akt ma własny wyzwalacz, organ i zegar. NIS2 obejmuje incydenty w podmiotach kluczowych i ważnych. RODO obejmuje naruszenia ochrony danych osobowych. Jeden incydent może podlegać wszystkim trzem, a Within24 prowadzi ich zegary obok siebie.',
        },
      ],
    },
    sourcesHeading: 'Źródła',
    sources: [
      {
        name: 'Rozporządzenie (UE) 2024/2847 (Cyber Resilience Act), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj',
      },
    ],
    next: {
      heading: 'Oblicz własne terminy',
      calculator: 'Oblicz terminy zgłoszeń',
      earlyAccess: 'Zacznij za darmo',
    },
  },
  formError: {
    invalid: {
      title: 'Sprawdź formularz',
      body: 'Brakowało niektórych danych albo były niepoprawne. Wróć i sprawdź adres e-mail oraz pozostałe pola.',
    },
    verification: {
      title: 'Nie udało się zweryfikować zgłoszenia',
      body: 'Kontrola antyspamowa nie powiodła się. Wróć i wyślij formularz ponownie.',
    },
    unavailable: {
      title: 'Zapisy są teraz niedostępne',
      body: 'Spróbuj ponownie później. Nic nie zostało zapisane.',
    },
    description: 'Nie udało się wysłać formularza.',
    backKit: 'Wróć do Incident Kit',
    backPricing: 'Wróć do cennika',
  },
  askChat: {
    launcherStrong: 'Masz pytania?',
    launcher: 'Zapytaj nasze AI',
    launcherOpen: 'Otwórz czat z naszym AI',
    hideLauncher: 'Ukryj',
    title: 'Zapytaj Within24',
    subtitle: 'AI odpowiada w kilka sekund, o każdej porze',
    close: 'Zamknij czat',
    restart: 'Nowy czat',
    greeting:
      'Cześć! Zapytaj mnie o wszystko w Within24: dyżury, eskalację, przejście z Opsgenie, terminy zgłoszeń w UE lub ceny.',
    suggestions: ['Ile to kosztuje?', 'Czy możemy przejść z Opsgenie?', 'Jak działa eskalacja?'],
    cra: 'Czy CRA dotyczy mojego produktu?',
    label: 'Twoje pytanie',
    placeholder: 'Zapytaj o cokolwiek w Within24…',
    send: 'Wyślij',
    note: 'Nie podawaj haseł ani danych osobowych.',
    you: 'Ty',
    ai: 'AI Within24',
    thinking: 'AI odpowiada',
    offTopic:
      'Pomagam tylko w sprawach Within24: dyżury, alerty, przejście z Opsgenie, terminy zgłoszeń w UE i ceny. Co chcesz wiedzieć?',
    left: 'Dziś zostało {n} z {max} pytań',
    count: '{n} z {max} znaków',
    errors: {
      empty: 'Najpierw wpisz pytanie.',
      network: 'Brak połączenia. Sprawdź internet i spróbuj ponownie.',
      robot: 'Nie udało się potwierdzić, że nie jesteś robotem. Odśwież stronę i spróbuj ponownie.',
      tooMany: 'To limit na dziś. Wróć jutro.',
      full: 'Ten czat jest już długi. Zacznij nowy czat, aby kontynuować.',
      unavailable: 'AI jest teraz niedostępne. Spróbuj ponownie później.',
    },
  },
  craCheck: {
    launcher: 'Czy CRA Cię dotyczy?',
    launcherOpen: 'Otwórz sprawdzenie CRA',
    hideLauncher: 'Ukryj',
    title: 'Sprawdzenie CRA',
    subtitle: 'AI, odpowiedzi z tekstu prawa',
    close: 'Zamknij sprawdzenie CRA',
    restart: 'Zacznij od nowa',
    stepOf: 'krok {n} z 4',
    stepDone: 'gotowe',
    stepsLabel: 'Kroki',
    steps: ['E-mail', 'Produkt', 'Odpowiedź', 'Twój problem'],
    you: 'Ty',
    greeting:
      'Cześć. Sprawdzam, czy unijny Cyber Resilience Act dotyczy Twojego produktu, i cytuję artykuły, na których opiera się odpowiedź.',
    askEmail:
      'Najpierw Twój służbowy e-mail. Używamy go, aby wrócić do Ciebie po sprawdzeniu i dać znać, gdy Within24 będzie gotowe.',
    askEmailSmall: 'Adres potwierdzasz e-mailem. Możesz zrezygnować w każdej chwili.',
    emailLabel: 'Służbowy e-mail',
    emailPlaceholder: 'ty@firma.pl',
    continue: 'Dalej',
    askProduct:
      'Dzięki. Teraz opisz swój produkt: co robi, kto go używa i jak się łączy. Wystarczy zdanie lub dwa.',
    productLabel: 'Opisz swój produkt',
    productPlaceholder: 'Kamera Wi-Fi z aplikacją na telefon…',
    examples: [
      {
        label: 'Inteligentny zamek',
        text: 'Produkujemy inteligentny zamek do drzwi. Ludzie otwierają go naszą aplikacją na telefon, a aplikacja łączy się z zamkiem przez naszą własną chmurę.',
      },
      {
        label: 'SaaS do zarządzania projektami',
        text: 'Aplikacja webowa do zarządzania projektami. Klienci używają jej w przeglądarce; nie trzeba niczego instalować.',
      },
      {
        label: 'Robimy aplikację',
        text: 'Robimy aplikację mobilną, którą ludzie instalują z App Store i Google Play.',
      },
    ],
    answerLabel: 'Twoja odpowiedź',
    answerPlaceholder: 'Twoja odpowiedź',
    questionsLeft: 'Mogę zadać jeszcze najwyżej {n}.',
    send: 'Wyślij',
    thinking: 'Sprawdzam',
    thinkingSteps: [
      'Czytam zakres i wyłączenia',
      'Porównuję z kategoriami z załączników III i IV',
      'Sprawdzam każdy artykuł z tekstem',
    ],
    verdicts: {
      in_scope: 'Tak, CRA ma zastosowanie',
      out_of_scope: 'Nie, CRA nie ma zastosowania',
      depends: 'To zależy',
      off_topic: 'To sprawdzenie dotyczy tylko CRA',
    },
    categories: {
      default: 'Kategoria domyślna',
      important_class_i: 'Ważny produkt, klasa I',
      important_class_ii: 'Ważny produkt, klasa II',
      critical: 'Krytyczny produkt',
    },
    clocks: {
      intro: 'Jeśli podatność w nim jest aktywnie wykorzystywana, zgłaszasz:',
      lanes: ['Wczesne ostrzeżenie', 'Powiadomienie', 'Sprawozdanie końcowe'],
      caption: '24 h · 72 h · 14 dni po poprawce',
      link: 'Oblicz swoje daty',
    },
    copy: 'Kopiuj odpowiedź',
    copied: 'Skopiowano',
    askPain:
      'Ostatnie pytanie. Co jest dla Ciebie teraz najtrudniejsze w zgłoszeniach z CRA lub w reagowaniu na incydenty?',
    askPainSmall:
      'Twoja odpowiedź trafia prosto do zespołu. Budujemy to, o czym ludzie piszą tutaj.',
    pains: {
      which_reports: 'Nie wiemy, jakie zgłoszenia nas obowiązują',
      reports_take_long: 'Pisanie zgłoszeń trwa za długo',
      nobody_watches_clock: 'Nikt nie pilnuje zegara w nocy',
      wrong_person_woken: 'Nocne alerty budzą niewłaściwą osobę',
      customers_ask_cra: 'Klienci pytają nas o CRA',
      other: 'Napiszę sam',
    },
    painLabel: 'Twój największy problem',
    painPlaceholder: 'Opisz własnymi słowami',
    thanks:
      'Dziękujemy. Czytamy każdą odpowiedź. Jeśli wiele zespołów wskaże ten sam problem, zajmiemy się nim najpierw.',
    checkInbox: 'Sprawdź skrzynkę i potwierdź adres.',
    earlyAccess: 'Zacznij za darmo',
    footnote: 'Zachowujemy to, co tu piszesz, aby ulepszać Within24.',
    privacy: 'Polityka prywatności',
    source: 'Odpowiedzi cytują rozporządzenie (UE) 2024/2847.',
    errors: {
      email: 'To nie wygląda na adres e-mail.',
      robot: 'Nie udało się potwierdzić, że nie jesteś robotem. Odśwież stronę i spróbuj ponownie.',
      tooMany: 'Za dużo sprawdzeń z Twojej sieci. Spróbuj ponownie za godzinę.',
      expired: 'To sprawdzenie wygasło. Zacznij od nowa, aby uruchomić nowe.',
      unavailable: 'Sprawdzenie jest teraz niedostępne. Spróbuj ponownie za kilka minut.',
      network: 'Brak połączenia. Sprawdź sieć i spróbuj ponownie.',
    },
  },
  privacy: {
    title: 'Polityka prywatności',
    description:
      'Jakie dane osobowe zbiera Within24, po co, którzy dostawcy je przetwarzają, jak długo je przechowujemy i jak skorzystać ze swoich praw.',
    lastUpdated: 'Ostatnia aktualizacja',
    updatedOn: '25 grudnia 2026',
    translationNote:
      'To jest tłumaczenie. Jeśli różni się od wersji angielskiej, obowiązuje wersja angielska.',
    intro:
      'Ta polityka wyjaśnia, jakie dane osobowe Within24 zbiera w serwisie within24.app, po co i co możesz z tym zrobić. Czytanie serwisu i korzystanie z kalkulatora nie wymagają żadnych danych osobowych. Twój e-mail zbieramy tylko wtedy, gdy wysyłasz jeden z naszych formularzy, korzystasz ze sprawdzenia CRA lub prosisz o pełną analizę przewodnika AI. Polityka obejmuje też czat pomocy i dziennik aktywności w naszej aplikacji internetowej (app.within24.app).',
    sections: [
      {
        heading: 'Kto odpowiada',
        blocks: [
          {
            p: 'Within24 prowadzi prywatna spółka zarejestrowana w Unii Europejskiej. Spółka jest administratorem opisanych tu danych osobowych. Z każdym pytaniem o tę politykę lub Twoje dane pisz na [hello@within24.app](mailto:hello@within24.app).',
          },
        ],
      },
      {
        heading: 'Co zbieramy i po co',
        blocks: [
          {
            table: {
              head: ['Gdzie', 'Co otrzymujemy', 'Po co'],
              rows: [
                [
                  'Kalkulator terminów',
                  'Nic. Działa w Twojej przeglądarce. Wpisane godziny zostają w adresie strony, żebyś mógł skopiować link; nigdy ich nie otrzymujemy.',
                  'Aby pokazać Twoje terminy.',
                ],
                [
                  'Analityka (Umami)',
                  'Odsłony stron i anonimowe zdarzenia, takie jak „użyto kalkulatora” lub „wybrano plan”, strona odsyłająca, rodzaj przeglądarki i urządzenia oraz kraj. Twój adres IP jest krótko używany do policzenia unikalnych odwiedzających i oszacowania kraju; nie jest zapisywany w danych analitycznych. Bez plików cookie.',
                  'Aby widzieć, które strony pomagają ludziom i którymi planami się interesują.',
                ],
                [
                  'Formularz Incident Kit',
                  'E-mail (wymagany). Opcjonalnie: firma, rodzaj produktu, które przepisy mają zastosowanie.',
                  'Aby wysłać Ci kit po potwierdzeniu e-maila.',
                ],
                [
                  'Formularz wczesnego dostępu',
                  'E-mail (wymagany). Opcjonalne odpowiedzi: czego potrzebujesz najpierw, co dostarczasz, wielkość firmy, Twoje obecne narzędzie do dyżurów, czy sprzedajesz w UE, jakich kanałów alertów potrzebujesz, wybrany plan, dowolna notatka.',
                  'Aby zaprosić Cię, gdy produkt będzie gotowy, i dowiedzieć się, co zbudować najpierw.',
                ],
                [
                  'Sprawdzenie CRA (czat w rogu strony)',
                  'E-mail (wymagany), wpisany opis produktu i odpowiedzi, odpowiedź udzielona przez AI, problem wskazany na końcu, strona, na której z niego korzystałeś, i czas.',
                  'Aby odpowiedzieć, czy CRA dotyczy Twojego produktu, odezwać się e-mailem po potwierdzeniu adresu i zdecydować, co zbudować dalej.',
                ],
                [
                  'Przewodnik AI (pole u góry strony głównej)',
                  'Opisany przez Ciebie problem, odpowiedź udzielona przez AI, strona, na której z niego korzystałeś, i czas. Tylko jeśli prosisz o pełną analizę: Twój e-mail i wysyłana analiza.',
                  'Aby odpowiedzieć, czy Within24 pasuje do Twojego problemu, wysłać Ci e-mailem pełną analizę, o którą prosisz, i zdecydować, co zbudować dalej.',
                ],
                [
                  'Czat „Zapytaj nasze AI” (przycisk w rogu strony)',
                  'Pytania, które wpisujesz, odpowiedzi AI, strona, na której z niego korzystasz, język czatu i czas. Bez e-maila i imienia.',
                  'Aby odpowiedzieć na Twoje pytania o Within24 i zdecydować, co budować dalej.',
                ],
                [
                  'Czat pomocy w aplikacji internetowej (app.within24.app)',
                  'E-mail Twojego konta i Twój workspace, wiadomości, które piszesz, dołączone obrazy (zapisane ponownie bez lokalizacji, danych aparatu i innych szczegółów pliku), odpowiedzi AI, strona, z której piszesz, język aplikacji i czas.',
                  'Aby odpowiedzieć na Twoje pytanie, aby zespół mógł naprawić to, co zgłaszasz, i odpowiedzieć e-mailem, oraz aby zdecydować, co zbudować dalej.',
                ],
                [
                  'AI przy incydentach (aplikacja internetowa)',
                  'Gdy korzystasz z AI przy incydentach (podsumowania alertów, szkice omówień, pytania i odpowiedzi na tablicy incydentu): treść alertu, oś czasu incydentu i notatki Twojego zespołu są wysyłane do modelu AI (Anthropic), który pisze tekst. Aby odpowiedzieć na pytanie na tablicy, model może też sprawdzić inne incydenty Twojego zespołu (ich alerty, osie czasu, notatki i omówienia) oraz to, kto ma dyżur. W szkicach omówień i na tablicy imiona i nazwiska osób są najpierw zastępowane etykietami. Adresy e-mail i numery telefonów nigdy nie są wysyłane.',
                  'Aby napisać podsumowanie, szkic omówienia lub odpowiedź, o którą prosisz.',
                ],
                [
                  'Dziennik aktywności w aplikacji internetowej (app.within24.app)',
                  'Które strony otwierasz, co zmieniasz (np. „utworzono zespół” lub „rozpoczęto import z Opsgenie”), czy każdy krok się udał, ile trwał i krótki komunikat o błędzie, wraz z Twoim kontem, przestrzenią roboczą i czasem. Także błędy, które Twoja przeglądarka napotyka w aplikacji, oraz czy wysłane do Ciebie alerty dotarły. Nigdy tego, co wpisujesz, Twoich kluczy API ani treści wiadomości.',
                  'Aby szybko znajdować i naprawiać problemy, pomóc Ci, gdy coś się nie uda, i widzieć, gdzie ludzie utykają.',
                ],
                [
                  'Skąd przyszła Twoja rejestracja i pierwsze kroki Twojej przestrzeni (aplikacja internetowa)',
                  'Gdy naciśniesz „Zacznij za darmo”: strona i przycisk, których użyłeś, witryna, która Cię do nas skierowała, oraz parametry kampanii w adresie (utm, identyfikator kliknięcia Google Ads), zapisane z Twoją nową przestrzenią. Dla każdej przestrzeni: kiedy pierwszy raz wykonała każdy krok (np. „rejestracja”, „pierwszy alert”, „pierwsze potwierdzenie”), które strony aplikacji otworzyła i w które dni. Nigdy to, co wpisujesz.',
                  'Aby wiedzieć, które strony i reklamy przyprowadzają osoby naprawdę korzystające z Within24 i gdzie nowe zespoły się zatrzymują.',
                ],
                [
                  'Jak Twoja przestrzeń korzysta z Within24 i notatki naszego zespołu na ten temat (aplikacja internetowa)',
                  'Każdego dnia liczby dla Twojej przestrzeni: otwarte strony, zmiany, alerty, incydenty, połączenia i potwierdzenia, czas do potwierdzenia, błędy. Aby pomóc naszemu zespołowi, model AI (Anthropic) czyta te liczby razem z Twoimi odpowiedziami z konfiguracji, źródłem rejestracji, rozmowami w czacie pomocy oraz, jeśli użyłeś tego samego e-maila na naszej stronie, sprawdzeniem CRA, przewodnikiem AI i odpowiedziami z wczesnego dostępu, i pisze krótką notatkę dla naszego zespołu: po co przyszedłeś, gdzie się zatrzymałeś i co możemy dla Ciebie zrobić. Nie przechowujemy notatki w naszej bazie danych. Raz w tygodniu notatki o kilku przestrzeniach, które najbardziej potrzebują pomocy, trafiają na prywatny czat naszego zespołu w Telegramie, z numerem przestrzeni, bez Twojego e-maila i imienia. Notatki nigdy nie są pokazywane poza naszym zespołem i nigdy same niczego o Tobie nie rozstrzygają.',
                  'Aby widzieć, którym zespołom potrzebna jest pomoc, napisać do Ciebie, gdy utkniesz, i zdecydować, co budować dalej.',
                ],
                [
                  'Oba formularze',
                  'Czas zapisu, użyty formularz i strona, z której przyszedłeś, wersja tekstu zgody oraz to, czy prosiłeś o okazjonalne nowości.',
                  'Aby udokumentować Twoją zgodę i szanować Twoje wybory.',
                ],
                [
                  'Google Ads (tylko jeśli zezwolisz na reklamowe pliki cookie)',
                  'Dopiero gdy klikniesz w banerze „Zezwól”: tag Google ustawia reklamowe pliki cookie i przekazuje Google strony, które oglądasz, kliknięcie reklamy, z której do nas trafiłeś (jeśli było), oraz informację, że kliknąłeś „Zacznij za darmo” lub wysłałeś któryś z naszych formularzy albo sprawdzenie CRA, razem z Twoim adresem IP i danymi przeglądarki. Nigdy nie wysyłamy Google Twojego e-maila, imienia ani tego, co wpisujesz. Jeśli nie zezwolisz, nic od Google się nie ładuje.',
                  'Aby wiedzieć, które reklamy przyprowadzają osoby, które się rejestrują lub proszą o wczesny dostęp, i przestać płacić za te, które tego nie robią.',
                ],
                [
                  'Kontrola botów (Cloudflare Turnstile)',
                  'Twój adres IP, odcisk TLS i identyfikator przeglądarki (user agent), przetwarzane przez Cloudflare.',
                  'Aby chronić formularze przed spamem.',
                ],
                [
                  'Hosting (Cloudflare Pages)',
                  'Dane techniczne każdego żądania, takie jak adres IP i przeglądarka, przetwarzane przez Cloudflare.',
                  'Aby dostarczać serwis i chronić go przed atakami.',
                ],
              ],
            },
          },
          {
            p: 'Nie sprzedajemy Twoich danych. Do reklamy używamy ich tylko tak, jak opisuje wiersz Google Ads, i tylko za Twoją zgodą.',
          },
          {
            p: 'Aby szybko reagować, nasz zespół otrzymuje na prywatnym czacie w Telegramie powiadomienia o błędach i krótkie, napisane przez AI podsumowania rozmów z naszymi czatami AI (czat pomocy, „Zapytaj nasze AI”, przewodnik AI i sprawdzenie CRA). Nie zawierają imion, adresów e-mail, numerów telefonów ani nazw firm.',
          },
        ],
      },
      {
        heading: 'Podstawy prawne',
        blocks: [
          {
            ul: [
              'Formularze i e-maile: Twoja zgoda (art. 6 ust. 1 lit. a) RODO), wyrażona, gdy wysyłasz formularz i potwierdzasz e-mail. Możesz ją wycofać w każdej chwili linkiem do rezygnacji w każdym e-mailu albo pisząc do nas.',
              'Sprawdzenie CRA: przetwarzamy to, co wpisujesz, aby udzielić odpowiedzi, o którą prosisz (art. 6 ust. 1 lit. b) RODO). E-maile po sprawdzeniu opierają się na Twojej zgodzie, wyrażonej przy potwierdzeniu adresu.',
              'Przewodnik AI: przetwarzamy to, co wpisujesz, oraz Twój e-mail, gdy prosisz o pełną analizę, aby udzielić odpowiedzi, o którą prosisz (art. 6 ust. 1 lit. b) RODO). E-maile wczesnego dostępu opierają się na Twojej zgodzie, wyrażonej przy potwierdzeniu adresu.',
              'Czat „Zapytaj nasze AI”: przetwarzamy to, co wpisujesz, aby udzielić odpowiedzi, o którą prosisz (art. 6 ust. 1 lit. b RODO).',
              'Czat pomocy w aplikacji internetowej: przetwarzamy Twoje wiadomości i obrazy, aby Ci odpowiedzieć i wspierać Cię w usłudze, z której korzystasz (art. 6 ust. 1 lit. b) RODO).',
              'Dziennik aktywności w aplikacji internetowej: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO) w niezawodnym działaniu usługi i szybkim naprawianiu błędów. Możesz w każdej chwili wnieść sprzeciw, pisząc do nas.',
              'Źródło rejestracji i pierwsze kroki przestrzeni: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO) w tym, by wiedzieć, które strony i reklamy pomagają i gdzie nowe zespoły się zatrzymują. Możesz w każdej chwili wnieść sprzeciw, pisząc do nas.',
              'Korzystanie z przestrzeni i notatki naszego zespołu: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO) w pomaganiu klientom w osiąganiu celów i budowaniu tego, czego potrzebują. Możesz w każdej chwili wnieść sprzeciw, pisząc do nas.',
              'Analityka, kontrola botów i hosting: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f) RODO) w prowadzeniu bezpiecznego serwisu i w wiedzy, które strony są przydatne. Wybraliśmy analitykę bez plików cookie, aby jak najmniej ingerować w Twoją prywatność.',
              'Google Ads: Twoja zgoda (art. 6 ust. 1 lit. a) RODO), wyrażona przyciskiem „Zezwól” w banerze. Możesz ją w każdej chwili wycofać przez „Ustawienia cookie” na dole każdej strony.',
            ],
          },
        ],
      },
      {
        heading: 'Dostawcy usług',
        blocks: [
          {
            p: 'Ci dostawcy przetwarzają dane w naszym imieniu. Google otrzymuje dane tylko wtedy, gdy zezwolisz na reklamowe pliki cookie, i wykorzystuje je jako odrębny administrator na podstawie [warunków ochrony danych Google Ads](https://business.safety.google/adscontrollerterms/). Nikt inny ich nie otrzymuje.',
          },
          {
            table: {
              head: ['Dostawca', 'Co robi', 'Gdzie', 'Jego warunki'],
              rows: [
                [
                  'Brevo SAS',
                  'Przechowuje zapisy z formularzy i wysyła e-maile z potwierdzeniem, kitem i analizą',
                  'Spółka we Francji; może przekazywać dane do USA i Indii',
                  '[Polityka prywatności Brevo](https://www.brevo.com/legal/privacypolicy/)',
                ],
                [
                  'Cloudflare, Inc.',
                  'Hostuje serwis (Pages) i prowadzi kontrolę botów (Turnstile)',
                  'Sieć globalna; spółka w USA',
                  '[Polityka prywatności Cloudflare](https://www.cloudflare.com/privacypolicy/), [Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/)',
                ],
                [
                  'Anthropic, PBC',
                  'Pisze odpowiedzi sprawdzenia CRA, przewodnika AI, czatu „Zapytaj nasze AI” i czatu pomocy w aplikacji internetowej na podstawie tego, co wpisujesz, i dołączonych obrazów oraz krótkie notatki dla naszego zespołu o tym, jak przestrzeń korzysta z Within24 oraz podsumowania alertów, szkice omówień i odpowiedzi na tablicy w AI przy incydentach (model AI)',
                  'Spółka w USA',
                  '[Polityka prywatności Anthropic](https://www.anthropic.com/legal/privacy)',
                ],
                [
                  'Hetzner Online GmbH',
                  'Hostuje nasz serwer API oraz bazę danych sprawdzenia CRA, przewodnika AI, czatu „Zapytaj nasze AI” i czatu pomocy',
                  'Spółka w Niemczech; nasz serwer jest w UE (w Niemczech lub Finlandii)',
                  '[Polityka prywatności Hetzner](https://www.hetzner.com/legal/privacy-policy/)',
                ],
                [
                  'Umami Software, Inc.',
                  'Analityka bez plików cookie',
                  'UE i USA',
                  '[Polityka prywatności Umami](https://umami.is/privacy)',
                ],
                [
                  'Google Ireland Limited',
                  'Mierzy, które reklamy przynoszą rejestracje (Google Ads), tylko jeśli zezwolisz na reklamowe pliki cookie',
                  'Spółka w Irlandii; Google może przetwarzać dane w USA',
                  '[Polityka prywatności Google](https://policies.google.com/privacy), [Jak Google korzysta z danych z witryn](https://policies.google.com/technologies/partner-sites)',
                ],
              ],
            },
          },
        ],
      },
      {
        heading: 'Przekazywanie danych poza UE',
        blocks: [
          {
            p: 'Niektórzy dostawcy przetwarzają dane w USA lub w innych miejscach poza UE. Cloudflare opiera się na ramach ochrony danych UE–USA (Data Privacy Framework), a zapasowo na standardowych klauzulach umownych Komisji Europejskiej. W przypadku Brevo, Anthropic i Umami zabezpieczenia opisują ich polityki prywatności i warunki przetwarzania danych. W przypadku Google zabezpieczenia opisują jego polityka prywatności i warunki ochrony danych Google Ads.',
          },
        ],
      },
      {
        heading: 'Jak długo przechowujemy dane',
        blocks: [
          {
            ul: [
              'Potwierdzone zapisy: do czasu rezygnacji lub prośby o usunięcie. Gdy lista wczesnego dostępu zostanie zamknięta, usuwamy odpowiedzi, których już nie potrzebujemy.',
              'Sprawdzenie CRA: to, co wpisujesz, odpowiedzi i Twój e-mail usuwamy 24 miesiące po ostatnim użyciu sprawdzenia lub wcześniej na Twoją prośbę.',
              'Przewodnik AI: to, co wpisujesz, i odpowiedzi usuwamy 24 miesiące po zadaniu pytania lub wcześniej na Twoją prośbę.',
              'Czat pomocy: Twoje wiadomości, odpowiedzi i dołączone obrazy usuwamy 24 miesiące po ostatniej wiadomości w rozmowie lub wcześniej na Twoją prośbę. Obrazy, których nie wyślesz, usuwamy po jednym dniu.',
              'Dziennik aktywności: usuwany po 7 dniach, a po usunięciu Twojego konta od razu.',
              'Źródło rejestracji i pierwsze kroki przestrzeni: przechowywane, dopóki przestrzeń istnieje, i usuwane razem z nią.',
              'Dzienne liczby korzystania z przestrzeni: przechowywane, dopóki przestrzeń istnieje, i usuwane razem z nią. Notatki AI nie są przechowywane w naszej bazie danych; te wysłane na czat Telegram naszego zespołu tam pozostają.',
              'Czat „Zapytaj nasze AI”: Twoje pytania i odpowiedzi usuwamy 24 miesiące po zadaniu pytania albo wcześniej, jeśli o to poprosisz.',
              'Analityka: przechowywana jako zbiorcze statystyki.',
              'Google Ads: pliki cookie w tym serwisie wygasają najpóźniej po 90 dniach; Google przechowuje dane reklamowe przez okresy określone w jego warunkach. Twoja odpowiedź w banerze cookie zostaje w przeglądarce przez 6 miesięcy, potem pytamy ponownie.',
              'Dane hostingu i kontroli botów: przechowywane przez Cloudflare przez okresy określone w jego warunkach.',
            ],
          },
        ],
      },
      {
        heading: 'Twoje prawa',
        blocks: [
          {
            p: 'Możesz poprosić nas o pokazanie, sprostowanie, usunięcie lub wyeksportowanie danych, które o Tobie mamy. Możesz też sprzeciwić się przetwarzaniu opartemu na naszym prawnie uzasadnionym interesie albo w każdej chwili wycofać zgodę. Wycofanie zgody nie wpływa na przetwarzanie, które odbyło się wcześniej.',
          },
          {
            p: 'Napisz na [hello@within24.app](mailto:hello@within24.app); odpowiadamy w ciągu miesiąca. Możesz też złożyć skargę do organu ochrony danych, w szczególności w państwie UE, w którym mieszkasz lub pracujesz, albo tam, gdzie Twoim zdaniem doszło do problemu (art. 77 RODO).',
          },
        ],
      },
      {
        heading: 'Pliki cookie',
        id: 'cookies',
        blocks: [
          {
            p: 'Within24 nie ustawia własnych plików cookie. Tylko jeśli klikniesz w banerze „Zezwól”, ładuje się tag Google i ustawia reklamowe pliki cookie, takie jak _gcl_au, które wygasają najpóźniej po 90 dniach; Google może też ustawiać pliki cookie we własnych domenach, wymienione w [informacjach Google o plikach cookie](https://business.safety.google/adscookies/). Jeśli nie zezwolisz, nic od Google się nie ładuje. Odpowiedź możesz zmienić w każdej chwili przez „Ustawienia cookie” na dole każdej strony. Pamięć lokalna (local storage) Twojej przeglądarki przechowuje Twój język, odpowiedź w banerze i zamknięte podpowiedzi; to nigdy do nas nie trafia. Narzędzie analityczne działa bez plików cookie. Gdy ładuje się formularz, kontrola botów Cloudflare może ustawić niezbędne pliki cookie bezpieczeństwa, opisane na [liście plików cookie Cloudflare](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/).',
          },
        ],
      },
      {
        heading: 'Zmiany tej polityki',
        blocks: [
          {
            p: 'Gdy zmieniamy sposób przetwarzania danych, aktualizujemy tę stronę i jej datę. Jeśli zmiana dotyczy tego, na co się zgodziłeś, napiszemy do Ciebie, zanim zacznie obowiązywać.',
          },
        ],
      },
    ] as PrivacySection[],
  },
  legal: {
    title: 'Nota prawna',
    description: 'Kto prowadzi ten serwis i jak się z nim skontaktować.',
    operator: 'Operator',
    companyGeneral: 'Prywatna spółka zarejestrowana w Unii Europejskiej',
    countryGeneral: 'Unia Europejska',
    country: 'Kraj',
    email: 'E-mail',
    emailPending: 'podamy po skonfigurowaniu domeny',
    translationNote:
      'To jest tłumaczenie. Jeśli różni się od wersji angielskiej, obowiązuje wersja angielska.',
  },
  calculator: {
    deadlineName: '{stage} {regime}',
    formHeading: 'Twój incydent',
    resultHeading: 'Terminy zgłoszeń',
    events: {
      legend: 'Co się stało? Zaznacz każde zdarzenie, które ma zastosowanie',
      hint: 'Sam sprawdź te pola, zanim zaufasz wynikowi.',
      labels: {
        'cra.actively_exploited_vulnerability':
          'CRA: aktywnie wykorzystywana podatność w Twoim produkcie',
        'cra.severe_incident':
          'CRA: poważny incydent mający wpływ na bezpieczeństwo Twojego produktu',
        'nis2.significant_incident': 'NIS2: poważny incydent',
        'gdpr.personal_data_breach': 'RODO: naruszenie ochrony danych osobowych',
      },
    },
    helper: {
      summary: 'Nie wiesz, które pola zaznaczyć? Odpowiedz na trzy pytania',
      cra: {
        legend:
          'Czy jesteś producentem produktu z elementami cyfrowymi sprzedawanego w UE i czy ten produkt jest dotknięty?',
        no: 'Nie',
        vulnerability: 'Tak: podatność w nim jest aktywnie wykorzystywana',
        incident: 'Tak: poważny incydent ma wpływ na jego bezpieczeństwo',
        both: 'Tak: jedno i drugie',
      },
      nis2: {
        legend:
          'Czy Twoja organizacja jest podmiotem kluczowym lub ważnym w rozumieniu NIS2 i czy to poważny incydent?',
        yes: 'Tak',
        no: 'Nie',
      },
      gdpr: {
        legend: 'Czy incydent obejmuje naruszenie ochrony danych osobowych, za które odpowiadasz?',
        yes: 'Tak',
        no: 'Nie',
      },
      apply: 'Zaznacz pasujące pola',
      applied: 'Pola zaznaczone na podstawie odpowiedzi. Sprawdź je, zanim zaufasz wynikowi.',
      appliedNone: 'Twoje odpowiedzi nie pasują do żadnego pola. Sprawdź je sam.',
    },
    aware: {
      label: 'Moment powzięcia wiadomości',
      readAs: 'Odczytano jako {utc}.',
      gap: 'Ten czas lokalny nie istnieje (zegary przestawiono do przodu). Użyto wcześniejszego odczytu: {utc}.',
      ambiguous:
        'Ten czas lokalny występuje dwa razy (zegary cofnięto). Użyto wcześniejszego: {utc}.',
      required: 'Podaj, kiedy dowiedziałeś się o zdarzeniu.',
      useNow: 'Ustaw bieżący czas',
    },
    invalidDate: 'Podaj pełną datę i godzinę.',
    country: {
      label: 'Państwo zgłoszenia',
      hint: 'Terminy liczone w miesiącach używają czasu tego państwa ({zone}).',
    },
    countryNames: {
      AT: 'Austria',
      BE: 'Belgia',
      BG: 'Bułgaria',
      HR: 'Chorwacja',
      CY: 'Cypr',
      CZ: 'Czechy',
      DK: 'Dania',
      EE: 'Estonia',
      FI: 'Finlandia',
      FR: 'Francja',
      DE: 'Niemcy',
      GR: 'Grecja',
      HU: 'Węgry',
      IE: 'Irlandia',
      IT: 'Włochy',
      LV: 'Łotwa',
      LT: 'Litwa',
      LU: 'Luksemburg',
      MT: 'Malta',
      NL: 'Niderlandy',
      PL: 'Polska',
      PT: 'Portugalia',
      RO: 'Rumunia',
      SK: 'Słowacja',
      SI: 'Słowenia',
      ES: 'Hiszpania',
      SE: 'Szwecja',
    } as Record<string, string>,
    displayZone: {
      label: 'Pokaż godziny w strefie',
      hint: 'Zmienia tylko sposób wyświetlania godzin, nie terminy.',
    },
    anchors: {
      fix_available_at: {
        label: 'Pierwsza poprawka lub środek łagodzący dostępne od (opcjonalnie)',
        hint: 'Do sprawozdania końcowego z CRA. Zostaw puste, jeśli jeszcze ich nie ma.',
      },
      notification_submitted_at: {
        label: 'Powiadomienie złożone (opcjonalnie)',
        hint: 'Do sprawozdania końcowego. Zostaw puste, jeśli jeszcze go nie złożyłeś.',
      },
    },
    fixBeforeAware:
      'Poprawka jest wcześniejsza niż chwila, w której się dowiedziałeś. Sprawdź obie godziny: tego przypadku reguły jeszcze nie obejmują.',
    result: {
      exampleCaption: 'Przykład: dowiedziano się {time}.',
      liveCaption: 'Dowiedziano się {time}.',
      summary: '{country} (czas organu) · godziny w strefie {zone}',
      change: 'Zmień',
      unverified:
        'Reguły nie zostały jeszcze sprawdzone z tekstem urzędowym. Sprawdź każdy termin z jego źródłem, zanim na nim polegasz.',
      noEvents: 'Zaznacz co najmniej jedno zdarzenie, aby zobaczyć terminy.',
      noAware: 'Podaj, kiedy się dowiedziałeś, aby zobaczyć terminy.',
      columns: {
        deadline: 'Termin',
        due: 'Do kiedy',
        left: 'Pozostało',
        calendar: 'Kalendarz',
      },
      dueAuthority: 'Czas organu ({country}): {time}',
      dueUtc: 'UTC: {time}',
      source: 'Źródło',
      overdueBy: 'Po terminie o {time}',
      dueIn: 'Termin za {time}',
      pending: '—',
      waiting: {
        aware_at: 'Czeka na chwilę, w której się dowiedziałeś.',
        fix_available_at:
          'Czeka na poprawkę lub środek łagodzący. Podaj, kiedy pierwszy był dostępny, aby obliczyć ten termin.',
        notification_submitted_at:
          'Czeka na powiadomienie. Podaj, kiedy je złożyłeś, aby obliczyć ten termin.',
      },
      downloadOne: 'Pobierz .ics',
      downloadOneLabel: 'Pobierz termin „{deadline}” jako plik kalendarza (.ics)',
      downloadAll: 'Pobierz wszystkie terminy (.ics)',
      copyLink: 'Kopiuj link do tego obliczenia',
      copied: 'Link skopiowany.',
      copyFallback: 'Skopiuj ten link',
      nowOverdue: 'Termin „{deadline}” właśnie minął.',
      noscript: 'Kalkulator wymaga JavaScriptu. Tabela pokazuje przykład.',
      linkInvalid: 'Niektórych wartości z linku nie udało się odczytać i zostały pominięte.',
      linkOtherRules:
        'Ten link powstał z regułami {old}. Obliczono go z bieżącymi regułami {current}.',
      errors: {
        unsupported_event:
          'Jedno z wybranych zdarzeń nie ma reguł w tym akcie. Odznacz je, aby zobaczyć terminy.',
        unknown_reporting_timezone: 'Ta przeglądarka nie zna strefy czasowej państwa zgłoszenia.',
        notification_submitted_before_aware_at:
          'Powiadomienie jest wcześniejsze niż chwila, w której się dowiedziałeś. Sprawdź obie godziny.',
      },
    },
    timeline: {
      aware: 'Dowiedziano się',
      now: 'Teraz',
      later: 'później',
      tick: '+{hours} h',
      lanes: {
        'cra.actively_exploited_vulnerability': 'CRA · podatność',
        'cra.severe_incident': 'CRA · poważny incydent',
        'nis2.significant_incident': 'NIS2',
        'gdpr.personal_data_breach': 'RODO',
      },
      stages: {
        early_warning: 'Wczesne ostrzeżenie',
        notification: 'Powiadomienie',
        final_report: 'Sprawozdanie końcowe',
      },
      waiting: {
        aware_at: 'czeka',
        fix_available_at: 'czeka: poprawka',
        notification_submitted_at: 'czeka: powiadomienie',
      },
    },
    stages: {
      early_warning: 'wczesne ostrzeżenie',
      notification: 'powiadomienie',
      final_report: 'sprawozdanie końcowe',
    },
    eventTypes: {
      actively_exploited_vulnerability: 'Aktywnie wykorzystywana podatność',
      severe_incident: 'Poważny incydent',
      significant_incident: 'Poważny incydent',
      personal_data_breach: 'Naruszenie ochrony danych osobowych',
    },
    ics: {
      summary: 'Termin: {deadline}',
      due: 'Do {reporting} (czas organu), {utc}.',
      source: 'Źródło: {url}',
      rules: 'Reguły {version}.',
      disclaimer: 'Reguły nie zostały jeszcze sprawdzone z tekstem urzędowym.',
    },
  },
};
