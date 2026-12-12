import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  BookOpen,
  Briefcase,
  Check,
  CircleCheck,
  Coffee,
  Dumbbell,
  Flag,
  GraduationCap,
  LifeBuoy,
  Repeat,
  School,
  TreePalm,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { UNIT_ICON } from '@/components/icons';
import { addDaysISO, diffDaysISO, fmt, isoWeekday, minutesLabel, type ISODate } from '@/lib/dates';
import {
  itemMinutes,
  type DayRole,
  type DayType,
  type PeriodType,
  type Plan,
  type PlanDay,
  type PlanItem,
  type PlanStatus,
} from '@/lib/planner';
import { cn } from '@/lib/cn';
import { describeItem } from './usePlan';

export const DAY_TYPE_ICON: Record<DayType, LucideIcon> = {
  arbeit: Briefcase,
  schule: School,
  frei: Coffee,
  lerntag: BookOpen,
  aus: TreePalm,
};

export const PERIOD_LABEL: Record<PeriodType, string> = {
  schule: 'Schule / Blockunterricht',
  lerntag: 'Lernfreistellung',
  aus: 'Urlaub / kein Lernen',
};

export function formatRange(from: ISODate, to: ISODate) {
  if (from === to) return fmt(from, 'EEEEEE, d. MMM yyyy');
  if (from.slice(0, 7) === to.slice(0, 7)) return `${fmt(from, 'd.')}–${fmt(to, 'd. MMM yyyy')}`;
  if (from.slice(0, 4) === to.slice(0, 4)) return `${fmt(from, 'd. MMM')} – ${fmt(to, 'd. MMM yyyy')}`;
  return `${fmt(from, 'd. MMM yyyy')} – ${fmt(to, 'd. MMM yyyy')}`;
}

export const ROLE_LABEL: Record<DayRole, string> = {
  lernen: 'Neuer Stoff',
  puffer: 'Puffertag',
  endspurt: 'Endspurt',
  vortag: 'Vortag',
  pruefung: 'Prüfung',
  frei: 'Lernfrei',
  vorbei: 'Vorbei',
};

export const ROLE_TEXT: Record<DayRole, string> = {
  lernen: 'Neuer Stoff in kleinen Portionen, danach kurz wiederholen.',
  puffer:
    'Kein neuer Stoff. Hol nach, was liegen geblieben ist – oder arbeite vor. Danach wiederholen. Puffer machen den Plan robust gegen Krankheit und stressige Wochen.',
  endspurt: 'Probeklausuren, Schwächen trainieren, wiederholen. Neuer Stoff landet hier nur, wenn die Zeit vorher nicht gereicht hat.',
  vortag: 'Nur leichte Wiederholung, Unterlagen bereitlegen, früh schlafen. Kein neuer Stoff.',
  pruefung: 'Prüfungstag. Du hast dich vorbereitet – viel Erfolg!',
  frei: 'Kein Lernen geplant. Pausen gehören dazu: Im Schlaf und in Pausen festigt sich das Gelernte.',
  vorbei: '',
};

/** Hintergrund der Kalenderzellen je Rolle (Farben siehe index.css, „Lernplan-Rollen“) */
export const ROLE_CELL: Record<DayRole, string> = {
  lernen: 'bg-surface',
  puffer: 'bg-plan-buffer-soft',
  endspurt: 'bg-plan-sprint-soft',
  vortag: 'bg-plan-sprint-soft',
  pruefung: 'bg-fg text-bg',
  frei: 'bg-surface-2 text-fg-subtle',
  vorbei: 'bg-surface-2 text-fg-subtle',
};

/** Farbe kleiner Markierungen (Legende, Übersichtskarte) */
export const ROLE_SWATCH: Record<DayRole, string> = {
  lernen: 'bg-plan-learn',
  puffer: 'bg-plan-buffer',
  endspurt: 'bg-plan-sprint',
  vortag: 'bg-plan-sprint/55',
  pruefung: 'bg-fg',
  frei: 'bg-surface-3',
  vorbei: 'bg-surface-3',
};

export const ROLE_INK: Record<DayRole, string> = {
  lernen: 'text-primary-ink',
  puffer: 'text-plan-buffer-ink',
  endspurt: 'text-plan-sprint-ink',
  vortag: 'text-plan-sprint-ink',
  pruefung: 'text-fg',
  frei: 'text-fg-subtle',
  vorbei: 'text-fg-subtle',
};

export function dayMinutes(d: PlanDay) {
  return d.items.reduce((s, i) => s + itemMinutes(i), 0);
}

/** Lerneinheiten eines Tages: erledigt / offen */
export function dayUnitState(d: PlanDay) {
  const units = d.items.filter((i): i is Extract<PlanItem, { kind: 'unit' }> => i.kind === 'unit');
  const available = units.filter((u) => u.unit.available);
  const done = available.filter((u) => u.unit.doneOn).length;
  return { units: units.length, available: available.length, done, allDone: available.length > 0 && done === available.length };
}

