import { Link } from 'react-router';
import { Check } from 'lucide-react';
import { cardKey, unitHref, type SubtopicEntry } from '@/content';
import type { Subtopic } from '@/content/types';
import { UNIT_LABEL, type UnitInfo } from '@/content/units';
import { ProgressRing } from '@/components/ui';
import { IllustrationTile } from '@/illustrations/Illustration';
import type { IllustrationName } from '@/illustrations/registry';
import type { ProgressData } from '@/stores/progress';
import { unitFraction } from '@/lib/progress';
import { isDue } from '@/lib/srs';
import { todayISO } from '@/lib/dates';
import { cn } from '@/lib/cn';
import { DEFAULT_PASS_PERCENT } from '@/config/exam';

const UNIT_ART: Record<UnitInfo['kind'], IllustrationName> = { lektion: 'lektion', karten: 'karten', quiz: 'quiz' };

/** Kachel für eine Einheit (Lektion, Karten, Quiz) – genutzt auf Themen- und Lernfeld-Seiten */
function unitStatus(p: ProgressData, s: Subtopic, u: UnitInfo): { text: string; done: boolean; fraction: number } {
  const f = unitFraction(p, s, u.kind);
  if (!u.available) return { text: 'Inhalt folgt', done: false, fraction: 0 };
  if (u.kind === 'lektion') {
    const l = p.lessons[s.id];
    if (f >= 1) return { text: 'Erledigt', done: true, fraction: 1 };
    if (l && l.seen > 0) return { text: `Folie ${l.seen} von ${u.count}`, done: false, fraction: f };
    return { text: `${u.count} Folien · ${u.minutes} Min.`, done: false, fraction: 0 };
  }
  if (u.kind === 'karten') {
    const today = todayISO();
    const due = (s.cards ?? []).filter((c) => isDue(p.cards[cardKey(s.id, c.id)], today)).length;
    if (f >= 1) return { text: due > 0 ? `Gelernt · ${due} fällig` : 'Gelernt', done: true, fraction: 1 };
    if (f > 0) return { text: `${Math.round((f / 0.9) * u.count)} von ${u.count} gelernt`, done: false, fraction: f };
    return { text: `${u.count} Karten · ${u.minutes} Min.`, done: false, fraction: 0 };
  }
  const q = p.quizzes[s.id];
  const pass = s.quiz?.passPercent ?? DEFAULT_PASS_PERCENT;
  if (q?.passedAt) return { text: `Bestanden · ${Math.round(q.best)} %`, done: true, fraction: 1 };
  if (q) return { text: `Bestes Ergebnis ${Math.round(q.best)} % · ab ${pass} %`, done: false, fraction: 0 };
  return { text: `${u.count} Fragen · ab ${pass} %`, done: false, fraction: 0 };
}

export function UnitTile({
  entry,
  unit,
  progress,
  highlight,
}: {
  entry: SubtopicEntry;
  unit: UnitInfo;
  progress: ProgressData;
  highlight: boolean;
}) {
  const st = unitStatus(progress, entry.subtopic, unit);
  const inner = (
    <>
      <span className="relative shrink-0">
        <IllustrationTile name={UNIT_ART[unit.kind]} size="sm" muted={!unit.available} />
        {st.done && (
          <span className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-success text-white ring-2 ring-surface">
            <Check className="size-3" strokeWidth={3.2} aria-hidden />
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{UNIT_LABEL[unit.kind]}</span>
        <span className={cn('block truncate text-xs', st.done ? 'text-success-ink' : 'text-fg-muted')}>{st.text}</span>
      </span>
      {unit.available && !st.done && st.fraction > 0 && (
        <ProgressRing value={st.fraction} size={26} stroke={3.5} label="Fortschritt" />
      )}
    </>
  );
  const cls = cn(
    'group flex items-center gap-3 rounded-xl border p-2.5 text-left transition-[border-color,background-color,box-shadow]',
    unit.available
      ? 'border-border bg-surface hover:border-border-strong hover:bg-surface-2/50'
      : 'cursor-not-allowed border-dashed border-border-strong bg-transparent opacity-70',
    highlight && 'border-part/60 ring-2 ring-part/25',
  );
  if (!unit.available)
    return (
      <div className={cls} aria-disabled>
        {inner}
      </div>
    );
  return (
    <Link to={unitHref(entry, unit.kind)} className={cls}>
      {inner}
    </Link>
  );
}
