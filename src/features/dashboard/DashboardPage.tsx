import { useMemo, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CalendarPlus, ChevronRight, Construction, Flame, Play } from 'lucide-react';
import { PARTS, getSubtopic, partHref, unitHref, type SubtopicEntry } from '@/content';
import type { UnitKind } from '@/content/types';
import { UNIT_LABEL, unitsOf } from '@/content/units';
import { Illustration, IllustrationTile } from '@/illustrations/Illustration';
import { partIllustration, topicIllustration, type IllustrationName } from '@/illustrations/registry';
import { Badge, Button, ButtonLink, Card, ProgressBar, SectionTitle, StatusBadge } from '@/components/ui';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { EXAM, gradeFor } from '@/config/exam';
import { addDaysISO, diffDaysISO, fmt, isoWeekday, minutesLabel, todayISO } from '@/lib/dates';
import { dueCardKeys, nextUnit, openMistakeKeys, overallProgress, partProgress, streak } from '@/lib/progress';
import { cn } from '@/lib/cn';
import { STATUS_TONE, statusInfo } from '@/features/plan/planUi';
import { TodayCard } from '@/features/plan/TodayCard';
import { nextPlannedItem, usePlan } from '@/features/plan/usePlan';
import { ActivityHeatmap } from './ActivityHeatmap';

interface Next {
  entry: SubtopicEntry;
  kind: UnitKind;
  /** Plantag der Einheit (nur mit Lernplan) */
  plannedFor?: string;
}

function greeting(now = new Date()): { text: string; art: IllustrationName } {
  const h = now.getHours();
  if (h >= 5 && h < 11) return { text: 'Guten Morgen', art: 'start-morgen' };
  if (h >= 17 || h < 5) return { text: 'Guten Abend', art: 'start-abend' };
  return { text: 'Hallo', art: 'start-tag' };
}

export function DashboardPage() {
  const p = useProgress();
  const examDate = useSettings((s) => s.examDate);
  const welcomeDismissed = useSettings((s) => s.welcomeDismissed);
  const planData = usePlan();
  const today = todayISO();
  const daysLeft = diffDaysISO(today, examDate);
  const hello = greeting();

  // Als Nächstes: mit Plan in Planreihenfolge, sonst in Inhaltsreihenfolge
  const next = useMemo((): Next | null => {
    const planned = planData ? nextPlannedItem(planData.plan) : undefined;
    const e = planned ? getSubtopic(planned.item.unit.subtopicId) : undefined;
    if (planned && e) return { entry: e, kind: planned.item.unit.kind, plannedFor: planned.date };
    const n = nextUnit(p);
    return n ? { ...n } : null;
  }, [planData, p]);

  const subtitle =
    daysLeft > 1
      ? `Noch ${daysLeft} Tage bis zur ${EXAM.short} am ${fmt(examDate, 'd. MMMM yyyy')}.`
      : daysLeft === 1
        ? `Morgen ist die ${EXAM.short}. Heute nur noch locker wiederholen – und früh schlafen.`
        : daysLeft === 0
          ? `Heute ist die ${EXAM.short} – viel Erfolg!`
          : 'Die Prüfung liegt hinter dir. Ein neues Datum stellst du in den Einstellungen ein.';

  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4 sm:gap-8">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 text-sm font-medium text-fg-muted">{fmt(today, 'EEEE, d. MMMM')}</div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{hello.text}!</h1>
          <p className="mt-2 max-w-2xl text-fg-muted">{subtitle}</p>
        </div>
        <Illustration name={hello.art} backdrop className="-my-4 size-24 shrink-0 sm:size-36" />
      </header>

      {!welcomeDismissed && <Welcome nextHref={next ? unitHref(next.entry, next.kind) : '/lernen'} />}

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <NextUp next={next} last={p.last} today={today} />
          {planData ? (
            <section aria-labelledby="heute-titel" className="pt-4">
              <SectionTitle
                action={
                  <Link to="/plan" className="inline-flex items-center gap-0.5 text-sm font-medium text-primary-ink hover:underline">
                    Zum Lernplan
                    <ChevronRight className="size-4" aria-hidden />
                  </Link>
                }
              >
                <span id="heute-titel">Heute laut Plan</span>
              </SectionTitle>
              <PlanStatusLine {...planData} />
              <TodayCard
                day={planData.plan.days.find((d) => d.date === today)}
                plan={planData.plan}
                today={today}
                firstDay={planData.plan.days[0]?.date ?? today}
              />
            </section>
          ) : (
            <PlanCta examDate={examDate} />
          )}
        </div>

        <div className="space-y-4 lg:sticky lg:top-8">
          <ReviewCard />
          <ExamCard mockDates={planData?.plan.days.filter((d) => d.date >= today && d.items.some((i) => i.kind === 'mock')).map((d) => d.date) ?? []} />
        </div>
      </div>

      <Progress />

      <section aria-labelledby="aktivitaet-titel">
        <SectionTitle>
          <span id="aktivitaet-titel">Deine Lernaktivität</span>
        </SectionTitle>
        <Card className="flex flex-wrap gap-x-10 gap-y-6 p-5 sm:p-6">
          <div className="min-w-0 max-w-full">
            <ActivityHeatmap activity={p.activity} today={today} examDate={examDate} />
          </div>
          <StreakTiles />
        </Card>
      </section>
    </div>
  );
}

