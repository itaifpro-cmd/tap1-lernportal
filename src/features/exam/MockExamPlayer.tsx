import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  CircleCheck,
  CircleX,
  ClipboardCheck,
  Clock,
  FileText,
  Flag,
  Play,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { MOCK_EXAMS } from '@/content';
import type { ExamSubtask, ExamTask, MockExam } from '@/content/types';
import { gradeFor } from '@/config/exam';
import { Button, ButtonLink, Card, ProgressBar, StatusBadge, Switch } from '@/components/ui';
import { FocusTopBar } from '@/components/FocusTopBar';
import { ConfirmDialog } from '@/components/Dialog';
import { RichText } from '@/components/RichText';
import { celebrate } from '@/components/Confetti';
import { toast } from '@/stores/toast';
import { useProgress } from '@/stores/progress';
import { parseNumber } from '@/lib/quiz';
import { cn } from '@/lib/cn';
import { NotFound } from '@/features/info/NotFound';
import { GradeChip, formatPoints } from './shared';

/* ---------- Entwurf (lokal gespeichert, damit nichts verloren geht) ---------- */

interface Draft {
  examId: string;
  startedAt: number;
  timed: boolean;
  phase: 'running' | 'review';
  answers: Record<string, string>;
  scores: Record<string, number>;
  submittedAt?: number;
  task: number;
}

const draftKey = (id: string) => `ap1:exam-draft:${id}`;

/** localStorage kann fehlen oder werfen (privates Fenster, abgeschotteter Rahmen) – dann ohne Entwurf weiter */
function storeDraft(id: string, draft: Draft | null) {
  try {
    if (draft) localStorage.setItem(draftKey(id), JSON.stringify(draft));
    else localStorage.removeItem(draftKey(id));
  } catch {
    /* ohne Speicher geht nur der Entwurf verloren */
  }
}

