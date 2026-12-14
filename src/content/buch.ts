import type { Media } from './types';

/**
 * Links in das Fachbuch „IT-Berufe – Fachstufe Technische IT-Berufe, Lernfelder 6–9“ (Westermann, 2. Auflage)
 * in der BiBox. Die Seitenzahl in der Adresse entspricht der gedruckten Seitenzahl.
 * Der Link funktioniert nur mit eigener BiBox-Lizenz. Inhalte aus dem Buch kommen nicht ins Repo,
 * die Unterthemen erklären den Stoff in eigenen Worten.
 */
export const BUCH_LF6_9 = {
  titel: 'IT-Berufe Fachstufe LF 6–9',
  url: (seite: number) => `https://bibox2.westermann.de/v2/book/5414/page/${seite}`,
};

export function buchLink(seite: number, title: string): Media {
  return { type: 'link', url: BUCH_LF6_9.url(seite), title, source: 'BiBox' };
}
