import type { Subtopic } from './types';

/**
 * Unterthema ohne Inhalte (Gerüst). Erscheint in der Übersicht als "Inhalt folgt"
 * und wird im Lernplan mit geschätzter Dauer eingeplant.
 */
export function geplant(
  id: string,
  title: string,
  summary: string,
  extra: Partial<Omit<Subtopic, 'id' | 'title' | 'summary' | 'status'>> = {},
): Subtopic {
  return { id, title, summary, status: 'platzhalter', ...extra };
}