function itemIcon(i: PlanItem): LucideIcon {
  switch (i.kind) {
    case 'unit':
      return UNIT_ICON[i.unit.kind];
    case 'review':
      return Repeat;
    case 'catchup':
      return LifeBuoy;
    case 'mock':
      return GraduationCap;
    case 'weak':
      return Dumbbell;
  }
}

/** Ein Eintrag im Tagesplan */
export function PlanItemRow({ item, past }: { item: PlanItem; past?: boolean }) {
  const d = describeItem(item);
  const Icon = itemIcon(item);
  const overdue = past && item.kind === 'unit' && item.unit.available && !d.done;
  const body = (
    <>
      <span
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-xl',
          d.done
            ? 'bg-success-soft text-success-ink'
            : d.partNumber
              ? 'bg-part-soft text-part-ink'
              : item.kind === 'mock'
                ? 'bg-plan-sprint-soft text-plan-sprint-ink'
                : 'bg-surface-2 text-fg-muted',
        )}
      >
        {d.done ? <Check className="size-4.5" aria-hidden /> : <Icon className="size-4.5" aria-hidden />}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn('line-clamp-2 text-sm font-medium', d.done && 'text-fg-muted line-through decoration-fg-subtle/60')}>
          {d.title}
        </span>
        <span className="block truncate text-xs text-fg-muted">
          {d.partNumber ? `Teil ${d.partNumber} · ` : ''}
          {d.subtitle}
          {overdue && <span className="font-medium text-warning-ink"> · überfällig</span>}
        </span>
      </span>
      <span className="shrink-0 text-xs text-fg-subtle tabular-nums">{minutesLabel(itemMinutes(item))}</span>
    </>
  );
  const cls = cn(
    'flex items-center gap-3 rounded-xl px-2 py-2 -mx-2',
    d.partNumber && `part-${d.partNumber}`,
    d.placeholder && 'opacity-75',
  );
  return d.href && !d.done ? (
    <Link to={d.href} className={cn(cls, 'transition-colors hover:bg-surface-2')}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/* ---------- Status ---------- */

export function statusInfo(s: PlanStatus, plan: Plan, today: ISODate) {
  const abs = Math.abs(s.daysDelta).toLocaleString('de-DE', { maximumFractionDigits: 1 });
  const nextBuffer = plan.days.find((d) => d.date >= today && d.role === 'puffer');
  switch (s.kind) {
    case 'voraus':
      return {
        icon: TrendingUp,
        tone: 'success' as const,
        title: `Du bist ${abs} Lerntag${abs === '1' ? '' : 'e'} voraus`,
        text: 'Stark! Dein Vorsprung ist dein Puffer für stressige Wochen. Wiederholen nicht vergessen.',
      };
    case 'hinterher':
      return {
        icon: TrendingDown,
        tone: 'warning' as const,
        title: `Du hängst ${abs} Lerntag${abs === '1' ? '' : 'e'} hinterher`,
        text: nextBuffer
          ? `Kein Drama – genau dafür gibt es Puffertage. Der nächste ist ${fmt(nextBuffer.date, 'EEEE, d. MMMM')}. Oder verteile den Rest ab heute neu.`
          : 'Verteile den restlichen Stoff ab heute neu – dann passt der Plan wieder zu dir.',
      };
    case 'nicht-gestartet': {
      const first = plan.days.find((d) => d.items.some((i) => i.kind === 'unit'));
      return {
        icon: Flag,
        tone: 'neutral' as const,
        title: first && first.date > today ? `Dein Plan startet ${fmt(first.date, 'EEEE, d. MMMM')}` : 'Heute geht’s los',
        text: 'Kleine Schritte, jeden Lerntag. Ein Häkchen im Plan erscheint, sobald du eine Einheit abschließt.',
      };
    }
    default:
      return {
        icon: CircleCheck,
        tone: 'primary' as const,
        title: 'Du liegst im Plan',
        text: 'Weiter so – erledige einfach, was heute dran ist.',
      };
  }
}

export const STATUS_TONE = {
  success: 'bg-success-soft text-success-ink',
  warning: 'bg-warning-soft text-warning-ink',
  neutral: 'bg-surface-2 text-fg-muted',
  primary: 'bg-primary-soft text-primary-ink',
};

/* ---------- Übersichtskarte (Wochen × Wochentage) ---------- */

const MAP_ROLES: DayRole[] = ['lernen', 'puffer', 'endspurt', 'frei', 'pruefung'];

export function PlanLegend({ className, roles = MAP_ROLES }: { className?: string; roles?: DayRole[] }) {
  return (
    <ul className={cn('flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-fg-muted', className)}>
      {roles.map((r) => (
        <li key={r} className="inline-flex items-center gap-1.5">
          <span className={cn('size-2.5 rounded-[3px]', ROLE_SWATCH[r], r === 'frei' && 'ring-1 ring-border-strong ring-inset')} aria-hidden />
          {ROLE_LABEL[r]}
        </li>
      ))}
    </ul>
  );
}

/**
 * Kompakte Landkarte des ganzen Plans – Spalten = Wochen, Zeilen = Wochentage.
 * Hover/Fokus zeigt den Tag in der Infozeile darunter.
 */
export function PlanMap({
  plan,
  today,
  selected,
  onSelect,
  className,
}: {
  plan: Plan;
  today: ISODate;
  selected?: ISODate;
  onSelect?: (d: ISODate) => void;
  className?: string;
}) {
  const [hover, setHover] = useState<ISODate | null>(null);
  const byDate = useMemo(() => new Map(plan.days.map((d) => [d.date, d])), [plan]);
  const weeks = useMemo(() => {
    if (plan.days.length === 0) return [];
    const first = plan.days[0].date;
    const start = addDaysISO(first, -isoWeekday(first));
    const n = Math.floor(diffDaysISO(start, plan.examDate) / 7) + 1;
    return Array.from({ length: n }, (_, w) => Array.from({ length: 7 }, (_, d) => addDaysISO(start, w * 7 + d)));
  }, [plan]);
  if (weeks.length === 0) return null;

  const info = (date: ISODate) => {
    if (date === plan.examDate) return `${fmt(date, 'EEEE, d. MMMM')} · Prüfung`;
    const d = byDate.get(date);
    if (!d) return fmt(date, 'EEEE, d. MMMM');
    const min = dayMinutes(d);
    return `${fmt(date, 'EEEE, d. MMMM')} · ${ROLE_LABEL[d.role]}${min > 0 ? ` · ${minutesLabel(min)}` : ''}`;
  };
  const shown = hover ?? selected ?? today;

  return (
    <div className={className}>
      <div className="overflow-x-auto scrollbar-none" onMouseLeave={() => setHover(null)}>
        {/* Eine gemeinsame Rasterfläche: erste Spalte Wochentage, dann eine Spalte pro Woche; Zellen sind quadratisch.
            w-fit: Zellen schrumpfen bis 9px, damit der ganze Plan samt Prüfungstag sichtbar bleibt; erst danach wird gescrollt. */}
        <div
          className="grid w-fit gap-1"
          style={{
            gridTemplateColumns: `auto repeat(${weeks.length}, minmax(9px, 16px))`,
            gridTemplateRows: 'auto repeat(7, auto)',
            gridAutoFlow: 'column',
          }}
          role="group"
          aria-label="Übersicht aller Plantage"
        >
          <span aria-hidden />
          {['Mo', '', 'Mi', '', 'Fr', '', 'So'].map((l, i) => (
            <span key={i} className="flex items-center pr-1 text-[10px] leading-none text-fg-subtle" aria-hidden>
              {l}
            </span>
          ))}
          {weeks.flatMap((week, w) => {
            const monthStart = week.find((d) => d.endsWith('-01')) ?? (w === 0 ? week[0] : undefined);
            return [
              <span key={`m${w}`} className="h-3 text-[10px] leading-none whitespace-nowrap text-fg-subtle" aria-hidden>
                {monthStart ? fmt(monthStart, 'MMM') : ''}
              </span>,
              ...week.map((date) => {
                const d = byDate.get(date);
                const exam = date === plan.examDate;
                const role: DayRole | null = exam ? 'pruefung' : d ? d.role : null;
                if (!role) return <span key={date} className="aspect-square w-full" />;
                const state = d ? dayUnitState(d) : null;
                const cls = cn(
                  'relative aspect-square w-full rounded-[3px] outline-none',
                  ROLE_SWATCH[role],
                  role === 'frei' && 'ring-1 ring-border-strong/60 ring-inset',
                  date < today && role !== 'frei' && 'opacity-45',
                  date === today && 'ring-2 ring-fg ring-offset-1 ring-offset-surface',
                  selected === date && 'ring-2 ring-primary ring-offset-1 ring-offset-surface',
                  onSelect && 'cursor-pointer hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring',
                );
                const dot = state?.allDone && (
                  <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
                    <Check className="size-2.5 text-white" strokeWidth={4} />
                  </span>
                );
                return onSelect ? (
                  <button
                    key={date}
                    type="button"
                    className={cls}
                    onClick={() => onSelect(date)}
                    onMouseEnter={() => setHover(date)}
                    onFocus={() => setHover(date)}
                    onBlur={() => setHover(null)}
                    aria-label={info(date)}
                    aria-pressed={selected === date}
                  >
                    {dot}
                  </button>
                ) : (
                  <span key={date} className={cls} onMouseEnter={() => setHover(date)} title={info(date)}>
                    {dot}
                  </span>
                );
              }),
            ];
          })}
        </div>
      </div>
      <p className="mt-2 min-h-4 text-xs text-fg-muted" aria-live="polite">
        {info(shown)}
      </p>
    </div>
  );
}
