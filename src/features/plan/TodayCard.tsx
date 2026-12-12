import { Link } from 'react-router';
import { CalendarClock, Flag, Sparkles } from 'lucide-react';
import { Badge, Card, ProgressBar } from '@/components/ui';
import { cn } from '@/lib/cn';
import { fmt, minutesLabel, type ISODate } from '@/lib/dates';
import { DAY_TYPE_LABEL, type Plan, type PlanDay } from '@/lib/planner';
import { DAY_TYPE_ICON, PlanItemRow, ROLE_INK, ROLE_LABEL, ROLE_SWATCH, ROLE_TEXT, dayMinutes, dayUnitState } from './planUi';

/* ---------- Heute ---------- */

/** Was heute laut Plan dran ist (Lernplan-Seite und Startseite) */
export function TodayCard({
  day,
  plan,
  today,
  firstDay,
  onSelect,
}: {
  day: PlanDay | undefined;
  plan: Plan;
  today: ISODate;
  firstDay: ISODate;
  onSelect?: (d: ISODate) => void;
}) {
  if (today === plan.examDate)
    return (
      <Card className="flex items-start gap-4 p-5">
        <Flag className="mt-0.5 size-6 shrink-0 text-primary-ink" aria-hidden />
        <div>
          <div className="font-semibold">Heute ist Prüfung – viel Erfolg!</div>
          <p className="mt-1 text-sm text-fg-muted">Ausweis, Einladung, Taschenrechner, Stifte. Lies jede Aufgabe zweimal. Du schaffst das.</p>
        </div>
      </Card>
    );
  if (today > plan.examDate)
    return (
      <Card className="p-5 text-sm text-fg-muted">
        Der Prüfungstermin liegt hinter dir. Stell in den{' '}
        <Link to="/einstellungen" className="font-medium text-primary-ink hover:underline">
          Einstellungen
        </Link>{' '}
        ein neues Datum ein, um weiter nach Plan zu lernen.
      </Card>
    );
  if (!day) {
    const first = plan.days.find((d) => d.date >= today && d.items.length > 0);
    return (
      <Card className="p-5">
        <div className="flex items-start gap-3">
          <CalendarClock className="mt-0.5 size-5 shrink-0 text-fg-subtle" aria-hidden />
          <div className="text-sm">
            <div className="font-medium">Dein Plan beginnt {fmt(firstDay, 'EEEE, d. MMMM')}.</div>
            <p className="mt-1 text-fg-muted">Wenn du magst, fang schon heute an – alles, was du vorher erledigst, ist Vorsprung.</p>
            {first && onSelect && (
              <button type="button" className="mt-2 font-medium text-primary-ink hover:underline" onClick={() => onSelect(first.date)}>
                Ersten Lerntag ansehen
              </button>
            )}
          </div>
        </div>
      </Card>
    );
  }
  const min = dayMinutes(day);
  const st = dayUnitState(day);
  const TypeIcon = DAY_TYPE_ICON[day.type];
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center gap-2">
        <RoleBadge role={day.role} />
        <Badge icon={TypeIcon}>{DAY_TYPE_LABEL[day.type]}</Badge>
        {min > 0 && <span className="ml-auto text-sm text-fg-muted tabular-nums">≈ {minutesLabel(min)}</span>}
      </div>
      {day.items.length === 0 ? (
        <p className="mt-4 text-sm text-fg-muted">{ROLE_TEXT[day.role] || 'Heute ist nichts geplant.'}</p>
      ) : (
        <>
          {day.role !== 'lernen' && <p className="mt-3 text-sm text-fg-muted">{ROLE_TEXT[day.role]}</p>}
          <div className="mt-3">
            {day.items.map((i, k) => (
              <PlanItemRow key={k} item={i} />
            ))}
          </div>
          {st.available > 0 && (
            <div className="mt-3 flex items-center gap-3">
              <ProgressBar value={st.done / st.available} tone="success" size="sm" label="Heute erledigt" />
              <span className="shrink-0 text-xs text-fg-muted tabular-nums">
                {st.done}/{st.available} erledigt
              </span>
            </div>
          )}
          {st.allDone && (
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-success-ink">
              <Sparkles className="size-4" aria-hidden />
              Alles für heute geschafft. Stark!
            </p>
          )}
        </>
      )}
    </Card>
  );
}

export function RoleBadge({ role }: { role: PlanDay['role'] }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 rounded-full border border-border bg-surface px-2 text-xs font-medium', ROLE_INK[role])}>
      <span className={cn('size-2 rounded-[3px]', ROLE_SWATCH[role], role === 'frei' && 'ring-1 ring-border-strong ring-inset')} aria-hidden />
      {ROLE_LABEL[role]}
    </span>
  );
}

