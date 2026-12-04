// Strings for the three Opsgenie pages (/opsgenie-end-of-support/, /opsgenie-import/,
// /opsgenie-vs-within24/). Kept apart from the main dictionaries: they are long and only these
// pages use them. Every locale file is typed with OpsgenieStrings, so a missing string fails the build.
//
// Facts about Opsgenie come from Atlassian, checked on 2026-12-04:
// https://www.atlassian.com/blog/company-news/evolution-of-it-operations,
// https://www.atlassian.com/software/opsgenie/migration and https://www.atlassian.com/licensing/opsgenie.

export interface QA {
  q: string;
  a: string;
}

export interface Hero {
  /** <title>, at most 60 characters. */
  title: string;
  /** Meta description, at most 155 characters. */
  description: string;
  breadcrumb: string;
  heading: string;
  headingMuted: string;
  intro: string;
  /** Short lines with a tick under the email field. */
  perks: string[];
  /** One line under the perks, above the thin rule. */
  note: string;
}

export interface Card {
  title: string;
  text: string;
}

export interface OpsgenieStrings {
  common: {
    breadcrumbHub: string;
    faqHeading: string;
    relatedHeading: string;
    links: {
      end: string;
      import: string;
      vs: string;
      plan: string;
      pricing: string;
    };
    source: string;
    /** "Dates checked against Atlassian's announcement on {date}." */
    checked: string;
    checkedDate: string;
  };
  end: Hero & {
    countdown: {
      /** Above the number: "Days until Opsgenie is switched off" (no plural forms needed). */
      label: string;
      /** Under the number: the date itself. */
      date: string;
      /** Replaces the number once the date has passed. */
      over: string;
    };
    dates: {
      heading: string;
      rows: { date: string; what: string }[];
      alias: string;
    };
    ways: {
      heading: string;
      intro: string;
      cards: Card[];
      ours: number;
    };
    steps: {
      heading: string;
      intro: string;
      items: Card[];
      more: string;
    };
    faq: QA[];
  };
  import: Hero & {
    steps: {
      heading: string;
      key: { title: string; items: string[]; after: string };
      watch: Card;
      check: { title: string; text: string; columns: [string, string]; rows: [string, string][] };
      point: Card;
    };
    undo: Card;
    faq: QA[];
  };
  vs: Hero & {
    table: {
      heading: string;
      intro: string;
      columns: [string, string, string];
      rows: { what: string; them: string; us: string; usWins?: boolean }[];
    };
    pick: {
      them: { title: string; items: string[] };
      us: { title: string; items: string[] };
    };
    faq: QA[];
  };
}
