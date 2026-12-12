import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useBlocker, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CircleCheck,
  FileUp,
  Lightbulb,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash,
  TriangleExclamationPoint,
  Wand,
} from 'lucide-react';
import { Badge, Button, Card, Field, Segmented, Switch, inputCls } from '@/components/ui';
import { FocusTopBar, Segments } from '@/components/FocusTopBar';
import { ConfirmDialog } from '@/components/Dialog';
import { usePlanStore } from '@/stores/plan';
import { useSettings } from '@/stores/settings';
import { useProgress } from '@/stores/progress';
import { toast } from '@/stores/toast';
import { EXAM } from '@/config/exam';
import { cn } from '@/lib/cn';
import { addDaysISO, diffDaysISO, eachDayISO, fmt, isoWeekday, minutesLabel, todayISO, WEEKDAYS_LONG, type ISODate } from '@/lib/dates';
import {
  buildPlan,
  DAY_TYPE_HINT,
  DAY_TYPE_LABEL,
  defaultConfig,
  minutesFor,
  planSummary,
  TEMPO_LABEL,
  TEMPO_MINUTES,
  type DayType,
  type LearnDayType,
  type Period,
  type PeriodType,
  type Plan,
  type PlanConfig,
  type Tempo,
} from '@/lib/planner';
import { plannerUnits } from './usePlan';
import { classifyEvent, detectPeriods, parseIcs, type DetectedPeriod } from './ics';
import { DAY_TYPE_ICON, PERIOD_LABEL, PlanLegend, PlanMap, formatRange } from './planUi';

const STEPS = ['Prüfung & Start', 'Deine Woche', 'Besondere Zeiträume', 'Lerntempo', 'Überblick'] as const;

const PERIOD_HINT: Record<PeriodType, string> = {
  schule: 'Mo–Fr zählen als Schultage (ca. 5 Std. Unterricht).',
  lerntag: 'Mo–Fr zählen als Lerntage – viel Zeit für neuen Stoff.',
  aus: 'An allen Tagen ist nichts geplant.',
};
const PERIOD_ICON: Record<PeriodType, DayType> = { schule: 'schule', lerntag: 'lerntag', aus: 'aus' };


/** Kurz für Chips: „75 Min.“ statt „1 Std. 15 Min.“ */
function shortMinutes(min: number) {
  return min < 120 ? `${min} Min.` : minutesLabel(min);
}

function weekMinutes(cfg: PlanConfig) {
  return cfg.weekPattern.reduce((s, t, i) => s + (cfg.learnDays[i] ? minutesFor(cfg, t) : 0), 0);
}

function verdict(plan: Plan) {
  const s = planSummary(plan);
  if (plan.days.length === 0)
    return { tone: 'danger' as const, label: 'Kein Zeitraum', text: 'Start und Prüfung prüfen.', short: 'Daten prüfen' };
  if (s.fits)
    return {
      tone: 'success' as const,
      label: 'Passt',
      text: plan.contentEnd ? `Stoff durch am ${fmt(plan.contentEnd, 'EEEEEE, d. MMM')}` : 'Alles eingeplant',
      short: plan.contentEnd ? `durch am ${fmt(plan.contentEnd, 'd. MMM')}` : 'alles drin',
    };
  if (s.tight) return { tone: 'warning' as const, label: 'Knapp', text: 'Stoff rutscht in Puffer/Endspurt', short: 'Stoff im Puffer' };
  return {
    tone: 'danger' as const,
    label: 'Zu knapp',
    text: `${minutesLabel(s.missingMinutes)} passen nicht`,
    short: `${minutesLabel(s.missingMinutes)} fehlen`,
  };
}

const VERDICT_TONE = {
  success: 'bg-success-soft text-success-ink',
  warning: 'bg-warning-soft text-warning-ink',
  danger: 'bg-danger-soft text-danger-ink',
};

