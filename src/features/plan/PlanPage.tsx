import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Download,
  Flag,
  GraduationCap,
  LifeBuoy,
  Repeat,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trash,
  Wand,
} from 'lucide-react';
import { Badge, Button, ButtonLink, Card, PageHeader, ProgressRing, SectionTitle } from '@/components/ui';
import { ConfirmDialog } from '@/components/Dialog';
import { usePlanStore, recommendedConfig } from '@/stores/plan';
import { useSettings } from '@/stores/settings';
import { useProgress } from '@/stores/progress';
import { toast } from '@/stores/toast';
import { cn } from '@/lib/cn';
import { addDaysISO, diffDaysISO, eachDayISO, fmt, isoWeekday, minutesLabel, todayISO, WEEKDAYS_SHORT, type ISODate } from '@/lib/dates';
import {
  buildPlan,
  dayTypeFor,
  DAY_TYPE_LABEL,
  itemMinutes,
  planSummary,
  type DayType,
  type Plan,
  type PlanConfig,
  type PlanDay,
} from '@/lib/planner';
import { describeItem, nextPlannedItem, plannerUnits, usePlan } from './usePlan';
import { Illustration } from '@/illustrations/Illustration';
import { RoleBadge, TodayCard } from './TodayCard';
import { planToIcs } from './ics';
import { SAVE_FAILED, saveFile } from '@/lib/download';
import {
  DAY_TYPE_ICON,
  PlanItemRow,
  PlanLegend,
  PlanMap,
  ROLE_CELL,
  ROLE_LABEL,
  ROLE_SWATCH,
  ROLE_TEXT,
  STATUS_TONE,
  dayMinutes,
  dayUnitState,
  statusInfo,
} from './planUi';

export function PlanPage() {
  const data = usePlan();
  return data ? <PlanView {...data} /> : <PlanIntro />;
}

/* ---------- Noch kein Plan ---------- */

function PlanIntro() {
  const setConfig = usePlanStore((s) => s.setConfig);
  const examDate = useSettings((s) => s.examDate);
  const progress = useProgress();
  const today = todayISO();
  const preview = useMemo(() => buildPlan(recommendedConfig(), examDate, plannerUnits(progress), today), [examDate, progress, today]);

  const features = [
    { icon: CalendarRange, title: 'Passt zu deinem Alltag', text: 'Betrieb, Berufsschule, Urlaub und Lernfreistellung – jeder Tag bekommt die passende Portion.' },
    { icon: LifeBuoy, title: 'Puffer eingebaut', text: 'Ein Puffertag pro Woche und ein Endspurt mit Probeklausuren vor der Prüfung.' },
    { icon: Shuffle, title: 'Clever gemischt', text: 'Themen aus allen drei Teilen wechseln sich ab, Quizze kommen mit Abstand zur Lektion.' },
    { icon: CalendarCheck, title: 'Zeigt, wo du stehst', text: 'Du siehst jederzeit, ob du im Plan, voraus oder hinterher bist.' },
  ];

  return (
    <div>
      <PageHeader
        kicker="Lernplan"
        title="Dein persönlicher Lernplan"
        subtitle="Einmal einrichten, dann weißt du jeden Tag, was dran ist – bis zur Prüfung am Stück durchdacht."
        illustration={<Illustration name="lernplan" backdrop className="size-24 sm:size-36" />}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Card className="p-6 sm:p-8">
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.title} className="flex gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-ink">
                  <f.icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-medium">{f.title}</span>
                  <span className="mt-0.5 block text-sm text-fg-muted">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/plan/einrichten" variant="primary" size="lg" icon={Wand}>
              Lernplan einrichten
            </ButtonLink>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                setConfig(recommendedConfig());
                toast({ title: 'Lernplan mit Empfehlung erstellt', text: 'Anpassen kannst du ihn jederzeit.', tone: 'celebrate' });
              }}
            >
              Mit Empfehlung starten
            </Button>
          </div>
          <p className="mt-3 text-sm text-fg-subtle">Dauert etwa 2 Minuten. Alles bleibt auf deinem Gerät.</p>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-semibold tracking-wide text-fg-subtle uppercase">Vorschau mit Empfehlung</div>
          <p className="mt-1 text-sm text-fg-muted">Mo–Fr Betrieb, Samstag Lerntag, Sonntag frei.</p>
          <PlanMap plan={preview} today={today} className="mt-4" />
          <PlanLegend className="mt-1" />
        </Card>
      </div>
    </div>
  );
}

