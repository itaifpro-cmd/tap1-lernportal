import { useMemo, useState } from 'react';
import { addDaysISO, diffDaysISO, fmt, isoWeekday, minutesLabel, type ISODate } from '@/lib/dates';
import type { ActivityDay } from '@/stores/progress';
import { cn } from '@/lib/cn';

/** Sequenziell, ein Farbton: je mehr Lernzeit, desto kräftiger */
const LEVEL_CLS = ['bg-surface-3', 'bg-primary/25', 'bg-primary/45', 'bg-primary/70', 'bg-primary'] as const;
const LEVEL_LABEL = ['nicht gelernt', 'unter 15 Min.', '15–30 Min.', '30–60 Min.', 'über 1 Std.'] as const;

const MAX_PAST_WEEKS = 26;
const MAX_FUTURE_WEEKS = 26;

const isActive = (a?: ActivityDay) => !!a && (a.minutes > 0 || a.units > 0 || a.cards > 0 || a.questions > 0);

function level(a?: ActivityDay): number {
  if (!isActive(a)) return 0;
  const m = a!.minutes;
  if (m < 15) return 1;
  if (m < 30) return 2;
  if (m < 60) return 3;
  return 4;
}

function describe(a: ActivityDay | undefined) {
  if (!isActive(a)) return 'nicht gelernt';
  const parts: string[] = [];
  if (a!.minutes > 0) parts.push(minutesLabel(a!.minutes));
  if (a!.units > 0) parts.push(`${a!.units} ${a!.units === 1 ? 'Einheit' : 'Einheiten'}`);
  if (a!.cards > 0) parts.push(`${a!.cards} ${a!.cards === 1 ? 'Karte' : 'Karten'}`);
  if (a!.questions > 0) parts.push(`${a!.questions} ${a!.questions === 1 ? 'Frage' : 'Fragen'}`);
  return parts.join(' · ');
}

/**
 * Lernaktivität als Wochenraster – vom ersten Lerntag bis zur Prüfung.
 * Gefüllte Felder = gelernt, umrandete Felder = Tage, die noch kommen.
 */
export function ActivityHeatmap({
  activity,
  today,
  examDate,
}: {
  activity: Record<ISODate, ActivityDay>;
  today: ISODate;
  examDate: ISODate;
}) {
  const [hover, setHover] = useState<ISODate | null>(null);

  const weeks = useMemo(() => {
    const thisMonday = addDaysISO(today, -isoWeekday(today));
    const firstActive = Object.keys(activity)
      .filter((d) => isActive(activity[d]))
      .sort()[0];
    const earliest = addDaysISO(thisMonday, -MAX_PAST_WEEKS * 7);
    const from = firstActive && firstActive < today ? (firstActive < earliest ? earliest : firstActive) : today;
    const start = addDaysISO(from, -isoWeekday(from));
    const lastDay = examDate > today ? examDate : today;
    const latest = addDaysISO(thisMonday, MAX_FUTURE_WEEKS * 7 + 6);
    const end = lastDay > latest ? latest : lastDay;
    const n = Math.floor(diffDaysISO(start, end) / 7) + 1;
    return Array.from({ length: n }, (_, w) => Array.from({ length: 7 }, (_, d) => addDaysISO(start, w * 7 + d)));
  }, [activity, today, examDate]);

  const summary = useMemo(() => {
    const thisMonday = addDaysISO(today, -isoWeekday(today));
    let weekMin = 0;
    let days28 = 0;
    for (let i = 0; i < 28; i++) {
      const d = addDaysISO(today, -i);
      const a = activity[d];
      if (isActive(a)) days28++;
      if (d >= thisMonday && a) weekMin += a.minutes;
    }
    return { weekMin, days28 };
  }, [activity, today]);

  const info = (date: ISODate) => {
    const label = fmt(date, 'EEEE, d. MMMM');
    if (date === examDate) return `${label} · Prüfung`;
    if (date > today) return `${label} · noch offen`;
    return `${label} · ${describe(activity[date])}`;
  };

  return (
    <div>
      <div className="overflow-x-auto scrollbar-none" onMouseLeave={() => setHover(null)}>
        <div
          className="grid w-max gap-1"
          style={{
            gridTemplateColumns: `auto repeat(${weeks.length}, minmax(9px, 15px))`,
            gridTemplateRows: 'auto repeat(7, auto)',
            gridAutoFlow: 'column',
          }}
          aria-hidden
        >
          <span />
          {['Mo', '', 'Mi', '', 'Fr', '', 'So'].map((l, i) => (
            <span key={i} className="flex items-center pr-1 text-[10px] leading-none text-fg-subtle">
              {l}
            </span>
          ))}
          {weeks.flatMap((week, w) => {
            const monthStart = week.find((d) => d.endsWith('-01')) ?? (w === 0 ? week[0] : undefined);
            return [
              <span key={`m${w}`} className="h-3 text-[10px] leading-none whitespace-nowrap text-fg-subtle">
                {monthStart ? fmt(monthStart, 'MMM') : ''}
              </span>,
              ...week.map((date) => {
                const future = date > today;
                const exam = date === examDate;
                return (
                  <span
                    key={date}
                    onMouseEnter={() => setHover(date)}
                    className={cn(
                      'aspect-square w-full rounded-[3px]',
                      exam
                        ? 'bg-primary-soft ring-2 ring-primary ring-inset'
                        : future
                          ? 'ring-1 ring-border-strong/70 ring-inset'
                          : LEVEL_CLS[level(activity[date])],
                      date === today && 'ring-2 ring-fg ring-offset-1 ring-offset-surface',
                    )}
                  />
                );
              }),
            ];
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-fg-muted">
        <span className="min-h-4 tabular-nums" aria-live="polite">
          {hover ? info(hover) : `In den letzten 4 Wochen an ${summary.days28} von 28 Tagen gelernt`}
        </span>
        <span className="inline-flex items-center gap-1" aria-hidden>
          weniger
          {LEVEL_CLS.map((c, i) => (
            <span key={i} className={cn('size-2.5 rounded-[2px]', c)} title={LEVEL_LABEL[i]} />
          ))}
          mehr
        </span>
      </div>
      <p className="sr-only">
        In den letzten 28 Tagen hast du an {summary.days28} Tagen gelernt, diese Woche{' '}
        {summary.weekMin > 0 ? minutesLabel(summary.weekMin) : 'noch nicht'}.
      </p>
    </div>
  );
}