/* ---------- Willkommen ---------- */

function Welcome({ nextHref }: { nextHref: string }) {
  const dismiss = useSettings((s) => s.dismissWelcome);
  const steps = [
    { n: 1, title: 'Lernplan einrichten', text: 'Schule, Betrieb und Urlaub eintragen – dauert zwei Minuten.', to: '/plan/einrichten' },
    { n: 2, title: 'Erste Einheit', text: 'Kurze Folien, eine Idee pro Schritt. Danach Karten und Quiz.', to: nextHref },
    { n: 3, title: 'Dranbleiben', text: 'Fällige Lernkarten kurz wiederholen – das bringt am meisten.', to: '/ueben' },
  ];
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <IllustrationTile name="lernen" size="lg" animate="loop" className="max-sm:hidden" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold tracking-tight">Willkommen! So holst du das meiste raus</h2>
          <p className="mt-1 text-sm text-fg-muted">
            Das Portal begleitet dich bis zur {EXAM.short}: kurze Lektionen, Lernkarten mit klugem Wiederholen und Probeklausuren –
            aufgeteilt in drei Teile.
          </p>
          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n}>
                <Link
                  to={s.to}
                  className="group flex h-full gap-3 rounded-xl border border-border p-3 transition-colors hover:border-border-strong hover:bg-surface-2"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-fg">
                    {s.n}
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="flex items-center gap-1 font-medium">
                      {s.title}
                      <ArrowRight className="size-3.5 text-fg-subtle transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="mt-0.5 block text-fg-muted">{s.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex gap-2.5 rounded-xl bg-warning-soft p-3 text-sm text-fg">
            <Construction className="mt-0.5 size-4 shrink-0 text-warning-ink" aria-hidden />
            <span>
              <strong className="font-semibold">Gut zu wissen:</strong> Die Inhalte sind im Moment recherchierte Beispiele. Sie tragen das
              Etikett „Platzhalter“ und werden nach und nach durch geprüfte Unterlagen ersetzt.
            </span>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button variant="secondary" onClick={dismiss}>
              Verstanden
            </Button>
            <Link to="/so-lernst-du" className="text-sm font-medium text-primary-ink hover:underline">
              Wie das Lernen hier funktioniert
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------- Als Nächstes ---------- */

function NextUp({
  next,
  last,
  today,
}: {
  next: Next | null;
  last?: { href: string; title: string; subtitle?: string };
  today: string;
}) {
  const lessons = useProgress((s) => s.lessons);
  if (!next)
    return (
      <Card className="flex items-start gap-4 p-5 sm:p-6">
        <IllustrationTile name="geschafft" size="lg" animate="loop" />
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Alles durchgearbeitet</h2>
          <p className="mt-1 text-sm text-fg-muted">
            Jetzt zählt Wiederholen: fällige Lernkarten, das Fehlerheft und Probeklausuren unter Zeitdruck.
          </p>
          <ButtonLink to="/pruefung" variant="primary" iconRight={ArrowRight} className="mt-4">
            Zum Prüfungstraining
          </ButtonLink>
        </div>
      </Card>
    );

  const { entry, kind } = next;
  const href = unitHref(entry, kind);
  const unit = unitsOf(entry.subtopic).find((u) => u.kind === kind);
  const started = kind === 'lektion' && (lessons[entry.subtopic.id]?.seen ?? 0) > 0;
  const showLast = last && last.href !== href;

  return (
    <Card className={cn(`part-${entry.part.number}`, 'relative overflow-hidden p-5 sm:p-6')}>
      <div className="absolute inset-x-0 top-0 h-1 bg-part" aria-hidden />
      <div className="flex items-center gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium text-fg-muted">
              {!next.plannedFor
                ? 'Als Nächstes'
                : next.plannedFor < today
                  ? 'Als Nächstes laut Plan'
                  : next.plannedFor === today
                    ? 'Heute dran'
                    : 'Vorarbeiten'}
            </span>
            {next.plannedFor && next.plannedFor < today && (
              <Badge tone="warning">offen seit {fmt(next.plannedFor, 'EEEEEE, d. MMM')}</Badge>
            )}
            <StatusBadge status={entry.subtopic.status} />
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-balance sm:text-2xl">{entry.subtopic.title}</h2>
          <p className="mt-1 text-sm text-fg-muted">
            <span className="font-medium text-part-ink">
              {UNIT_LABEL[kind]}
              {unit ? ` · ${minutesLabel(unit.minutes)}` : ''}
            </span>
            {' · '}Teil {entry.part.number} · {entry.topic.title}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink to={href} variant="part" icon={Play}>
              {started ? 'Weitermachen' : `${UNIT_LABEL[kind]} starten`}
            </ButtonLink>
            {showLast && (
              <Link to={last.href} className="group min-w-0 text-sm text-fg-muted hover:text-fg">
                Zuletzt: <span className="font-medium text-fg group-hover:underline">{last.title}</span>
                {last.subtitle ? ` · ${last.subtitle.split(' · ')[0]}` : ''}
              </Link>
            )}
          </div>
        </div>
        <IllustrationTile name={topicIllustration(entry.topic)} size="xl" animate="loop" className="max-sm:hidden" />
      </div>
    </Card>
  );
}

