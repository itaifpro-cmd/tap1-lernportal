/**
 * Kann-Listen: Schlüssel für die Haken und die Zusammenstellung je Lernfeld
 * ========================================================================
 * Ein Haken („kann ich“) wird in `ap1:progress` unter `kann[<schlüssel>]` mit Zeitstempel gespeichert.
 *
 * - Punkte aus den Kann-Listen der Schule: `liste:<listen-id>:<punkt-id>` (feste ids in kannlisten.ts)
 * - Lernziele eines Unterthemas: `ziel:<unterthema-id>:<hash des Textes>`
 * - Themen aus dem Unterricht, die im Portal noch fehlen: `fehlt:<lernfeld-id>:<hash des Textes>`
 *
 * Lernziele haben keine eigene id. Ändert sich ihr Text, ist der Haken weg. Das ist gewollt: Lieber einmal
 * neu abhaken als ein Haken an einem Ziel, das jetzt etwas anderes verlangt.
 */
import { getSubtopic, type SubtopicEntry } from '@/content';
import { KANN_LISTEN, type KannListe } from '@/content/kannlisten';
import { subtopicsOfLernfeld, type Lernfeld } from '@/content/lernfelder';

/** Kurzer, stabiler Hash (FNV-1a, 32 Bit). Leerraum und Groß-/Kleinschreibung zählen nicht. */
export function textHash(text: string): string {
  const s = text.trim().replace(/\s+/g, ' ').toLowerCase();
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export const punktKey = (listeId: string, punktId: string) => `liste:${listeId}:${punktId}`;
export const zielKey = (subtopicId: string, text: string) => `ziel:${subtopicId}:${textHash(text)}`;
export const fehltKey = (lernfeldId: string, text: string) => `fehlt:${lernfeldId}:${textHash(text)}`;

export interface KannEintrag {
  key: string;
  text: string;
  /** Unterthemen zum Nachlernen */
  links: SubtopicEntry[];
}

export interface KannGruppe {
  id: string;
  titel?: string;
  eintraege: KannEintrag[];
}

/** Eine Kann-Liste der Schule, aufbereitet für die Anzeige */
export interface SchulListe {
  liste: KannListe;
  gruppen: KannGruppe[];
}

/** Lernziele eines Unterthemas */
export interface ZielGruppe {
  entry: SubtopicEntry;
  eintraege: KannEintrag[];
}

export interface LernfeldKann {
  /** Kann-Listen der Schule, nach Lehrjahr sortiert */
  listen: SchulListe[];
  /** Unterthemen des Lernfelds mit ihren Lernzielen */
  ziele: ZielGruppe[];
  /** Unterthemen ohne Lernziele (meist „Inhalt folgt“) */
  ohneZiele: SubtopicEntry[];
  /** Themen aus dem Unterricht, die im Portal noch fehlen */
  fehlt: KannEintrag[];
  /** Alle Schlüssel, ohne Doppelte */
  keys: string[];
}

export function zieleOf(entry: SubtopicEntry): KannEintrag[] {
  return (entry.subtopic.goals ?? []).map((g) => ({ key: zielKey(entry.subtopic.id, g), text: g, links: [] }));
}

function aufbereiten(liste: KannListe): SchulListe {
  return {
    liste,
    gruppen: liste.abschnitte.map((a, i) => ({
      id: `${liste.id}-${i}`,
      titel: a.titel,
      eintraege: a.punkte.map((p) => ({
        key: punktKey(liste.id, p.id),
        text: p.text,
        links: (p.subtopics ?? []).map((id) => getSubtopic(id)).filter((e): e is SubtopicEntry => !!e),
      })),
    })),
  };
}

export function kannOfLernfeld(lf: Lernfeld, listen: KannListe[] = KANN_LISTEN): LernfeldKann {
  const schul = listen
    .filter((l) => l.lernfeld === lf.nummer)
    .sort((a, b) => (a.lehrjahr ?? 0) - (b.lehrjahr ?? 0))
    .map(aufbereiten);
  const entries = subtopicsOfLernfeld(lf);
  const ziele = entries.map((entry) => ({ entry, eintraege: zieleOf(entry) })).filter((z) => z.eintraege.length > 0);
  const ohneZiele = entries.filter((e) => !e.subtopic.goals?.length);
  const fehlt = (lf.fehlt ?? []).map((t) => ({ key: fehltKey(lf.id, t), text: t, links: [] }));
  const keys = [
    ...schul.flatMap((s) => s.gruppen.flatMap((g) => g.eintraege.map((e) => e.key))),
    ...ziele.flatMap((z) => z.eintraege.map((e) => e.key)),
    ...fehlt.map((e) => e.key),
  ];
  return { listen: schul, ziele, ohneZiele, fehlt, keys: [...new Set(keys)] };
}

export function kannStand(kann: Record<string, string>, keys: string[]) {
  const done = keys.filter((k) => !!kann[k]).length;
  return { done, total: keys.length, fraction: keys.length ? done / keys.length : 0 };
}