/* ---------- Plan vorhanden ---------- */

function PlanView({ config, plan, status, today }: NonNullable<ReturnType<typeof usePlan>>) {
  const replanFromToday = usePlanStore((s) => s.replanFromToday);
  const clear = usePlanStore((s) => s.clear);
  const summary = useMemo(() => planSummary(plan), [plan]);
  const firstDay = plan.days[0]?.date ?? today;
  const inPlan = (d: ISODate) => d >= firstDay && d <= plan.examDate;
  const [selected, setSelected] = useState<ISODate>(() => (inPlan(today) ? today : firstDay));
  const [month, setMonth] = useState(() => selected.slice(0, 7));
  const [confirmDelete, setConfirmDelete] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const daysLeft = Math.max(0, diffDaysISO(today, plan.examDate));
  const info = statusInfo(status, plan, today);

  const select = (d: ISODate, scroll = false) => {
    setSelected(d);
    setMonth(d.slice(0, 7));
    if (scroll) calendarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const exportIcs = () => {
    const text = planToIcs(plan, (idx) => {
      const d = plan.days[idx];
      if (d.date < today || d.items.length === 0) return null;
      const min = dayMinutes(d);
      const mock = d.items.find((i) => i.kind === 'mock');
      const lines = d.items.map((i) => {
        const x = describeItem(i);
        return `• ${x.title} – ${x.subtitle} (${minutesLabel(itemMinutes(i))})`;
      });
      return {
        summary: mock ? 'AP1 · Probeklausur' : `AP1 · ${ROLE_LABEL[d.role]} · ${minutesLabel(min)}`,
        description: `${lines.join('\n')}\n\nDer Plan im Lernportal passt sich deinem Fortschritt an. Nach größeren Änderungen einfach neu exportieren.`,
      };
    });
    void saveFile(`ap1-lernplan-${today}.ics`, text, 'text/calendar').then((r) =>
      r === 'saved'
        ? toast({ title: 'Kalenderdatei erstellt', text: 'Importiere sie in Google Kalender, Outlook oder Apple Kalender.', tone: 'success' })
        : toast({ ...SAVE_FAILED[r], tone: 'warning' }),
    );
  };

  const todayDay = plan.days.find((d) => d.date === today);
  // Nächste offene Einheit in Planreihenfolge (Überfälliges zuerst)
  const nextUp = useMemo(() => {
    const next = nextPlannedItem(plan);
    return next ? describeItem(next.item) : null;
  }, [plan]);
  const upcoming = plan.days.filter((d) => d.date > today).slice(0, 6);
  const mocks = plan.days.filter((d) => d.items.some((i) => i.kind === 'mock'));

  return (
    <div>
      <PageHeader
        kicker="Lernplan"
        title="Dein Lernplan"
        subtitle={
          daysLeft > 0
            ? `Noch ${daysLeft} ${daysLeft === 1 ? 'Tag' : 'Tage'} bis zur Prüfung am ${fmt(plan.examDate, 'd. MMMM')} · ${summary.learnDays} Lerntage geplant`
            : 'Der Prüfungstag ist erreicht.'
        }
        actions={
          <>
            <ButtonLink to="/plan/einrichten" variant="secondary" icon={SlidersHorizontal}>
              Anpassen
            </ButtonLink>
            <Button variant="ghost" icon={Download} onClick={exportIcs} title="Lernplan als Kalenderdatei (.ics) herunterladen">
              In Kalender
            </Button>
          </>
        }
      />

      {/* Status */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Card className="p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-start gap-4">
            <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-2xl', STATUS_TONE[info.tone])}>
              <info.icon className="size-5.5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold tracking-tight">{info.title}</h2>
              <p className="mt-1 text-sm text-fg-muted">{info.text}</p>
              {nextUp?.href && (
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <ButtonLink to={nextUp.href} variant="primary" iconRight={ArrowRight}>
                    {status.kind === 'nicht-gestartet' ? 'Erste Einheit starten' : 'Weiter lernen'}
                  </ButtonLink>
                  <span className="min-w-0 truncate text-sm text-fg-muted">
                    {nextUp.title} · {nextUp.subtitle}
                  </span>
                </div>
              )}
            </div>
          </div>
          <WeekStrip plan={plan} today={today} onSelect={(d) => select(d, true)} />
          {status.kind !== 'nicht-gestartet' && (
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-surface-2 p-3">
                <dt className="text-xs text-fg-subtle">Soll bis gestern</dt>
                <dd className="mt-0.5 font-semibold tabular-nums">{minutesLabel(status.expectedMinutes)}</dd>
              </div>
              <div className="rounded-xl bg-surface-2 p-3">
                <dt className="text-xs text-fg-subtle">Geschafft</dt>
                <dd className="mt-0.5 font-semibold tabular-nums">{minutesLabel(status.doneMinutes)}</dd>
              </div>
            </dl>
          )}
          {status.overdue.length > 0 && (
            <div className="mt-5">
              <h3 className="mb-1 text-sm font-semibold">
                Offen aus den letzten Tagen <span className="font-normal text-fg-subtle">({status.overdue.length})</span>
              </h3>
              <div>
                {status.overdue.slice(0, 3).map((u) => (
                  <PlanItemRow key={u.id} item={{ kind: 'unit', unit: u }} />
                ))}
              </div>
              {status.overdue.length > 3 && (
                <p className="mt-1 text-xs text-fg-subtle">+ {status.overdue.length - 3} weitere – siehe Kalender</p>
              )}
            </div>
          )}
          {(status.kind === 'hinterher' || (status.overdue.length > 0 && config.start < today)) && (
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <Button
                variant="secondary"
                size="sm"
                icon={RotateCcw}
                onClick={() => {
                  replanFromToday();
                  toast({ title: 'Ab heute neu verteilt', text: 'Offene Einheiten sind jetzt auf die restlichen Tage verteilt.', tone: 'success' });
                }}
              >
                Ab heute neu verteilen
              </Button>
              <span className="text-xs text-fg-muted">Erledigtes bleibt erledigt, Offenes rückt nach vorne.</span>
            </div>
          )}
        </Card>

        <Card className="flex flex-col p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <ProgressRing value={status.fraction} size={72} stroke={7} tone="primary" label="Anteil erledigter Einheiten im Plan">
              <span className="text-sm font-semibold tabular-nums">{Math.round(status.fraction * 100)} %</span>
            </ProgressRing>
            <div className="min-w-0">
              <div className="font-semibold">Plan-Fortschritt</div>
              <div className="text-sm text-fg-muted">aller eingeplanten Einheiten</div>
            </div>
          </div>
          <dl className="mt-5 space-y-2.5 text-sm">
            <Fact label="Stoff durch" value={plan.contentEnd ? fmt(plan.contentEnd, 'EEEEEE, d. MMM') : '–'} />
            <Fact label="Endspurt ab" value={plan.endspurtStart ? fmt(plan.endspurtStart, 'EEEEEE, d. MMM') : '–'} />
            <Fact label="Probeklausuren" value={mocks.length ? mocks.map((d) => fmt(d.date, 'd. MMM')).join(' · ') : '–'} />
            <Fact label="Puffertage" value={String(summary.bufferDays)} />
          </dl>
          <div className="mt-5 border-t border-border pt-4">
            <h3 className="mb-2 text-sm font-semibold">Der ganze Plan</h3>
            <PlanMap plan={plan} today={today} selected={selected} onSelect={(d) => select(d, true)} />
            <PlanLegend className="mt-1" />
          </div>
          {!summary.fits && (
            <p className="mt-4 rounded-xl bg-warning-soft p-3 text-xs text-warning-ink">
              {summary.tight
                ? 'Knapp: Ein Teil des Stoffs liegt auf Puffer- oder Endspurttagen.'
                : `${minutesLabel(summary.missingMinutes)} Stoff passen nicht in den Plan.`}{' '}
              <Link to="/plan/einrichten" className="font-semibold underline underline-offset-2">
                Tempo erhöhen
              </Link>
            </p>
          )}
        </Card>
      </div>

      {/* Heute + nächste Tage */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section aria-labelledby="heute">
          <SectionTitle>
            <span id="heute">Heute · {fmt(today, 'EEEE, d. MMMM')}</span>
          </SectionTitle>
          <TodayCard day={todayDay} plan={plan} today={today} firstDay={firstDay} onSelect={(d) => select(d, true)} />
        </section>
        <section aria-labelledby="naechste">
          <SectionTitle>
            <span id="naechste">Die nächsten Tage</span>
          </SectionTitle>
          <Card className="divide-y divide-border">
            {upcoming.length === 0 ? (
              <p className="p-4 text-sm text-fg-muted">Keine weiteren Tage im Plan.</p>
            ) : (
              upcoming.map((d) => <UpcomingRow key={d.date} day={d} onClick={() => select(d.date, true)} />)
            )}
          </Card>
        </section>
      </div>

      {/* Kalender */}
      <section aria-labelledby="kalender" className="mt-10 scroll-mt-24" ref={calendarRef}>
        <SectionTitle action={<PlanLegend className="max-md:hidden" roles={['lernen', 'puffer', 'endspurt', 'frei']} />}>
          <span id="kalender">Kalender</span>
        </SectionTitle>
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Card className="p-3 sm:p-5">
            <MonthCalendar
              plan={plan}
              month={month}
              onMonth={setMonth}
              selected={selected}
              onSelect={(d) => setSelected(d)}
              today={today}
              firstDay={firstDay}
            />
            <PlanLegend className="mt-4 md:hidden" roles={['lernen', 'puffer', 'endspurt', 'frei']} />
          </Card>
          <DayDetail key={selected} date={selected} plan={plan} config={config} today={today} />
        </div>
      </section>

      {/* Verwalten */}
      <section aria-labelledby="verwalten" className="mt-10">
        <SectionTitle>
          <span id="verwalten">Plan verwalten</span>
        </SectionTitle>
        <Card className="divide-y divide-border">
          <ManageRow
            icon={SlidersHorizontal}
            title="Plan anpassen"
            text="Woche, Schulblöcke, Urlaub, Tempo oder Prüfungstermin ändern."
            action={
              <ButtonLink to="/plan/einrichten" variant="secondary" size="sm">
                Anpassen
              </ButtonLink>
            }
          />
          <ManageRow
            icon={Download}
            title="In deinen Kalender"
            text="Lädt alle kommenden Lerntage als .ics-Datei – für Google Kalender, Outlook oder Apple Kalender."
            action={
              <Button variant="secondary" size="sm" onClick={exportIcs}>
                Exportieren
              </Button>
            }
          />
          {config.start < today && (
            <ManageRow
              icon={RotateCcw}
              title="Ab heute neu verteilen"
              text="Setzt den Start auf heute. Erledigtes bleibt erledigt, Offenes wird auf die restlichen Tage verteilt."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    replanFromToday();
                    toast({ title: 'Ab heute neu verteilt', tone: 'success' });
                  }}
                >
                  Neu verteilen
                </Button>
              }
            />
          )}
          <ManageRow
            icon={Trash}
            title="Plan löschen"
            text="Dein Lernfortschritt bleibt erhalten – nur der Plan wird entfernt."
            action={
              <Button variant="ghost" size="sm" className="text-danger-ink hover:bg-danger-soft hover:text-danger-ink" onClick={() => setConfirmDelete(true)}>
                Löschen
              </Button>
            }
          />
        </Card>
      </section>

      <ConfirmDialog
        open={confirmDelete}
        title="Lernplan löschen?"
        confirmLabel="Plan löschen"
        tone="danger"
        onConfirm={() => {
          clear();
          setConfirmDelete(false);
          toast({ title: 'Lernplan gelöscht', text: 'Dein Lernfortschritt ist unverändert.' });
        }}
        onCancel={() => setConfirmDelete(false)}
      >
        Einstellungen wie Schulblöcke und Tempo gehen verloren. Lektionen, Karten und Quiz-Ergebnisse bleiben erhalten.
      </ConfirmDialog>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-fg-muted">{label}</dt>
      <dd className="text-right font-medium tabular-nums">{value}</dd>
    </div>
  );
}