function loadDraft(id: string): Draft | null {
  try {
    const raw = localStorage.getItem(draftKey(id));
    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}

const subKey = (t: ExamTask, s: ExamSubtask) => `${t.id}.${s.id}`;
const taskMax = (t: ExamTask) => t.subtasks.reduce((sum, s) => sum + s.points, 0);
const examMax = (e: MockExam) => e.tasks.reduce((sum, t) => sum + taskMax(t), 0);

function autoScore(s: ExamSubtask, answer: string | undefined): number | undefined {
  if (s.kind !== 'zahl' || s.answer === undefined) return undefined;
  const v = parseNumber(answer ?? '');
  if (!Number.isFinite(v)) return 0;
  return Math.abs(v - s.answer) <= (s.tolerance ?? 0) + 1e-9 ? s.points : 0;
}

function clock(sec: number) {
  const s = Math.abs(Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(r).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

/* ---------- Seite ---------- */

export function MockExamPlayer() {
  const { examId } = useParams();
  const exam = MOCK_EXAMS.find((e) => e.id === examId);
  if (!exam || exam.tasks.length === 0) return <NotFound />;
  return <ExamFlow key={exam.id} exam={exam} />;
}

interface Finished {
  points: number;
  max: number;
  perTask: number[];
  durationSec: number;
}

function ExamFlow({ exam }: { exam: MockExam }) {
  const [draft, setDraft] = useState<Draft | null>(() => loadDraft(exam.id));
  const [finished, setFinished] = useState<Finished | null>(null);
  const addExamAttempt = useProgress((s) => s.addExamAttempt);

  useEffect(() => {
    if (draft) storeDraft(exam.id, draft);
  }, [draft, exam.id]);

  const start = (timed: boolean) =>
    setDraft({ examId: exam.id, startedAt: Date.now(), timed, phase: 'running', answers: {}, scores: {}, task: 0 });

  const discard = () => {
    storeDraft(exam.id, null);
    setDraft(null);
  };

  if (finished) return <ExamResult exam={exam} result={finished} onRestart={() => setFinished(null)} />;
  if (!draft) return <ExamIntro exam={exam} onStart={start} />;
  if (draft.phase === 'running')
    return (
      <ExamRunning
        exam={exam}
        draft={draft}
        setDraft={setDraft}
        onDiscard={discard}
        onSubmit={() => {
          const scores: Record<string, number> = {};
          for (const t of exam.tasks)
            for (const s of t.subtasks) {
              const a = autoScore(s, draft.answers[subKey(t, s)]);
              if (a !== undefined) scores[subKey(t, s)] = a;
            }
          setDraft({ ...draft, phase: 'review', submittedAt: Date.now(), scores });
          window.scrollTo({ top: 0 });
        }}
      />
    );
  return (
    <ExamReview
      exam={exam}
      draft={draft}
      setDraft={setDraft}
      onFinish={() => {
        const perTask = exam.tasks.map((t) => t.subtasks.reduce((sum, s) => sum + (draft.scores[subKey(t, s)] ?? 0), 0));
        const points = perTask.reduce((a, b) => a + b, 0);
        const durationSec = Math.round(((draft.submittedAt ?? Date.now()) - draft.startedAt) / 1000);
        const res = { points, max: examMax(exam), perTask, durationSec };
        addExamAttempt({ examId: exam.id, ...res });
        storeDraft(exam.id, null);
        setDraft(null);
        setFinished(res);
        if (gradeFor(points, res.max).grade <= 4) celebrate();
        window.scrollTo({ top: 0 });
      }}
    />
  );
}

/* ---------- Start ---------- */

function ExamIntro({ exam, onStart }: { exam: MockExam; onStart: (timed: boolean) => void }) {
  const [timed, setTimed] = useState(true);
  return (
    <div className="min-h-dvh">
      <FocusTopBar closeTo="/pruefung" title={exam.title} subtitle="Probeklausur" />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary-ink">
            <FileText className="size-6" aria-hidden />
          </span>
          <StatusBadge status={exam.status} />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{exam.title}</h1>
        <p className="mt-2 text-fg-muted">
          {exam.tasks.length} Aufgaben · {examMax(exam)} Punkte · {exam.durationMin} Minuten
        </p>

        <ol className="mt-8 space-y-4">
          {[
            ['Bearbeiten', 'Lies die Ausgangssituation und bearbeite alle Aufgaben. Die Uhr läuft wie in der echten Prüfung.'],
            ['Abgeben & selbst bewerten', 'Vergleiche mit der Musterlösung und vergib ehrlich Punkte. Rechenergebnisse prüfen wir automatisch.'],
            ['Note sehen', 'Du bekommst deine Note nach dem IHK-Notenschlüssel und siehst, wo du noch Punkte holen kannst.'],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-semibold ring-1 ring-border">
                {i + 1}
              </span>
              <div>
                <div className="font-semibold">{t}</div>
                <p className="text-sm text-fg-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>

        <Card className="mt-8 p-4">
          <Switch
            checked={timed}
            onChange={setTimed}
            label={`Mit Zeitlimit (${exam.durationMin} Minuten)`}
            description="Ohne Zeitlimit eignet sich zum Üben einzelner Aufgaben. Für eine echte Generalprobe: Zeitlimit an."
          />
        </Card>
        <p className="mt-4 text-sm text-fg-muted">
          Tipp: Leg dir Papier und einen nicht programmierbaren Taschenrechner bereit. Dein Stand wird automatisch auf
          diesem Gerät gespeichert.
        </p>
        <Button size="lg" icon={Play} className="mt-8 w-full sm:w-auto" onClick={() => onStart(timed)}>
          Probeklausur starten
        </Button>
      </main>
    </div>
  );
}

/* ---------- Bearbeitung ---------- */

function useNow(active: boolean) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [active]);
  return now;
}

function ExamRunning({
  exam,
  draft,
  setDraft,
  onSubmit,
  onDiscard,
}: {
  exam: MockExam;
  draft: Draft;
  setDraft: (d: Draft) => void;
  onSubmit: () => void;
  onDiscard: () => void;
}) {
  const now = useNow(true);
  const [confirm, setConfirm] = useState<'submit' | 'discard' | null>(null);
  const [scenarioOpen, setScenarioOpen] = useState(draft.task === 0);
  const elapsed = (now - draft.startedAt) / 1000;
  const remaining = exam.durationMin * 60 - elapsed;
  const task = exam.tasks[draft.task];
  const answered = (t: ExamTask) => t.subtasks.filter((s) => (draft.answers[subKey(t, s)] ?? '').trim()).length;
  const totalAnswered = exam.tasks.reduce((n, t) => n + answered(t), 0);
  const totalSubs = exam.tasks.reduce((n, t) => n + t.subtasks.length, 0);

  const [warned, setWarned] = useState({ ten: remaining < 600, zero: remaining <= 0 });
  useEffect(() => {
    if (!draft.timed) return;
    if (!warned.ten && remaining < 600 && remaining > 0) {
      toast({ title: 'Noch 10 Minuten', text: 'Denk ans Abgeben.', tone: 'warning' });
      setWarned((w) => ({ ...w, ten: true }));
    }
    if (!warned.zero && remaining <= 0) {
      toast({ title: 'Die Zeit ist um', text: 'Du kannst noch abgeben – die Überziehung wird angezeigt.', tone: 'warning' });
      setWarned((w) => ({ ...w, zero: true }));
    }
  }, [remaining, warned, draft.timed]);

  const setAnswer = (k: string, v: string) => setDraft({ ...draft, answers: { ...draft.answers, [k]: v } });
  const goTask = (i: number) => {
    setDraft({ ...draft, task: i });
    setScenarioOpen(false);
    window.scrollTo({ top: 0 });
  };

  const timerTone = !draft.timed
    ? 'text-fg-muted bg-surface-2'
    : remaining <= 0
      ? 'bg-danger-soft text-danger-ink'
      : remaining < 600
        ? 'bg-warning-soft text-warning-ink'
        : 'bg-surface-2 text-fg';

  return (
    <div className="flex min-h-dvh flex-col">
      <FocusTopBar
        closeTo="/pruefung"
        title={exam.title}
        subtitle={`${totalAnswered} von ${totalSubs} Teilaufgaben bearbeitet · Stand wird gespeichert`}
        right={
          <div className="flex items-center gap-2">
            <span
              className={cn('inline-flex h-9 items-center gap-1.5 rounded-xl px-3 font-mono text-sm font-semibold tabular-nums', timerTone)}
              role="timer"
              aria-label={draft.timed ? `Restzeit ${clock(remaining)}` : `Bearbeitungszeit ${clock(elapsed)}`}
            >
              {draft.timed ? <Timer className="size-4" aria-hidden /> : <Clock className="size-4" aria-hidden />}
              {draft.timed ? (remaining < 0 ? `+${clock(remaining)}` : clock(remaining)) : clock(elapsed)}
            </span>
            <Button size="sm" icon={Flag} onClick={() => setConfirm('submit')} className="max-sm:hidden">
              Abgeben
            </Button>
          </div>
        }
        progress={
          <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
            {exam.tasks.map((t, i) => {
              const a = answered(t);
              const active = i === draft.task;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goTask(i)}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'border-primary bg-primary-soft text-primary-ink'
                      : 'border-border bg-surface text-fg-muted hover:text-fg',
                  )}
                >
                  Aufgabe {i + 1}
                  <span
                    className={cn(
                      'tabular-nums',
                      a === t.subtasks.length ? 'text-success-ink' : active ? 'text-primary-ink' : 'text-fg-subtle',
                    )}
                  >
                    {a}/{t.subtasks.length}
                  </span>
                </button>
              );
            })}
          </div>
        }
      />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Ausgangssituation */}
        <Card className="mb-6 overflow-hidden">
          <button
            type="button"
            onClick={() => setScenarioOpen((o) => !o)}
            aria-expanded={scenarioOpen}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <span className="text-sm font-semibold">Ausgangssituation</span>
            <ChevronDown
              className={cn('size-4 text-fg-subtle transition-transform', scenarioOpen && 'rotate-180')}
              aria-hidden
            />
          </button>
          <AnimatePresence initial={false}>
            {scenarioOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <RichText text={exam.scenario} className="border-t border-border px-4 py-3 text-[15px]" />
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{task.title}</h1>
          <span className="text-sm text-fg-muted">{taskMax(task)} Punkte</span>
        </div>
        {task.intro && <RichText text={task.intro} className="mb-6 text-[15.5px]" />}

        <div className="space-y-5">
          {task.subtasks.map((s) => {
            const k = subKey(task, s);
            return (
              <Card key={k} className="p-4 sm:p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-sm font-semibold ring-1 ring-border">
                    {s.id})
                  </span>
                  <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-xs font-medium text-fg-muted">
                    {s.points} {s.points === 1 ? 'Punkt' : 'Punkte'}
                  </span>
                </div>
                <RichText text={s.prompt} className="text-[15.5px]" />
                <div className="mt-4">
                  {s.kind === 'zahl' ? (
                    <div className="space-y-3">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-medium text-fg-muted">Ergebnis</span>
                        <span className="flex h-12 max-w-xs items-center overflow-hidden rounded-xl border border-border-strong bg-surface focus-within:ring-2 focus-within:ring-ring">
                          <input
                            inputMode="decimal"
                            autoComplete="off"
                            value={draft.answers[k] ?? ''}
                            onChange={(e) => setAnswer(k, e.target.value)}
                            className="h-full min-w-0 flex-1 bg-transparent px-3 font-mono tabular-nums outline-none"
                          />
                          {s.unit && <span className="pr-3 text-sm text-fg-muted">{s.unit}</span>}
                        </span>
                      </label>
                      <AnswerArea
                        label="Rechenweg"
                        value={draft.answers[`${k}#weg`] ?? ''}
                        onChange={(v) => setAnswer(`${k}#weg`, v)}
                        rows={3}
                      />
                    </div>
                  ) : (
                    <AnswerArea label="Deine Antwort" value={draft.answers[k] ?? ''} onChange={(v) => setAnswer(k, v)} />
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            icon={ArrowLeft}
            disabled={draft.task === 0}
            onClick={() => goTask(draft.task - 1)}
          >
            Vorherige
          </Button>
          {draft.task < exam.tasks.length - 1 ? (
            <Button variant="secondary" iconRight={ArrowRight} onClick={() => goTask(draft.task + 1)}>
              Nächste Aufgabe
            </Button>
          ) : (
            <Button icon={Flag} onClick={() => setConfirm('submit')}>
              Abgeben
            </Button>
          )}
        </div>
        <div className="mt-10 border-t border-border pt-4 text-center">
          <button
            type="button"
            onClick={() => setConfirm('discard')}
            className="text-sm text-fg-muted underline-offset-2 hover:text-danger-ink hover:underline"
          >
            Probeklausur abbrechen und Antworten verwerfen
          </button>
        </div>
      </main>

      <div className="sticky bottom-0 border-t border-border bg-bg/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
        <Button icon={Flag} className="w-full" onClick={() => setConfirm('submit')}>
          Abgeben
        </Button>
      </div>

      <ConfirmDialog
        open={confirm === 'submit'}
        title="Probeklausur abgeben?"
        confirmLabel="Abgeben & bewerten"
        cancelLabel="Weiter bearbeiten"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null);
          onSubmit();
        }}
      >
        {totalAnswered < totalSubs
          ? `Du hast ${totalSubs - totalAnswered} von ${totalSubs} Teilaufgaben noch nicht bearbeitet. Danach kannst du nichts mehr ändern.`
          : 'Danach vergleichst du deine Antworten mit der Musterlösung und vergibst Punkte.'}
      </ConfirmDialog>
      <ConfirmDialog
        open={confirm === 'discard'}
        title="Probeklausur abbrechen?"
        tone="danger"
        confirmLabel="Verwerfen"
        cancelLabel="Zurück"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null);
          onDiscard();
        }}
      >
        Deine bisherigen Antworten werden gelöscht. Das kann nicht rückgängig gemacht werden.
      </ConfirmDialog>
    </div>
  );
}