/* ---------- Lernplan ---------- */

function PlanStatusLine({ plan, status, today }: NonNullable<ReturnType<typeof usePlan>>) {
  const info = statusInfo(status, plan, today);
  return (
    <div className="mb-3 flex items-center gap-2.5 text-sm">
      <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-lg', STATUS_TONE[info.tone])}>
        <info.icon className="size-4" aria-hidden />
      </span>
      <span className="font-medium">{info.title}</span>
    </div>
  );
}

function PlanCta({ examDate }: { examDate: string }) {
  return (
    <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
      <IllustrationTile name="lernplan" size="lg" />
      <div className="min-w-0 flex-1">
        <h2 className="font-semibold">Lass dir einen Lernplan bauen</h2>
        <p className="mt-1 text-sm text-fg-muted">
          Du sagst, wann Schule, Betrieb und Urlaub ist – wir verteilen den Stoff bis zum {fmt(examDate, 'd. MMMM')} und zeigen dir
          jeden Tag, was dran ist.
        </p>
      </div>
      <ButtonLink to="/plan/einrichten" variant="secondary" icon={CalendarPlus} className="shrink-0 self-start sm:self-auto">
        Plan einrichten
      </ButtonLink>
    </Card>
  );
}

/* ---------- Wiederholen & Prüfung ---------- */

function ReviewCard() {
  const p = useProgress();
  const today = todayISO();
  const due = dueCardKeys(p, today).length;
  const mistakes = openMistakeKeys(p).length;
  return (
    <Card className="p-5">
      <h2 className="font-semibold">Kurz wiederholen</h2>
      <p className="mt-0.5 text-sm text-fg-muted">Ein paar Minuten am Tag halten alles frisch.</p>
      <ul className="-mx-2 mt-3">
        <RowLink
          to={due > 0 ? '/ueben/wiederholen' : '/ueben'}
          art="karten"
          title="Lernkarten"
          value={due > 0 ? `${due} fällig` : 'nichts fällig'}
          strong={due > 0}
        />
        <RowLink
          to={mistakes > 0 ? '/ueben/quiz/fehler' : '/ueben'}
          art="fehlerheft"
          title="Fehlerheft"
          value={mistakes > 0 ? `${mistakes} offen` : 'leer'}
          strong={mistakes > 0}
        />
        <RowLink to="/ueben/quiz/mix?n=10" art="quiz" title="Gemischtes Quiz" value="10 Fragen" />
      </ul>
    </Card>
  );
}

function RowLink({
  to,
  art,
  title,
  value,
  strong,
}: {
  to: string;
  art: IllustrationName;
  title: string;
  value: ReactNode;
  strong?: boolean;
}) {
  return (
    <li>
      <Link to={to} className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-2">
        <IllustrationTile name={art} size="sm" />
        <span className="min-w-0 flex-1 text-sm font-medium">{title}</span>
        <span className={cn('text-sm tabular-nums', strong ? 'font-semibold text-fg' : 'text-fg-muted')}>{value}</span>
        <ChevronRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </li>
  );
}