function ManageRow({ icon: Icon, title, text, action }: { icon: typeof Trash; title: string; text: string; action: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 gap-3">
        <Icon className="mt-0.5 size-4.5 shrink-0 text-fg-subtle" aria-hidden />
        <div className="min-w-0">
          <div className="text-sm font-medium">{title}</div>
          <div className="text-sm text-fg-muted">{text}</div>
        </div>
      </div>
      <div className="shrink-0 max-sm:pl-7.5">{action}</div>
    </div>
  );
}

function UpcomingRow({ day, onClick }: { day: PlanDay; onClick: () => void }) {
  const min = dayMinutes(day);
  const units = day.items.filter((i) => i.kind === 'unit').length;
  const mock = day.items.some((i) => i.kind === 'mock');
  const text =
    day.items.length === 0
      ? 'Lernfrei'
      : mock
        ? 'Probeklausur'
        : units > 0
          ? `${units} ${units === 1 ? 'Einheit' : 'Einheiten'}`
          : day.role === 'puffer'
            ? 'Nachholen & wiederholen'
            : 'Wiederholen';
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-2">
      <span className="w-14 shrink-0">
        <span className="block text-xs text-fg-subtle">{fmt(day.date, 'EEEEEE')}</span>
        <span className="block text-sm font-semibold tabular-nums">{fmt(day.date, 'd. MMM')}</span>
      </span>
      <span className={cn('h-8 w-1 shrink-0 rounded-full', ROLE_SWATCH[day.role])} aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-pretty">{text}</span>
        <span className="block text-xs text-pretty text-fg-muted">
          {day.role === 'frei' ? 'Pause – Erholung gehört dazu' : `${ROLE_LABEL[day.role]} · ${DAY_TYPE_LABEL[day.type]}`}
        </span>
      </span>
      {mock ? (
        <GraduationCap className="size-4 shrink-0 text-plan-sprint-ink" aria-hidden />
      ) : day.role === 'puffer' ? (
        <LifeBuoy className="size-4 shrink-0 text-plan-buffer-ink" aria-hidden />
      ) : day.role === 'endspurt' ? (
        <Repeat className="size-4 shrink-0 text-plan-sprint-ink" aria-hidden />
      ) : null}
      <span className="min-w-12 shrink-0 text-right text-xs whitespace-nowrap text-fg-muted tabular-nums">{min > 0 ? minutesLabel(min) : '–'}</span>
    </button>
  );
}

