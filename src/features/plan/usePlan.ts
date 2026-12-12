import { useMemo } from 'react';
import { ALL_SUBTOPICS, getSubtopic, unitHref } from '@/content';
import { UNIT_LABEL, unitsOf } from '@/content/units';
import { useProgress, type ProgressData } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { usePlanStore } from '@/stores/plan';
import { toISO, todayISO, type ISODate } from '@/lib/dates';
import { buildPlan, planStatus, type Plan, type PlanItem, type PlannerUnit } from '@/lib/planner';

const day = (iso?: string): ISODate | undefined => (iso ? toISO(new Date(iso)) : undefined);

/** Alle Einheiten aus den Inhalten, mit Erledigt-Datum aus dem Fortschritt */
export function plannerUnits(p: ProgressData): PlannerUnit[] {
  const out: PlannerUnit[] = [];
  for (const e of ALL_SUBTOPICS) {
    for (const u of unitsOf(e.subtopic)) {
      const doneOn =
        u.kind === 'lektion'
          ? day(p.lessons[e.subtopic.id]?.completedAt)
          : u.kind === 'karten'
            ? day(p.decks[e.subtopic.id]?.completedAt)
            : day(p.quizzes[e.subtopic.id]?.passedAt);
      out.push({
        id: `${e.subtopic.id}:${u.kind}`,
        subtopicId: e.subtopic.id,
        topicId: e.topic.id,
        partNumber: e.part.number,
        kind: u.kind,
        minutes: u.minutes,
        available: u.available,
        doneOn: u.available ? doneOn : undefined,
      });
    }
  }
  return out;
}

export function usePlan() {
  const config = usePlanStore((s) => s.config);
  const progress = useProgress();
  const examDate = useSettings((s) => s.examDate);
  const today = todayISO();
  return useMemo(() => {
    if (!config) return null;
    const units = plannerUnits(progress);
    const plan = buildPlan(config, examDate, units, today);
    return { config, plan, status: planStatus(plan, today), today };
  }, [config, progress, examDate, today]);
}

/** Nächste offene Einheit in Planreihenfolge (Überfälliges zuerst) */
export function nextPlannedItem(plan: Plan): { item: Extract<PlanItem, { kind: 'unit' }>; date: ISODate } | undefined {
  for (const d of plan.days)
    for (const i of d.items) if (i.kind === 'unit' && i.unit.available && !i.unit.doneOn) return { item: i, date: d.date };
  return undefined;
}

/** Anzeige-Infos für einen Plan-Eintrag */
export function describeItem(i: PlanItem): { title: string; subtitle: string; href?: string; done?: boolean; partNumber?: number; placeholder?: boolean } {
  switch (i.kind) {
    case 'unit': {
      const e = getSubtopic(i.unit.subtopicId);
      return {
        title: e?.subtopic.title ?? i.unit.subtopicId,
        subtitle: `${UNIT_LABEL[i.unit.kind]}${i.unit.available ? '' : ' · Inhalt folgt'}`,
        href: e && i.unit.available ? unitHref(e, i.unit.kind) : e ? `/lernen/${e.part.id}/${e.topic.id}` : undefined,
        done: !!i.unit.doneOn,
        partNumber: e?.part.number,
        placeholder: !i.unit.available,
      };
    }
    case 'review':
      return { title: 'Wiederholen', subtitle: 'Fällige Lernkarten & Fehlerheft', href: '/ueben' };
    case 'catchup':
      return { title: 'Puffer: nachholen oder vorarbeiten', subtitle: 'Offene Einheiten erledigen', href: '/lernen' };
    case 'mock':
      return { title: `Probeklausur ${i.index}`, subtitle: '90 Min. + Selbstbewertung', href: '/pruefung' };
    case 'weak':
      return { title: 'Schwächen trainieren', subtitle: 'Fehlerheft & gemischtes Quiz', href: '/ueben' };
  }
}