function ExamCard({ mockDates }: { mockDates: string[] }) {
  const exams = useProgress((s) => s.exams);
  const archive = useProgress((s) => s.archive);
  const attempts = [...exams, ...archive];
  const best = attempts.reduce<(typeof attempts)[number] | null>(
    (b, a) => (!b || a.points / a.max > b.points / b.max ? a : b),
    null,
  );
  const grade = best ? gradeFor(best.points, best.max) : null;
  return (
    <Card className="group p-5">
      <div className="flex items-center gap-3">
        <IllustrationTile name="probeklausur" size="sm" />
        <h2 className="font-semibold">Prüfungstraining</h2>
      </div>
      {best && grade ? (
        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold tabular-nums">{grade.percent}&nbsp;%</span>
            <Badge tone={grade.grade <= 4 ? 'success' : 'warning'}>
              Note {grade.grade} · {grade.label}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-fg-muted">
            Bestes Ergebnis aus {attempts.length} {attempts.length === 1 ? 'Versuch' : 'Versuchen'}
          </p>
          <ProgressBar value={grade.percent / 100} className="mt-3" label="Bestes Ergebnis" />
        </div>
      ) : (
        <p className="mt-3 text-sm text-fg-muted">
          {EXAM.durationMin} Minuten, {EXAM.mockTaskCount} Aufgaben – so wie in der echten {EXAM.short}. Am besten erst, wenn ein paar
          Themen sitzen.
        </p>
      )}
      {mockDates.length > 0 && (
        <p className="mt-3 text-sm text-fg-muted">
          Laut Plan: {mockDates.map((d) => fmt(d, 'EEEEEE, d. MMM')).join(' und ')}
        </p>
      )}
      <ButtonLink to="/pruefung" variant="secondary" className="mt-4 w-full" iconRight={ArrowRight}>
        Zum Prüfungsbereich
      </ButtonLink>
    </Card>
  );
}

/* ---------- Fortschritt ---------- */

function Progress() {
  const p = useProgress();
  const overall = overallProgress(p);
  return (
    <section aria-labelledby="fortschritt-titel">
      <SectionTitle
        action={<span className="text-sm text-fg-muted tabular-nums">Gesamt {Math.round(overall.fraction * 100)}&nbsp;%</span>}
      >
        <span id="fortschritt-titel">Dein Fortschritt</span>
      </SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {PARTS.map((part) => {
          const agg = partProgress(p, part);
          const pct = Math.round(agg.fraction * 100);
          return (
            <Link key={part.id} to={partHref(part)} className={`part-${part.number} group block rounded-2xl`}>
              <Card className="flex h-full items-center gap-4 p-4 transition-[border-color,box-shadow] group-hover:border-border-strong group-hover:shadow-pop">
                <IllustrationTile name={partIllustration(part)} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-part-ink">Teil {part.number}</div>
                  <div className="leading-snug font-semibold text-balance">{part.title}</div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <ProgressBar value={agg.fraction} size="sm" label={`Teil ${part.number}: ${pct} Prozent`} />
                    <span className="shrink-0 text-xs text-fg-muted tabular-nums">{pct}&nbsp;%</span>
                  </div>
                  <div className="mt-1 text-xs text-fg-muted tabular-nums">
                    {agg.doneSubtopics}/{agg.totalSubtopics} Themen geschafft
                  </div>
                </div>
                <ChevronRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Aktivität ---------- */

function StreakTiles() {
  const p = useProgress();
  const today = todayISO();
  const days = streak(p, today);
  const a = p.activity[today];
  const learnedToday = !!a && (a.units > 0 || a.cards > 0 || a.questions > 0);
  const monday = addDaysISO(today, -isoWeekday(today));
  let weekMin = 0;
  let totalMin = 0;
  for (const [d, x] of Object.entries(p.activity)) {
    totalMin += x.minutes;
    if (d >= monday && d <= today) weekMin += x.minutes;
  }
  return (
    // Containerabfrage: schmal → untereinander, mittel → 2 + 1 (breit), breit → 3 nebeneinander
    <div className="@container min-w-64 flex-1">
      <dl className="grid gap-3 @2xs:grid-cols-2 @[30rem]:grid-cols-3">
        <Tile
          label={
            <>
              <Flame className={cn('size-3.5', days > 0 && 'text-warning-ink')} aria-hidden />
              Lernserie
            </>
          }
          value={`${days} ${days === 1 ? 'Tag' : 'Tage'}`}
          note={learnedToday ? 'Heute schon gelernt' : days > 0 ? 'Heute dranbleiben?' : 'Starte heute'}
        />
        <Tile label="Diese Woche" value={weekMin > 0 ? minutesLabel(weekMin) : '–'} note="seit Montag" />
        <Tile
          label="Lernzeit gesamt"
          value={totalMin > 0 ? minutesLabel(totalMin) : '–'}
          note="Lektionen, Karten, Quizze"
          className="@2xs:col-span-2 @[30rem]:col-span-1"
        />
      </dl>
    </div>
  );
}

function Tile({ label, value, note, className }: { label: ReactNode; value: ReactNode; note: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-xl bg-surface-2 p-3', className)}>
      <dt className="flex items-center gap-1.5 text-xs text-fg-subtle">{label}</dt>
      <dd className="mt-0.5 font-semibold tabular-nums">{value}</dd>
      <dd className="text-xs text-fg-muted">{note}</dd>
    </div>
  );
}