export function PlanWizard() {
  const navigate = useNavigate();
  const stored = usePlanStore((s) => s.config);
  const setConfig = usePlanStore((s) => s.setConfig);
  const settingsExam = useSettings((s) => s.examDate);
  const setExamDate = useSettings((s) => s.setExamDate);
  const progress = useProgress();
  const today = todayISO();

  const [draft, setDraft] = useState<PlanConfig>(() => (stored ? structuredClone(stored) : defaultConfig(today)));
  const [examDate, setExam] = useState(settingsExam);
  const [step, setStep] = useState(0);
  const [maxSeen, setMaxSeen] = useState(stored ? STEPS.length - 1 : 0);
  const [dir, setDir] = useState(1);
  const saving = useRef(false);

  const units = useMemo(() => plannerUnits(progress), [progress]);
  const plan = useMemo(() => buildPlan(draft, examDate, units, today), [draft, examDate, units, today]);
  const update = (patch: Partial<PlanConfig>) => setDraft((d) => ({ ...d, ...patch }));

  const examError = examDate <= today ? 'Das Datum liegt nicht in der Zukunft.' : undefined;
  const startError = draft.start >= examDate ? 'Der Start muss vor der Prüfung liegen.' : undefined;
  const stepValid = step !== 0 || (!examError && !startError && !!examDate && !!draft.start);

  const dirty = JSON.stringify(draft) !== JSON.stringify(stored) || examDate !== settingsExam;
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => dirty && !saving.current && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const go = (to: number) => {
    if (to === step || to < 0 || to >= STEPS.length) return;
    setDir(to > step ? 1 : -1);
    setStep(to);
    setMaxSeen((m) => Math.max(m, to));
  };

  const save = () => {
    saving.current = true;
    if (examDate !== settingsExam) setExamDate(examDate);
    setConfig(draft);
    toast({
      title: stored ? 'Lernplan aktualisiert' : 'Dein Lernplan steht',
      text: 'Er passt sich ab jetzt automatisch an deinen Fortschritt an.',
      tone: 'celebrate',
    });
    navigate('/plan', { replace: true });
  };

  const quickStart = () => {
    setDraft((d) => ({ ...defaultConfig(today), start: d.start < examDate ? d.start : today, periods: d.periods, overrides: d.overrides }));
    setDir(1);
    setStep(STEPS.length - 1);
    setMaxSeen(STEPS.length - 1);
  };

  const v = verdict(plan);
  const last = step === STEPS.length - 1;

  return (
    <div className="flex min-h-dvh flex-col">
      <FocusTopBar
        closeTo="/plan"
        title={stored ? 'Lernplan anpassen' : 'Lernplan einrichten'}
        subtitle={`Schritt ${step + 1} von ${STEPS.length} · ${STEPS[step]}`}
        progress={<Segments total={STEPS.length} current={step} onJump={go} canJump={(i) => i <= maxSeen && stepValid} label="Schritt" />}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className={cn('grid gap-8', !last && 'lg:grid-cols-[minmax(0,1fr)_16.5rem]')}>
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.section
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -24 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="wizard-title"
              className="min-w-0"
            >
              <h1 id="wizard-title" className="text-2xl font-semibold tracking-tight text-balance sm:text-[28px]">
                {
                  [
                    'Wann ist deine Prüfung?',
                    'Wie sieht deine normale Woche aus?',
                    'Gibt es besondere Zeiträume?',
                    'Wie viel Zeit willst du investieren?',
                    stored ? 'So sieht dein angepasster Plan aus' : 'So sieht dein Plan aus',
                  ][step]
                }
              </h1>
              <div className="mt-6">
                {step === 0 && (
                  <StepStart
                    draft={draft}
                    update={update}
                    examDate={examDate}
                    setExam={setExam}
                    today={today}
                    examError={examError}
                    startError={startError}
                    onQuickStart={quickStart}
                  />
                )}
                {step === 1 && <StepWeek draft={draft} update={update} />}
                {step === 2 && <StepPeriods draft={draft} update={update} today={today} examDate={examDate} />}
                {step === 3 && <StepTempo draft={draft} update={update} examDate={examDate} units={units} today={today} />}
                {step === 4 && <StepSummary plan={plan} draft={draft} today={today} onEdit={go} />}
              </div>
            </motion.section>
          </AnimatePresence>

          {!last && (
            <aside className="max-lg:hidden">
              <div className="sticky top-28">
                <PreviewCard plan={plan} draft={draft} today={today} />
              </div>
            </aside>
          )}
        </div>
      </main>

      <footer className="sticky bottom-0 z-20 border-t border-border bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <Button variant="ghost" icon={ArrowLeft} onClick={() => go(step - 1)} disabled={step === 0} aria-label="Zurück">
            <span className="max-sm:hidden">Zurück</span>
          </Button>
          {!last && (
            <span className={cn('inline-flex min-w-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-medium lg:hidden', VERDICT_TONE[v.tone])}>
              <span className="shrink-0">{v.label}</span>
              <span className="truncate font-normal max-[360px]:hidden">{v.short}</span>
            </span>
          )}
          {last ? (
            <Button variant="primary" icon={Check} onClick={save} className="min-w-40">
              Plan speichern
            </Button>
          ) : (
            <Button variant="primary" iconRight={ArrowRight} onClick={() => go(step + 1)} disabled={!stepValid} className="min-w-32">
              Weiter
            </Button>
          )}
        </div>
      </footer>

      <ConfirmDialog
        open={blocker.state === 'blocked'}
        title={stored ? 'Änderungen verwerfen?' : 'Einrichtung abbrechen?'}
        confirmLabel={stored ? 'Verwerfen' : 'Abbrechen'}
        cancelLabel="Weiter bearbeiten"
        tone="danger"
        onConfirm={() => blocker.proceed?.()}
        onCancel={() => blocker.reset?.()}
      >
        {stored ? 'Deine Änderungen am Lernplan sind noch nicht gespeichert.' : 'Dein Lernplan ist noch nicht gespeichert.'}
      </ConfirmDialog>
    </div>
  );
}

/* ---------- Bausteine ---------- */