/* ---------- Monatskalender ---------- */

function MonthCalendar({
  plan,
  month,
  onMonth,
  selected,
  onSelect,
  today,
  firstDay,
}: {
  plan: Plan;
  month: string;
  onMonth: (m: string) => void;
  selected: ISODate;
  onSelect: (d: ISODate) => void;
  today: ISODate;
  firstDay: ISODate;
}) {
  const byDate = useMemo(() => new Map(plan.days.map((d) => [d.date, d])), [plan]);
  const maxCap = useMemo(() => Math.max(30, ...plan.days.map((d) => d.capacity)), [plan]);
  const first = `${month}-01`;
  const nextMonth = addDaysISO(first, 32).slice(0, 7);
  const prevMonth = addDaysISO(first, -1).slice(0, 7);
  const days = eachDayISO(first, addDaysISO(`${nextMonth}-01`, -1));
  const offset = isoWeekday(first);
  const canPrev = prevMonth >= firstDay.slice(0, 7);
  const canNext = nextMonth <= plan.examDate.slice(0, 7);
  const todayMonth = today.slice(0, 7);

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <h3 className="flex-1 pl-1 text-base font-semibold capitalize" aria-live="polite">
          {fmt(first, 'MMMM yyyy')}
        </h3>
        {month !== todayMonth && todayMonth >= firstDay.slice(0, 7) && todayMonth <= plan.examDate.slice(0, 7) && (
          <Button variant="ghost" size="sm" onClick={() => onMonth(todayMonth)}>
            Heute
          </Button>
        )}
        <Button variant="secondary" size="sm" icon={ChevronLeft} onClick={() => onMonth(prevMonth)} disabled={!canPrev} aria-label="Vorheriger Monat" />
        <Button variant="secondary" size="sm" icon={ChevronRight} onClick={() => onMonth(nextMonth)} disabled={!canNext} aria-label="Nächster Monat" />
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {WEEKDAYS_SHORT.map((w) => (
          <div key={w} className="pb-1 text-center text-xs font-medium text-fg-subtle">
            {w}
          </div>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={`e${i}`} />
        ))}
        {days.map((date) => {
          const d = byDate.get(date);
          const exam = date === plan.examDate;
          const num = Number(date.slice(8));
          if (!d && !exam)
            return (
              <div key={date} className="flex h-14 items-start rounded-lg p-1.5 text-xs text-fg-subtle/60 sm:h-20 sm:text-sm">
                {num}
              </div>
            );
          const role = exam ? 'pruefung' : d!.role;
          const min = d ? dayMinutes(d) : 0;
          const st = d ? dayUnitState(d) : null;
          const past = date < today;
          const overdue = past && st && st.available > st.done;
          const mock = d?.items.some((i) => i.kind === 'mock');
          const TypeIcon = d ? DAY_TYPE_ICON[d.type] : Flag;
          const label = [
            fmt(date, 'EEEE, d. MMMM'),
            exam ? 'Prüfung' : ROLE_LABEL[role],
            d ? DAY_TYPE_LABEL[d.type] : '',
            min > 0 ? minutesLabel(min) : '',
            st?.allDone ? 'erledigt' : overdue ? 'offen' : '',
          ]
            .filter(Boolean)
            .join(', ');
          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelect(date)}
              aria-pressed={selected === date}
              aria-label={label}
              className={cn(
                'relative flex h-14 flex-col rounded-lg border p-1.5 text-left transition-[box-shadow,border-color] sm:h-20 sm:p-2',
                ROLE_CELL[role],
                role === 'lernen' ? 'border-border' : 'border-transparent',
                selected === date ? 'shadow-[0_0_0_2px_var(--primary)]' : 'hover:border-border-strong',
                past && !exam && 'opacity-70',
              )}
            >
              <span className="flex items-start justify-between gap-1">
                <span
                  className={cn(
                    'inline-flex size-5 items-center justify-center rounded-full text-xs font-semibold tabular-nums sm:size-6 sm:text-sm',
                    date === today && 'bg-primary text-primary-fg',
                  )}
                >
                  {num}
                </span>
                {exam ? (
                  <Flag className="size-3.5 sm:size-4" aria-hidden />
                ) : mock ? (
                  <GraduationCap className="size-3.5 text-plan-sprint-ink sm:size-4" aria-hidden />
                ) : (
                  <TypeIcon className="size-3.5 text-fg-subtle max-sm:hidden" aria-hidden />
                )}
              </span>
              <span className="mt-auto flex items-center gap-1">
                {exam ? (
                  <span className="truncate text-[11px] font-semibold max-sm:hidden">Prüfung</span>
                ) : min > 0 && d!.capacity > 0 ? (
                  <>
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-fg/10">
                      <span className={cn('block h-full rounded-full', ROLE_SWATCH[role])} style={{ width: `${Math.min(100, (min / maxCap) * 100)}%` }} />
                    </span>
                    <span className="text-[10px] text-fg-muted tabular-nums max-sm:hidden">{min}′</span>
                  </>
                ) : null}
              </span>
              {st?.allDone && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-success text-white ring-2 ring-surface" aria-hidden>
                  <CalendarCheck className="size-2.5" />
                </span>
              )}
              {overdue && !st?.allDone && <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-warning ring-2 ring-surface" aria-hidden />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Tagesdetail ---------- */

const OVERRIDE_TYPES: DayType[] = ['arbeit', 'schule', 'frei', 'lerntag', 'aus'];

function DayDetail({ date, plan, config, today }: { date: ISODate; plan: Plan; config: PlanConfig; today: ISODate }) {
  const setOverride = usePlanStore((s) => s.setOverride);
  const day = plan.days.find((d) => d.date === date);
  const exam = date === plan.examDate;
  const past = date < today;
  const override = config.overrides[date];
  const auto = dayTypeFor({ ...config, overrides: {} }, date);

  if (exam)
    return (
      <Card className="p-5">
        <div className="text-sm text-fg-muted">{fmt(date, 'EEEE, d. MMMM yyyy')}</div>
        <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold">
          <Flag className="size-5 text-primary-ink" aria-hidden />
          Prüfungstag
        </h3>
        <p className="mt-2 text-sm text-fg-muted">{ROLE_TEXT.pruefung}</p>
        <ButtonLink to="/pruefung" variant="secondary" size="sm" className="mt-4">
          Ablauf &amp; Tipps
        </ButtonLink>
      </Card>
    );
  if (!day) return null;
  const min = dayMinutes(day);

  return (
    <Card className="p-5">
      <div className="text-sm text-fg-muted">{fmt(date, 'EEEE')}</div>
      <h3 className="text-lg font-semibold">{fmt(date, 'd. MMMM yyyy')}</h3>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <RoleBadge role={day.role} />
        <Badge icon={DAY_TYPE_ICON[day.type]}>
          {DAY_TYPE_LABEL[day.type]}
          {override ? ' · angepasst' : ''}
        </Badge>
      </div>
      {ROLE_TEXT[day.role] && <p className="mt-3 text-sm text-fg-muted">{ROLE_TEXT[day.role]}</p>}

      {day.items.length > 0 && (
        <div className="mt-4">
          <div className="mb-1 flex items-baseline justify-between text-xs text-fg-subtle">
            <span>Geplant</span>
            <span className="tabular-nums">≈ {minutesLabel(min)}</span>
          </div>
          {day.items.map((i, k) => (
            <PlanItemRow key={k} item={i} past={past} />
          ))}
        </div>
      )}

      <div className="mt-5 border-t border-border pt-4">
        <div className="text-sm font-medium">Tagestyp ändern</div>
        {past ? (
          <p className="mt-1 text-sm text-fg-muted">Vergangene Tage bleiben, wie sie waren.</p>
        ) : (
          <>
            <p className="mt-0.5 text-xs text-fg-muted">
              Krank, Überstunden, spontan frei? Der restliche Plan verschiebt sich automatisch. Normal ist dieser Tag:{' '}
              <span className="font-medium text-fg">{DAY_TYPE_LABEL[auto]}</span>.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Tagestyp">
              {OVERRIDE_TYPES.map((t) => {
                const Icon = DAY_TYPE_ICON[t];
                const active = (override ?? auto) === t;
                return (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setOverride(date, t === auto ? null : t)}
                    className={cn(
                      'flex h-9 items-center gap-2 rounded-lg border px-2.5 text-sm transition-colors',
                      active ? 'border-primary bg-primary-soft font-medium text-primary-ink' : 'border-border text-fg-muted hover:bg-surface-2 hover:text-fg',
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden />
                    <span className="truncate">{DAY_TYPE_LABEL[t]}</span>
                  </button>
                );
              })}
            </div>
            {override && (
              <button type="button" className="mt-2 text-sm font-medium text-primary-ink hover:underline" onClick={() => setOverride(date, null)}>
                Zurück auf {DAY_TYPE_LABEL[auto]}
              </button>
            )}
          </>
        )}
      </div>
    </Card>
  );
}

/* ---------- Diese Woche ---------- */

function WeekStrip({ plan, today, onSelect }: { plan: Plan; today: ISODate; onSelect: (d: ISODate) => void }) {
  const byDate = useMemo(() => new Map(plan.days.map((d) => [d.date, d])), [plan]);
  const monday = addDaysISO(today, -isoWeekday(today));
  const week = Array.from({ length: 7 }, (_, i) => addDaysISO(monday, i));
  const mins = week.map((date) => {
    const d = byDate.get(date);
    return d ? dayMinutes(d) : 0;
  });
  const max = Math.max(30, ...mins);
  let units = 0;
  let done = 0;
  for (const date of week) {
    const d = byDate.get(date);
    if (!d) continue;
    const st = dayUnitState(d);
    units += st.available;
    done += st.done;
  }
  const total = mins.reduce((a, b) => a + b, 0);
  return (
    <div className="mt-6 border-t border-border pt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
        <h3 className="font-semibold">Diese Woche</h3>
        <span className="text-xs text-fg-muted tabular-nums">
          {units > 0 ? `${done}/${units} Einheiten erledigt · ` : ''}
          {total > 0 ? `≈ ${minutesLabel(total)} geplant` : 'nichts geplant'}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {week.map((date, i) => {
          const d = byDate.get(date);
          const exam = date === plan.examDate;
          const role = exam ? 'pruefung' : d?.role;
          const st = d ? dayUnitState(d) : null;
          const label = `${fmt(date, 'EEEE, d. MMMM')}: ${exam ? 'Prüfung' : d ? `${ROLE_LABEL[d.role]}${mins[i] ? `, ${minutesLabel(mins[i])}` : ''}${st?.allDone ? ', erledigt' : ''}` : 'nicht im Plan'}`;
          return (
            <button
              key={date}
              type="button"
              disabled={!d && !exam}
              onClick={() => onSelect(date)}
              aria-label={label}
              title={label}
              className="group flex flex-col items-center gap-1 rounded-lg py-1.5 transition-colors enabled:hover:bg-surface-2 disabled:cursor-default"
            >
              <span className="flex h-14 w-full items-end justify-center">
                {role && (mins[i] > 0 || exam) ? (
                  <span
                    className={cn('w-3.5 rounded-[4px]', ROLE_SWATCH[role], date < today && !exam && 'opacity-45')}
                    style={{ height: exam ? '100%' : `${Math.max(10, (mins[i] / max) * 100)}%` }}
                  />
                ) : (
                  <span className="h-1 w-3.5 rounded-full bg-surface-3" />
                )}
              </span>
              <span
                className={cn(
                  'inline-flex size-6 items-center justify-center rounded-full text-[11px] tabular-nums',
                  date === today ? 'bg-primary font-semibold text-primary-fg' : 'text-fg-subtle',
                )}
              >
                {WEEKDAYS_SHORT[i]}
              </span>
              <span className="flex h-3.5 items-center" aria-hidden>
                {st?.allDone ? (
                  <Check className="size-3.5 text-success-ink" strokeWidth={3} />
                ) : date < today && st && st.available > st.done ? (
                  <span className="size-1.5 rounded-full bg-warning" />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