function AnswerArea({
  label,
  value,
  onChange,
  rows = 5,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-fg-muted">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder="Stichpunkte reichen oft – achte auf den Operator."
        className="field-sizing-content min-h-24 w-full resize-y rounded-xl border border-border-strong bg-surface p-3 text-[15px] leading-relaxed placeholder:text-fg-subtle focus-visible:outline-2 focus-visible:outline-ring"
      />
    </label>
  );
}

/* ---------- Selbstbewertung ---------- */

function ExamReview({
  exam,
  draft,
  setDraft,
  onFinish,
}: {
  exam: MockExam;
  draft: Draft;
  setDraft: (d: Draft) => void;
  onFinish: () => void;
}) {
  const subs = exam.tasks.flatMap((t) => t.subtasks.map((s) => ({ t, s, k: subKey(t, s) })));
  const scored = subs.filter((x) => draft.scores[x.k] !== undefined).length;
  const points = subs.reduce((sum, x) => sum + (draft.scores[x.k] ?? 0), 0);
  const max = examMax(exam);
  const setScore = (k: string, v: number) => setDraft({ ...draft, scores: { ...draft.scores, [k]: v } });

  return (
    <div className="flex min-h-dvh flex-col">
      <FocusTopBar
        closeTo="/pruefung"
        title="Selbstbewertung"
        subtitle={`${scored} von ${subs.length} bewertet · ${formatPoints(points)} von ${max} Punkten`}
        progress={<ProgressBar value={scored / subs.length} size="sm" tone="primary" label="Bewertungsfortschritt" />}
      />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-8 rounded-2xl bg-primary-soft p-4 text-sm sm:p-5">
          <div className="flex items-center gap-2 font-semibold text-primary-ink">
            <ClipboardCheck className="size-4" aria-hidden />
            So bewertest du fair
          </div>
          <p className="mt-1.5">
            Lies die Musterlösung und die Bewertungshinweise. Vergib Punkte so, wie es ein Prüfer täte – eher streng als
            großzügig. Rechenergebnisse sind schon automatisch bewertet; für einen richtigen Rechenweg kannst du
            Teilpunkte geben.
          </p>
        </div>

        {exam.tasks.map((t, ti) => {
          const tPoints = t.subtasks.reduce((sum, s) => sum + (draft.scores[subKey(t, s)] ?? 0), 0);
          return (
            <section key={t.id} className="mb-10">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-semibold">{t.title}</h2>
                <span className="text-sm font-medium tabular-nums text-fg-muted">
                  {formatPoints(tPoints)} / {taskMax(t)} P.
                </span>
              </div>
              <div className="space-y-4">
                {t.subtasks.map((s) => {
                  const k = subKey(t, s);
                  const auto = autoScore(s, draft.answers[k]);
                  const answer = draft.answers[k] ?? '';
                  const weg = draft.answers[`${k}#weg`] ?? '';
                  return (
                    <Card key={k} className="overflow-hidden">
                      <details className="group border-b border-border">
                        <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 text-sm [&::-webkit-details-marker]:hidden">
                          <span className="font-semibold">
                            {ti + 1}
                            {s.id})
                          </span>
                          <span className="line-clamp-1 min-w-0 flex-1 text-fg-muted">
                            {s.prompt.replace(/\*\*/g, '').split('\n')[0]}
                          </span>
                          <ChevronDown className="size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <RichText text={s.prompt} className="px-4 pb-4 text-[15px]" />
                      </details>
                      <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
                        <div>
                          <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-fg-muted uppercase">
                            Deine Antwort
                            {auto !== undefined &&
                              (auto > 0 ? (
                                <span className="inline-flex items-center gap-1 normal-case text-success-ink">
                                  <CircleCheck className="size-3.5" aria-hidden /> Ergebnis richtig
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 normal-case text-danger-ink">
                                  <CircleX className="size-3.5" aria-hidden /> Ergebnis falsch
                                </span>
                              ))}
                          </div>
                          <div className="min-h-16 rounded-xl bg-surface-2 p-3 text-[14.5px] whitespace-pre-wrap">
                            {s.kind === 'zahl' ? (
                              <>
                                <div className="font-mono font-semibold">
                                  {answer.trim() ? `${answer} ${s.unit ?? ''}` : '–'}
                                </div>
                                {weg.trim() && <div className="mt-2 text-fg-muted">{weg}</div>}
                              </>
                            ) : answer.trim() ? (
                              answer
                            ) : (
                              <span className="text-fg-subtle">Keine Antwort</span>
                            )}
                          </div>
                        </div>
                        <div>
                          <div className="mb-1.5 text-xs font-semibold tracking-wide text-primary-ink uppercase">
                            Musterlösung
                          </div>
                          <RichText text={s.solution} className="text-[14.5px]" />
                          {s.grading && (
                            <p className="mt-3 rounded-lg bg-warning-soft px-3 py-2 text-xs text-warning-ink">
                              <strong>Bewertung:</strong> {s.grading}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-2/40 px-4 py-3">
                        <span className="text-sm font-medium">Deine Punkte</span>
                        <PointPicker value={draft.scores[k]} max={s.points} onChange={(v) => setScore(k, v)} />
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
      <div className="sticky bottom-0 z-20 border-t border-border bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="text-sm">
            <span className="font-semibold tabular-nums">{formatPoints(points)}</span>
            <span className="text-fg-muted"> / {max} Punkte</span>
            {scored < subs.length && (
              <span className="block text-xs text-fg-muted">Noch {subs.length - scored} offen</span>
            )}
          </div>
          <Button icon={Check} disabled={scored < subs.length} onClick={onFinish}>
            Bewertung abschließen
          </Button>
        </div>
      </div>
    </div>
  );
}

function PointPicker({ value, max, onChange }: { value?: number; max: number; onChange: (v: number) => void }) {
  if (max <= 10) {
    return (
      <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="Punkte">
        {Array.from({ length: max + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={value === i}
            onClick={() => onChange(i)}
            className={cn(
              'flex size-9 items-center justify-center rounded-lg border text-sm font-semibold tabular-nums transition-colors',
              value === i
                ? 'border-primary bg-primary text-primary-fg'
                : 'border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg',
            )}
          >
            {i}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min={0}
        max={max}
        step={0.5}
        value={value ?? ''}
        onChange={(e) => onChange(Math.max(0, Math.min(max, Number(e.target.value))))}
        className="h-10 w-20 rounded-lg border border-border-strong bg-surface px-3 text-right font-semibold tabular-nums"
        aria-label="Punkte"
      />
      <span className="text-sm text-fg-muted">von {max}</span>
    </div>
  );
}

/* ---------- Ergebnis ---------- */

function ExamResult({ exam, result, onRestart }: { exam: MockExam; result: Finished; onRestart: () => void }) {
  const g = gradeFor(result.points, result.max);
  const passed = g.grade <= 4;
  const minutes = Math.round(result.durationSec / 60);
  const weakest = useMemo(() => {
    let idx = 0;
    let worst = Infinity;
    exam.tasks.forEach((t, i) => {
      const r = result.perTask[i] / taskMax(t);
      if (r < worst) {
        worst = r;
        idx = i;
      }
    });
    return exam.tasks[idx];
  }, [exam, result]);

  return (
    <div className="min-h-dvh">
      <FocusTopBar closeTo="/pruefung" title={exam.title} subtitle="Ergebnis" />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
            className={cn(
              'flex size-24 flex-col items-center justify-center rounded-3xl',
              passed ? 'bg-success-soft text-success-ink' : 'bg-danger-soft text-danger-ink',
            )}
          >
            <Award className="size-6" aria-hidden />
            <span className="text-3xl leading-none font-bold">{g.grade}</span>
          </motion.div>
          <h1 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Note {g.grade} – {g.label}
          </h1>
          <p className="mt-2 text-fg-muted">
            {formatPoints(result.points)} von {result.max} Punkten ({g.percent} %) in {minutes} Minuten.
          </p>
        </div>

        <Card className="mt-8 space-y-4 p-5">
          {exam.tasks.map((t, i) => {
            const m = taskMax(t);
            return (
              <div key={t.id}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                  <span className="truncate font-medium">{t.title}</span>
                  <span className="shrink-0 tabular-nums text-fg-muted">
                    {formatPoints(result.perTask[i])} / {m}
                  </span>
                </div>
                <ProgressBar
                  value={result.perTask[i] / m}
                  tone={result.perTask[i] / m >= 0.67 ? 'success' : result.perTask[i] / m >= 0.5 ? 'warning' : 'part'}
                  label={t.title}
                />
              </div>
            );
          })}
        </Card>

        <div className="mt-6 flex gap-3 rounded-2xl border border-border bg-surface p-4 text-sm">
          <GradeChip grade={g.grade} />
          <p className="text-fg-muted">
            {passed
              ? `Bestanden-Niveau erreicht. Am meisten Luft nach oben hast du bei „${weakest.title.replace(/^Aufgabe \d+: /, '')}“ – genau dort lohnt sich die nächste Lerneinheit.`
              : `Noch nicht auf Bestehens-Niveau (ab 50 Punkten). Starte mit „${weakest.title.replace(/^Aufgabe \d+: /, '')}“ – dort holst du am schnellsten Punkte.`}
          </p>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
          <ButtonLink to="/pruefung" variant="secondary" size="lg">
            Zur Prüfungsübersicht
          </ButtonLink>
          <Button variant="primary" size="lg" icon={RotateCcw} onClick={onRestart}>
            Nochmal schreiben
          </Button>
        </div>
      </main>
    </div>
  );
}
