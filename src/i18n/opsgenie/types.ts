// Strings for the three Opsgenie articles (/opsgenie-end-of-support/, /opsgenie-import/,
// /opsgenie-vs-within24/). Kept apart from the main dictionaries: they are long and only these
// pages use them. Every locale file is typed with OpsgenieStrings, so a missing string fails the build.
//
// Facts about Opsgenie come from Atlassian, checked on 2026-12-04:
// https://www.atlassian.com/blog/company-news/evolution-of-it-operations,
// https://www.atlassian.com/software/opsgenie/migration and https://www.atlassian.com/licensing/opsgenie.
// Facts about the import come from the web app (houndly-app, "Import from Opsgenie").

export interface QA {
  q: string;
  a: string;
}

export interface Card {
  title: string;
  text: string;
}

export interface Link {
  label: string;
  /** Locale-neutral site path ("/pricing/") or a full https URL. */
  href: string;
}

/** One piece of an article section, rendered as plain HTML (text only, never markup). */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'cards'; cards: Card[]; /** Index of the card drawn as ours. */ ours?: number }
  | {
      kind: 'table';
      columns: string[];
      rows: string[][];
      /** Columns drawn green. */ win?: number[];
    }
  | { kind: 'note'; text: string }
  | { kind: 'links'; links: Link[] };

export interface Section {
  /** Anchor for the table of contents: lowercase English. */
  id: string;
  heading: string;
  blocks: Block[];
}

export interface Article {
  /** <title>, at most 60 characters. */
  title: string;
  /** Meta description, at most 155 characters. */
  description: string;
  breadcrumb: string;
  heading: string;
  /** Part of the heading drawn in colour on the link preview (src/lib/og/card.ts). */
  ogHighlight?: string;
  /** Amber for a date that matters; blue otherwise. */
  ogAccent?: 'blue' | 'amber';
  lead: string;
  /** "Last checked ..." line under the lead. */
  checked: string;
  sections: Section[];
  faq: QA[];
}

export interface OpsgenieStrings {
  common: {
    breadcrumbHub: string;
    toc: string;
    faqHeading: string;
    relatedHeading: string;
    links: {
      end: string;
      import: string;
      vs: string;
      plan: string;
      pricing: string;
    };
    cta: {
      heading: string;
      text: string;
      /** The price the ads name, in one line next to the sign-up button. */
      price: string;
      /**
       * What Within24 is, in one or two sentences: shown under the lead on screens where the
       * sign-up box sits below the first screen (phones and tablets).
       */
      short: string;
      button: string;
    };
    sources: string;
  };
  end: Article & {
    /**
     * The sign-up box on this page: visitors come from a search for the shutdown date and have
     * not heard of Within24, so it says what the product is rather than "try the import".
     */
    cta: { heading: string; text: string };
    stats: {
      sale: { value: string; label: string };
      support: { value: string; label: string };
      /** The number of days is filled in at build time and in the browser. */
      left: { label: string; over: string };
    };
  };
  import: Article;
  vs: Article;
}