function Tip({ children, icon: Icon = Lightbulb }: { children: ReactNode; icon?: typeof Lightbulb }) {
  return (
    <div className="flex gap-3 rounded-xl bg-surface-2 p-3.5 text-sm text-fg-muted">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary-ink" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

function PreviewCard({ plan, draft, today }: { plan: Plan; draft: PlanConfig; today: ISODate }) {
  const s = planSummary(plan);
  const v = verdict(plan);
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-fg-subtle uppercase">Live-Vorschau</span>
        <span className={cn('rounded-full px-2 py-0.5 text-xs font-semibold', VERDICT_TONE[v.tone])}>{v.label}</span>
      </div>
      <p className="mt-2 text-sm font-medium">{v.text}</p>
      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
        <div>
          <dt className="text-xs text-fg-subtle">Pro Woche</dt>
          <dd className="font-medium tabular-nums">{minutesLabel(weekMinutes(draft))}</dd>
        </div>
        <div>
          <dt className="text-xs text-fg-subtle">Lerntage</dt>
          <dd className="font-medium tabular-nums">{s.learnDays}</dd>
        </div>
        <div>
          <dt className="text-xs text-fg-subtle">Puffertage</dt>
          <dd className="font-medium tabular-nums">{s.bufferDays}</dd>
        </div>
        <div>
          <dt className="text-xs text-fg-subtle">Endspurt ab</dt>
          <dd className="font-medium tabular-nums">{plan.endspurtStart ? fmt(plan.endspurtStart, 'd. MMM') : '–'}</dd>
        </div>
      </dl>
      <PlanMap plan={plan} today={today} className="mt-4" />
      <PlanLegend className="mt-1" />
    </Card>
  );
}

/* ---------- Schritt 1: Prüfung & Start ---------- */

function StepStart({
  draft,
  update,
  examDate,
  setExam,
  today,
  examError,
  startError,
  onQuickStart,
}: {
  draft: PlanConfig;
  update: (p: Partial<PlanConfig>) => void;
  examDate: ISODate;
  setExam: (d: ISODate) => void;
  today: ISODate;
  examError?: string;
  startError?: string;
  onQuickStart: () => void;
}) {
  const days = examDate > today ? diffDaysISO(today, examDate) : 0;
  const nextMonday = addDaysISO(today, 7 - isoWeekday(today));
  const chips: { label: string; date: ISODate }[] = [
    { label: 'Heute', date: today },
    { label: 'Morgen', date: addDaysISO(today, 1) },
    { label: 'Nächsten Montag', date: nextMonday },
  ];
  return (
    <div className="space-y-6">
      <p className="text-fg-muted">
        Der Plan verteilt alle Lektionen, Lernkarten und Quizze automatisch auf die Tage bis zur Prüfung – passend zu
        Betrieb, Berufsschule und freien Tagen. Du kannst alles später ändern.
      </p>

      <Card className="space-y-5 p-5">
        <Field
          label="Prüfungstermin"
          error={examError}
          hint={
            examDate === EXAM.defaultDate
              ? 'Bundesweiter AP1-Termin laut IHK. Bitte mit deiner Einladung abgleichen.'
              : 'Eigenes Datum – gilt auch für Countdown und Prüfungsbereich.'
          }
        >
          <input type="date" className={inputCls} value={examDate} min={addDaysISO(today, 1)} onChange={(e) => e.target.value && setExam(e.target.value)} />
        </Field>
        {examDate !== EXAM.defaultDate && (
          <button type="button" className="-mt-3 text-sm font-medium text-primary-ink hover:underline" onClick={() => setExam(EXAM.defaultDate)}>
            Zurück auf {fmt(EXAM.defaultDate, 'd. MMMM yyyy')}
          </button>
        )}

        <div>
          <Field
            label="Plan-Start"
            error={startError}
            hint={
              draft.start < today
                ? `Dein Plan läuft seit ${fmt(draft.start, 'd. MMMM')}. Erledigtes zählt weiter – mit „Heute“ verteilst du den Rest neu.`
                : undefined
            }
          >
            <input type="date" className={inputCls} value={draft.start} max={addDaysISO(examDate, -1)} onChange={(e) => e.target.value && update({ start: e.target.value })} />
          </Field>
          <div className="mt-2 flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => update({ start: c.date })}
                aria-pressed={draft.start === c.date}
                className={cn(
                  'h-8 rounded-full border px-3 text-sm font-medium transition-colors',
                  draft.start === c.date
                    ? 'border-transparent bg-primary-soft text-primary-ink'
                    : 'border-border text-fg-muted hover:bg-surface-2 hover:text-fg',
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {days > 0 && (
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="text-xs text-fg-subtle">Bis zur Prüfung</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">{days} Tage</div>
            <div className="text-sm text-fg-muted">ca. {Math.floor(days / 7)} Wochen</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-fg-subtle">Prüfung</div>
            <div className="mt-1 text-2xl font-semibold">{fmt(examDate, 'd. MMM')}</div>
            <div className="text-sm text-fg-muted">{fmt(examDate, 'EEEE, yyyy')}</div>
          </Card>
        </div>
      )}

      <Tip>
        Je früher du startest, desto kleiner die Tagesportionen – und desto mehr Zeit bleibt für Wiederholungen. Verteiltes
        Lernen über Wochen hält deutlich länger als Pauken kurz vorher.
      </Tip>

      <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-strong p-4 sm:flex-row sm:items-center">
        <Wand className="size-5 shrink-0 text-primary-ink" aria-hidden />
        <div className="flex-1 text-sm">
          <div className="font-medium">Keine Lust auf Details?</div>
          <div className="text-fg-muted">Mo–Fr Betrieb, Samstag Lerntag, Sonntag frei, Tempo „ausgewogen“. Lässt sich jederzeit anpassen.</div>
        </div>
        <Button variant="secondary" size="sm" onClick={onQuickStart} disabled={!!examError || !!startError}>
          Empfehlung übernehmen
        </Button>
      </div>
    </div>
  );
}

/* ---------- Schritt 2: Woche ---------- */

const WEEK_OPTIONS: { value: 'arbeit' | 'schule' | 'frei'; label: string; icon: typeof Plus }[] = [
  { value: 'arbeit', label: 'Betrieb', icon: DAY_TYPE_ICON.arbeit },
  { value: 'schule', label: 'Schule', icon: DAY_TYPE_ICON.schule },
  { value: 'frei', label: 'Frei', icon: DAY_TYPE_ICON.frei },
];

function StepWeek({ draft, update }: { draft: PlanConfig; update: (p: Partial<PlanConfig>) => void }) {
  const setType = (i: number, t: DayType) => update({ weekPattern: draft.weekPattern.map((x, j) => (j === i ? t : x)) });
  const toggleLearn = (i: number) => update({ learnDays: draft.learnDays.map((x, j) => (j === i ? !x : x)) });
  const learnCount = draft.learnDays.filter(Boolean).length;
  return (
    <div className="space-y-6">
      <p className="text-fg-muted">
        Wähle für jeden Wochentag, wo du normalerweise bist, und ob du an dem Tag lernen willst. Daraus ergibt sich die
        Lernzeit: Nach 8 Stunden Betrieb bleibt weniger Energie als nach 5 Stunden Schule.
      </p>
      <Card className="divide-y divide-border">
        {WEEKDAYS_LONG.map((name, i) => {
          const t = draft.weekPattern[i];
          const on = draft.learnDays[i];
          return (
            <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2.5 p-3.5 sm:grid-cols-[7rem_1fr_auto] sm:p-4">
              <div className="text-sm font-medium">{name}</div>
              <Segmented
                label={`Tagestyp ${name}`}
                size="sm"
                value={(t === 'lerntag' || t === 'aus' ? 'frei' : t) as 'arbeit' | 'schule' | 'frei'}
                onChange={(val) => setType(i, val)}
                options={WEEK_OPTIONS}
                className="col-span-2 w-full sm:col-span-1 sm:w-auto [&>button]:flex-1 sm:[&>button]:flex-none"
              />
              <button
                type="button"
                onClick={() => toggleLearn(i)}
                aria-pressed={on}
                aria-label={`${name}: ${on ? 'Lernen eingeplant' : 'kein Lernen'}`}
                className={cn(
                  'col-start-2 row-start-1 inline-flex h-8 items-center justify-center gap-1.5 justify-self-end rounded-full px-3 text-xs font-medium whitespace-nowrap transition-colors sm:col-start-3 sm:w-36',
                  on ? 'bg-primary-soft text-primary-ink' : 'bg-surface-2 text-fg-subtle hover:text-fg',
                )}
              >
                {on ? <Check className="size-3.5" aria-hidden /> : <Minus className="size-3.5" aria-hidden />}
                {on ? `Lernen · ${shortMinutes(minutesFor(draft, t))}` : 'Lernfrei'}
              </button>
            </div>
          );
        })}
      </Card>
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="text-fg-muted">
          {learnCount} Lerntage pro Woche · {7 - learnCount} lernfrei
        </span>
        <span className="font-medium">≈ {minutesLabel(weekMinutes(draft))} pro normaler Woche</span>
      </div>
      {learnCount === 7 && (
        <Tip icon={TriangleExclamationPoint}>
          Gönn dir mindestens einen lernfreien Tag pro Woche. Erholung und Schlaf festigen das Gelernte – und schützen
          vor Frust.
        </Tip>
      )}
      <Tip>
        <strong className="font-medium text-fg">Blockunterricht statt fester Schultage?</strong> Dann lass hier „Betrieb“
        stehen und trag die Schulwochen im nächsten Schritt als Zeitraum ein – oder importiere sie aus deinem Kalender.
      </Tip>
    </div>
  );
}

/* ---------- Schritt 3: Zeiträume ---------- */

function periodDays(p: Period) {
  const all = eachDayISO(p.from, p.to);
  return p.type === 'aus' ? all.length : all.filter((d) => isoWeekday(d) < 5).length;
}

function StepPeriods({
  draft,
  update,
  today,
  examDate,
}: {
  draft: PlanConfig;
  update: (p: Partial<PlanConfig>) => void;
  today: ISODate;
  examDate: ISODate;
}) {
  const [form, setForm] = useState<{ type: PeriodType; from: string; to: string; label: string }>({
    type: 'schule',
    from: '',
    to: '',
    label: '',
  });
  const formError = form.from && form.to && form.to < form.from ? 'Das Ende liegt vor dem Anfang.' : undefined;
  const canAdd = !!form.from && !!form.to && !formError;
  const sorted = [...draft.periods].sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));

  const add = (periods: Period[]) => update({ periods: [...draft.periods, ...periods] });
  const remove = (id: string) => update({ periods: draft.periods.filter((p) => p.id !== id) });

  return (
    <div className="space-y-6">
      <p className="text-fg-muted">
        Schulblöcke, Urlaub und Lernfreistellung überschreiben deine normale Woche. So wird die Lernzeit in diesen Wochen
        richtig berechnet.
      </p>

      <IcsImport from={draft.start < today ? today : draft.start} to={addDaysISO(examDate, -1)} onAdd={add} existing={draft.periods} />

      <Card className="p-5">
        <h2 className="flex items-center gap-2 font-semibold">
          <CalendarPlus className="size-4.5 text-primary-ink" aria-hidden />
          Zeitraum eintragen
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Art" hint={PERIOD_HINT[form.type]} className="sm:col-span-2">
            <select className={inputCls} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as PeriodType })}>
              {(Object.keys(PERIOD_LABEL) as PeriodType[]).map((t) => (
                <option key={t} value={t}>
                  {PERIOD_LABEL[t]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Von">
            <input
              type="date"
              className={inputCls}
              value={form.from}
              onChange={(e) => setForm({ ...form, from: e.target.value, to: form.to && form.to >= e.target.value ? form.to : e.target.value })}
            />
          </Field>
          <Field label="Bis (einschließlich)" error={formError}>
            <input type="date" className={inputCls} value={form.to} min={form.from || undefined} onChange={(e) => setForm({ ...form, to: e.target.value })} />
          </Field>
          <Field label="Bezeichnung (optional)" className="sm:col-span-2">
            <input
              type="text"
              className={inputCls}
              value={form.label}
              placeholder={form.type === 'schule' ? 'z. B. Blockunterricht' : form.type === 'aus' ? 'z. B. Weihnachtsurlaub' : 'z. B. Freistellung vom Betrieb'}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              maxLength={60}
            />
          </Field>
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="secondary"
            icon={Plus}
            disabled={!canAdd}
            onClick={() => {
              add([{ id: `${form.type}-${form.from}-${Date.now().toString(36)}`, type: form.type, from: form.from, to: form.to, label: form.label.trim() || undefined }]);
              setForm({ ...form, from: '', to: '', label: '' });
            }}
          >
            Hinzufügen
          </Button>
        </div>
      </Card>

      <section aria-labelledby="period-list">
        <h2 id="period-list" className="mb-3 text-sm font-semibold">
          Eingetragen {sorted.length > 0 && <span className="font-normal text-fg-subtle">({sorted.length})</span>}
        </h2>
        {sorted.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border-strong p-4 text-sm text-fg-muted">
            Noch nichts eingetragen. Keine Sorge: Ohne Zeiträume plant der Lernplan einfach mit deiner normalen Woche.
          </p>
        ) : (
          <ul className="space-y-2">
            {sorted.map((p) => {
              const Icon = DAY_TYPE_ICON[PERIOD_ICON[p.type]];
              const outside = p.to < draft.start || p.from >= examDate;
              return (
                <li key={p.id} className={cn('flex items-center gap-3 rounded-xl border border-border bg-surface p-3', outside && 'opacity-60')}>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-fg-muted">
                    <Icon className="size-4.5" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{p.label || PERIOD_LABEL[p.type]}</div>
                    <div className="truncate text-xs text-fg-muted">
                      {formatRange(p.from, p.to)} · {p.label ? `${PERIOD_LABEL[p.type]} · ` : ''}
                      {outside ? 'außerhalb des Plans' : `${periodDays(p)} ${periodDays(p) === 1 ? 'Tag' : 'Tage'}`}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" icon={Trash} onClick={() => remove(p.id)} aria-label={`${p.label || PERIOD_LABEL[p.type]} entfernen`} />
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

interface ImportGroup {
  key: string;
  label: string;
  type: PeriodType;
  on: boolean;
  periods: DetectedPeriod[];
}

function IcsImport({
  from,
  to,
  onAdd,
  existing,
}: {
  from: ISODate;
  to: ISODate;
  onAdd: (p: Period[]) => void;
  existing: Period[];
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [groups, setGroups] = useState<ImportGroup[] | null>(null);
  const [meta, setMeta] = useState<{ file: string; events: number; matched: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    setError(null);
    try {
      const events = parseIcs(await f.text());
      if (events.length === 0) {
        setGroups(null);
        setError('In der Datei wurden keine Termine gefunden. Ist es eine Kalenderdatei (.ics)?');
        return;
      }
      const found = detectPeriods(events, from, to);
      const map = new Map<string, ImportGroup>();
      for (const p of found) {
        const key = `${p.type}|${p.source}`;
        const g = map.get(key) ?? { key, label: p.source, type: p.type, on: true, periods: [] };
        g.periods.push(p);
        map.set(key, g);
      }
      setGroups([...map.values()]);
      setMeta({ file: f.name, events: events.length, matched: events.filter((e) => classifyEvent(e.summary)).length });
    } catch {
      setError('Die Datei konnte nicht gelesen werden.');
    } finally {
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const apply = () => {
    if (!groups) return;
    const have = new Set(existing.map((p) => `${p.type}|${p.from}|${p.to}`));
    const add: Period[] = [];
    for (const g of groups.filter((x) => x.on))
      for (const p of g.periods) {
        const k = `${g.type}|${p.from}|${p.to}`;
        if (have.has(k)) continue;
        have.add(k);
        add.push({ id: `${p.id}-${Date.now().toString(36)}`, type: g.type, from: p.from, to: p.to, label: g.label });
      }
    onAdd(add);
    toast({
      title: add.length === 1 ? '1 Zeitraum übernommen' : `${add.length} Zeiträume übernommen`,
      tone: add.length ? 'success' : 'neutral',
      text: add.length ? undefined : 'Alles war schon eingetragen.',
    });
    setGroups(null);
    setMeta(null);
  };

  const onCount = groups?.filter((g) => g.on).reduce((s, g) => s + g.periods.length, 0) ?? 0;

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex-1">
          <h2 className="flex items-center gap-2 font-semibold">
            <Sparkles className="size-4.5 text-primary-ink" aria-hidden />
            Aus deinem Kalender übernehmen
          </h2>
          <p className="mt-1 text-sm text-fg-muted">
            Exportiere deinen Kalender als <strong className="font-medium text-fg">.ics</strong>-Datei – Schule, Urlaub
            und Freistellung werden am Titel erkannt.
          </p>
        </div>
        <input ref={inputRef} type="file" accept=".ics,text/calendar" className="sr-only" onChange={(e) => void onFile(e.target.files?.[0])} tabIndex={-1} aria-hidden />
        <Button variant="secondary" icon={FileUp} onClick={() => inputRef.current?.click()} className="shrink-0">
          .ics-Datei wählen
        </Button>
      </div>

      <details className="group mt-3 text-sm">
        <summary className="cursor-pointer font-medium text-primary-ink select-none hover:underline">So exportierst du deinen Kalender</summary>
        <ul className="mt-2 space-y-1.5 text-fg-muted">
          <li>
            <strong className="font-medium text-fg">Google Kalender:</strong> Einstellungen → Importieren &amp; exportieren → Exportieren
            (ZIP entpacken).
          </li>
          <li>
            <strong className="font-medium text-fg">Outlook:</strong> Kalender öffnen → Datei → Kalender speichern (iCalendar).
          </li>
          <li>
            <strong className="font-medium text-fg">Apple Kalender:</strong> Kalender auswählen → Ablage → Exportieren.
          </li>
        </ul>
      </details>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-fg-subtle">
        <ShieldCheck className="size-3.5" aria-hidden />
        Die Datei wird nur in deinem Browser gelesen und nirgendwohin hochgeladen.
      </p>

      {error && (
        <p className="mt-3 rounded-xl bg-danger-soft p-3 text-sm text-danger-ink" role="alert">
          {error}
        </p>
      )}

      {groups && meta && (
        <div className="mt-4 border-t border-border pt-4">
          <p className="text-sm text-fg-muted">
            <span className="font-medium text-fg">{meta.file}</span>: {meta.events} Termine gelesen,{' '}
            {groups.length === 0 ? 'keine passenden im Planzeitraum gefunden.' : `${meta.matched} davon passen. Bitte prüfen:`}
          </p>
          {groups.length === 0 ? (
            <p className="mt-2 text-sm text-fg-muted">
              Erkannt werden Titel wie „Berufsschule“, „Blockunterricht“, „Urlaub“, „Ferien“ oder „Freistellung“. Du kannst
              Zeiträume auch unten von Hand eintragen.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {groups.map((g, gi) => {
                const days = g.periods.reduce((s, p) => s + periodDays({ ...p, type: g.type }), 0);
                return (
                  <li key={g.key} className={cn('rounded-xl border p-3 transition-colors', g.on ? 'border-primary/40 bg-primary-soft/40' : 'border-border')}>
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        className="mt-1 size-4 shrink-0 accent-[var(--primary)]"
                        checked={g.on}
                        onChange={() => setGroups(groups.map((x, j) => (j === gi ? { ...x, on: !x.on } : x)))}
                        aria-label={`${g.label} übernehmen`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">{g.label || 'Ohne Titel'}</div>
                        <div className="text-xs text-fg-muted">
                          {g.periods.length === 1 ? formatRange(g.periods[0].from, g.periods[0].to) : `${g.periods.length} Zeiträume`} ·{' '}
                          {days} {days === 1 ? 'Tag' : 'Tage'}
                        </div>
                      </div>
                      <select
                        className={cn(inputCls, 'h-8 w-auto shrink-0 rounded-lg px-2 text-xs')}
                        value={g.type}
                        onChange={(e) => setGroups(groups.map((x, j) => (j === gi ? { ...x, type: e.target.value as PeriodType } : x)))}
                        aria-label={`Art für ${g.label}`}
                      >
                        {(Object.keys(PERIOD_LABEL) as PeriodType[]).map((t) => (
                          <option key={t} value={t}>
                            {PERIOD_LABEL[t]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="mt-3 flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setGroups(null);
                setMeta(null);
              }}
            >
              Verwerfen
            </Button>
            {groups.length > 0 && (
              <Button variant="primary" size="sm" icon={Check} onClick={apply} disabled={onCount === 0}>
                {onCount === 1 ? '1 Zeitraum übernehmen' : `${onCount} Zeiträume übernehmen`}
              </Button>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

/* ---------- Schritt 4: Tempo ---------- */

const TEMPO_TEXT: Record<Tempo, string> = {
  entspannt: 'Kleine Portionen. Gut, wenn du früh startest oder viel um die Ohren hast.',
  ausgewogen: 'Der Mittelweg: spürbarer Fortschritt, ohne dich auszubrennen.',
  intensiv: 'Größere Portionen. Für spätes Starten oder wenn du schnell durch willst.',
};
const LEARN_TYPES: LearnDayType[] = ['arbeit', 'schule', 'frei', 'lerntag'];

function StepTempo({
  draft,
  update,
  examDate,
  units,
  today,
}: {
  draft: PlanConfig;
  update: (p: Partial<PlanConfig>) => void;
  examDate: ISODate;
  units: ReturnType<typeof plannerUnits>;
  today: ISODate;
}) {
  const options = useMemo(
    () =>
      (['entspannt', 'ausgewogen', 'intensiv'] as Tempo[]).map((t) => {
        const cfg: PlanConfig = { ...draft, tempo: t, customMinutes: undefined };
        const p = buildPlan(cfg, examDate, units, today);
        const s = planSummary(p);
        return { tempo: t, plan: p, summary: s, week: weekMinutes(cfg) };
      }),
    [draft, examDate, units, today],
  );
  const recommended =
    options.find((o) => o.summary.fits && o.summary.reserveDays >= 5)?.tempo ?? options.find((o) => o.summary.fits)?.tempo ?? 'intensiv';
  const custom = !!draft.customMinutes && Object.keys(draft.customMinutes).length > 0;

  const setMinutes = (t: LearnDayType, delta: number) => {
    const cur = minutesFor(draft, t);
    const next = Math.max(0, Math.min(600, cur + delta));
    update({ customMinutes: { ...(draft.customMinutes ?? {}), [t]: next } });
  };

  return (
    <div className="space-y-6">
      <p className="text-fg-muted">
        Das Tempo legt fest, wie viel Lernzeit pro Tagestyp eingeplant wird. 15&nbsp;% davon sind immer für Wiederholung
        reserviert – das ist der Teil, der Wissen wirklich hängen lässt.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Lerntempo">
        {options.map((o) => {
          const active = draft.tempo === o.tempo && !custom;
          return (
            <button
              key={o.tempo}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => update({ tempo: o.tempo, customMinutes: undefined })}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-surface p-4 text-left transition-[border-color,box-shadow]',
                active ? 'border-primary shadow-[0_0_0_1px_var(--primary)]' : 'border-border hover:border-border-strong',
                o.tempo === recommended && 'mt-2.5 sm:mt-0',
              )}
            >
              {o.tempo === recommended && (
                <span className="absolute -top-2.5 left-3.5 rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-fg">
                  Empfohlen
                </span>
              )}
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold">{TEMPO_LABEL[o.tempo]}</span>
                {active && <CircleCheck className="size-4.5 shrink-0 text-primary-ink" aria-hidden />}
              </span>
              <span className="mt-1 text-sm text-fg-muted">{TEMPO_TEXT[o.tempo]}</span>
              <span className="mt-3 space-y-1 text-xs text-fg-muted">
                {LEARN_TYPES.map((t) => (
                  <span key={t} className="flex justify-between gap-2">
                    <span>{DAY_TYPE_LABEL[t]}</span>
                    <span className="font-medium text-fg tabular-nums">{TEMPO_MINUTES[o.tempo][t]} Min.</span>
                  </span>
                ))}
              </span>
              <span className="mt-3 border-t border-border pt-3 text-sm">
                <span className="block text-xs text-fg-subtle">Pro normaler Woche</span>
                <span className="block font-medium">≈ {minutesLabel(o.week)}</span>
                <span className={cn('mt-1 block text-xs', o.summary.fits ? 'text-success-ink' : o.summary.tight ? 'text-warning-ink' : 'text-danger-ink')}>
                  {o.summary.fits
                    ? o.plan.contentEnd
                      ? `Stoff durch am ${fmt(o.plan.contentEnd, 'd. MMM')}`
                      : 'Passt'
                    : o.summary.tight
                      ? 'Knapp – Stoff rutscht in den Puffer'
                      : `Reicht nicht (${minutesLabel(o.summary.missingMinutes)} fehlen)`}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <details className="group rounded-2xl border border-border bg-surface" open={custom}>
        <summary className="flex cursor-pointer items-center justify-between gap-3 p-4 select-none">
          <span>
            <span className="block text-sm font-semibold">Feinjustieren</span>
            <span className="block text-sm text-fg-muted">Minuten pro Tagestyp selbst festlegen</span>
          </span>
          {custom && <Badge tone="primary">Angepasst</Badge>}
        </summary>
        <div className="space-y-3 border-t border-border p-4">
          {LEARN_TYPES.map((t) => {
            const Icon = DAY_TYPE_ICON[t];
            const val = minutesFor(draft, t);
            const step = t === 'lerntag' ? 30 : 5;
            return (
              <div key={t} className="flex items-center gap-3">
                <Icon className="size-4.5 shrink-0 text-fg-subtle" aria-hidden />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{DAY_TYPE_LABEL[t]}</div>
                  <div className="truncate text-xs text-fg-muted">{DAY_TYPE_HINT[t]}</div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="secondary" size="sm" icon={Minus} onClick={() => setMinutes(t, -step)} disabled={val <= 0} aria-label={`${DAY_TYPE_LABEL[t]}: ${step} Minuten weniger`} />
                  <span className="w-20 text-center text-sm font-medium tabular-nums" aria-live="polite">
                    {minutesLabel(val)}
                  </span>
                  <Button variant="secondary" size="sm" icon={Plus} onClick={() => setMinutes(t, step)} disabled={val >= 600} aria-label={`${DAY_TYPE_LABEL[t]}: ${step} Minuten mehr`} />
                </div>
              </div>
            );
          })}
          {custom && (
            <div className="flex justify-end">
              <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => update({ customMinutes: undefined })}>
                Auf „{TEMPO_LABEL[draft.tempo]}“ zurücksetzen
              </Button>
            </div>
          )}
        </div>
      </details>

      <Card className="space-y-5 p-5">
        <Switch
          checked={draft.weeklyBuffer}
          onChange={(weeklyBuffer) => update({ weeklyBuffer })}
          label="Wöchentlicher Puffertag"
          description="Der kürzeste Lerntag jeder vollen Woche bleibt frei von neuem Stoff – zum Nachholen oder Vorarbeiten. Macht den Plan robust gegen Krankheit und stressige Wochen."
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>
            <span className="block text-sm font-medium">Endspurt vor der Prüfung</span>
            <span className="block text-sm text-fg-muted">
              Kein neuer Stoff: Probeklausuren, Schwächen, Wiederholung. Bei 10 Tagen fallen meist zwei Wochenenden hinein –
              ideal für die beiden Probeklausuren.
            </span>
          </span>
          <Segmented
            label="Endspurt-Länge"
            size="sm"
            value={String(draft.endspurtDays)}
            onChange={(v) => update({ endspurtDays: Number(v) })}
            options={['5', '7', '10', '14'].map((d) => ({ value: d, label: `${d} Tage` }))}
          />
        </div>
      </Card>
    </div>
  );
}

/* ---------- Schritt 5: Überblick ---------- */

function StepSummary({ plan, draft, today, onEdit }: { plan: Plan; draft: PlanConfig; today: ISODate; onEdit: (step: number) => void }) {
  const s = planSummary(plan);
  const v = verdict(plan);
  const placeholderMinutes = plan.days.flatMap((d) => d.items).reduce((m, i) => m + (i.kind === 'unit' && !i.unit.available ? i.unit.minutes : 0), 0);
  const mocks = plan.days.filter((d) => d.items.some((i) => i.kind === 'mock'));
  const stats: { label: string; value: string; note?: string }[] = [
    { label: 'Lerntage', value: String(s.learnDays), note: `bis ${fmt(addDaysISO(plan.examDate, -1), 'd. MMM')}` },
    { label: 'Lernzeit gesamt', value: minutesLabel(s.capacityAll), note: `≈ ${minutesLabel(weekMinutes(draft))} pro Woche` },
    {
      label: 'Stoff',
      value: minutesLabel(plan.totalUnitMinutes),
      note: placeholderMinutes > 0 ? `davon ${minutesLabel(placeholderMinutes)} geschätzt` : 'alle Einheiten',
    },
    { label: 'Puffertage', value: String(s.bufferDays), note: draft.weeklyBuffer ? 'einer pro volle Woche' : 'ausgeschaltet' },
    { label: 'Endspurt', value: plan.endspurtStart ? `ab ${fmt(plan.endspurtStart, 'd. MMM')}` : '–', note: `${s.endspurt} Lerntage` },
    {
      label: 'Probeklausuren',
      value: mocks.length ? mocks.map((d) => fmt(d.date, 'd. MMM')).join(' · ') : '–',
      note: 'je 90 Min. + Auswertung',
    },
  ];

  return (
    <div className="space-y-6">
      <div className={cn('flex gap-4 rounded-2xl p-5', VERDICT_TONE[v.tone])}>
        {v.tone === 'success' ? (
          <CircleCheck className="mt-0.5 size-6 shrink-0" aria-hidden />
        ) : (
          <TriangleExclamationPoint className="mt-0.5 size-6 shrink-0" aria-hidden />
        )}
        <div className="text-sm">
          <div className="text-base font-semibold">
            {v.tone === 'success'
              ? plan.contentEnd
                ? `Passt! Dein Stoff ist am ${fmt(plan.contentEnd, 'EEEE, d. MMMM')} durch.`
                : 'Passt!'
              : v.tone === 'warning'
                ? 'Knapp, aber machbar.'
                : 'So reicht die Zeit nicht.'}
          </div>
          <p className="mt-1 opacity-90">
            {v.tone === 'success'
              ? s.reserveDays > 0
                ? `Danach bleiben ${s.reserveDays} Tage Reserve, dann folgt der Endspurt mit Probeklausuren.`
                : 'Direkt danach beginnt der Endspurt mit Probeklausuren.'
              : v.tone === 'warning'
                ? 'Ein Teil des Stoffs landet auf Puffer- oder Endspurttagen. Mehr Tempo oder zusätzliche Lerntage schaffen Luft.'
                : `${minutesLabel(s.missingMinutes)} Stoff passen nicht in den Plan. Erhöhe das Tempo, plane mehr Lerntage ein oder starte früher.`}
          </p>
          {v.tone !== 'success' && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => onEdit(3)}>
                Tempo ändern
              </Button>
              <Button size="sm" variant="ghost" onClick={() => onEdit(1)}>
                Lerntage ändern
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((x) => (
          <Card key={x.label} className="p-4">
            <div className="text-xs text-fg-subtle">{x.label}</div>
            <div className="mt-1 font-semibold tabular-nums">{x.value}</div>
            {x.note && <div className="mt-0.5 text-xs text-fg-muted">{x.note}</div>}
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h2 className="font-semibold">Dein Plan auf einen Blick</h2>
        <p className="mt-1 text-sm text-fg-muted">Jedes Kästchen ist ein Tag – Spalten sind Wochen.</p>
        <PlanMap plan={plan} today={today} className="mt-4" />
        <PlanLegend className="mt-2" />
      </Card>

      {placeholderMinutes > 0 && (
        <Tip icon={Sparkles}>
          Für Themen, deren Inhalte noch folgen, plant der Plan mit geschätzten Zeiten. Sobald echte Inhalte da sind,
          rechnet er automatisch neu.
        </Tip>
      )}

      <Tip>
        <strong className="font-medium text-fg">Warum so?</strong> Neuer Stoff wechselt zwischen den drei Teilen (Interleaving),
        das Quiz kommt frühestens einen Tag nach der Lektion (Abruf mit Abstand), Lernkarten wiederholst du nach dem
        Leitner-Prinzip.{' '}
        <Link to="/so-lernst-du" className="font-medium text-primary-ink hover:underline">
          Mehr zur Lernmethode
        </Link>
      </Tip>
    </div>
  );
}
