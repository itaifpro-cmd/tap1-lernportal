import { useParams } from 'react-router';
import { getSubtopic, topicHref, unitHref, type SubtopicEntry } from '@/content';
import type { UnitKind } from '@/content/types';
import { UNIT_LABEL, unitsOf } from '@/content/units';

/** Löst /lernen/:partId/:topicId/:subtopicId/... auf (null, wenn ungültig) */
export function useSubtopicRoute(): SubtopicEntry | null {
  const { partId, topicId, subtopicId } = useParams();
  const entry = getSubtopic(subtopicId);
  if (!entry || entry.part.id !== partId || entry.topic.id !== topicId) return null;
  return entry;
}

/** Was kommt nach dieser Einheit? (Lektion → Karten → Quiz → nächstes Unterthema → Thema) */
export function nextAfter(entry: SubtopicEntry, kind: UnitKind): { href: string; label: string; isTopic: boolean } {
  const units = unitsOf(entry.subtopic).filter((u) => u.available);
  const idx = units.findIndex((u) => u.kind === kind);
  const next = units[idx + 1];
  if (next) return { href: unitHref(entry, next.kind), label: `Weiter: ${UNIT_LABEL[next.kind]}`, isTopic: false };
  const subs = entry.topic.subtopics;
  for (let i = entry.indexInTopic + 1; i < subs.length; i++) {
    const first = unitsOf(subs[i]).find((u) => u.available);
    if (first) {
      const e = getSubtopic(subs[i].id);
      if (e) return { href: unitHref(e, first.kind), label: `Weiter: ${subs[i].title}`, isTopic: false };
    }
  }
  return { href: topicHref(entry), label: 'Zum Thema', isTopic: true };
}

export const partClass = (entry: { part: { number: number } }) => `part-${entry.part.number}`;
