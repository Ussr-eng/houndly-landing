import type { Locale } from '../config';
import type { OpsgenieStrings } from './types';
import { en } from './en';
import { de } from './de';
import { fr } from './fr';
import { pl } from './pl';
import { ru } from './ru';

const strings: Record<Locale, OpsgenieStrings> = { en, de, fr, pl, ru };

/** Strings for the Opsgenie pages in `locale`. */
export function og(locale: Locale): OpsgenieStrings {
  return strings[locale];
}
