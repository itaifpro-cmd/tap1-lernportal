import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, CircleCheck, CircleX, Lightbulb, RotateCcw, Shuffle } from 'lucide-react';
import { Button, ButtonLink, Kbd, ProgressRing, inputCls } from '@/components/ui';
import { FocusTopBar, Segments } from '@/components/FocusTopBar';
import { renderInline } from '@/components/RichText';
import { celebrate } from '@/components/Confetti';
import { useProgress } from '@/stores/progress';
import { getTrainer, trainerRound, type TrainerInfo, type TrainerTask } from '@/lib/trainers';
import { cn } from '@/lib/cn';
import { NotFound } from '@/features/info/NotFound';

const ROUND = 10;

export function TrainerPage() {
  const { trainerId } = useParams();
  const trainer = getTrainer(trainerId);
  if (!trainer) return <NotFound />;
  return <Trainer key={trainer.id} trainer={trainer} />;
}

type Result = 'right' | 'wrong' | 'open';

function Trainer({ trainer }: { trainer: TrainerInfo }) {
  const recordTrainer = useProgress((s) => s.recordTrainer);
  const best = useProgress((s) => s.trainers[trainer.id]?.best);
  const [seed, setSeed] = useState(() => Date.now() % 100000);
  const tasks = useMemo(() => trainerRound(trainer, seed, ROUND), [trainer, seed]);
  const [i, setI] = useState(0);
  const [results, setResults] = useState<Result[]>(() => tasks.map(() => 'open'));
  const [done, setDone] = useState(false);
  const start = useRef(Date.now());

  const restart = () => {
    setSeed((s) => s + 7919);
    setI(0);
    setResults(Array.from({ length: ROUND }, () => 'open'));
    setDone(false);
    start.current = Date.now();
    window.scrollTo({ top: 0 });
  };

  const finish = (final: Result[]) => {
    const right = final.filter((r) => r === 'right').length;
    const percent = Math.round((right / ROUND) * 100);
    recordTrainer(trainer.id, percent, Math.max(1, Math.round((Date.now() - start.current) / 60000)));
    if (percent >= 80) celebrate();
    setDone(true);
  };

  if (done) {
    const right = results.filter((r) => r === 'right').length;
    const percent = Math.round((right / ROUND) * 100);
    return (
      <div className="min-h-dvh">
        <FocusTopBar closeTo="/ueben" title={trainer.title} subtitle="Auswertung" />
        <main className="mx-auto flex max-w-md flex-col items-center px-4 py-14 text-center">
          <ProgressRing value={percent / 100} size={132} stroke={11} tone={percent >= 80 ? 'success' : 'primary'} label={`${percent} Prozent`}>
            <div>
              <div className="text-3xl font-bold tabular-nums">{percent} %</div>
              <div className="text-xs text-fg-muted">
                {right} von {ROUND} richtig
              </div>
            </div>
          </ProgressRing>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">
            {percent === 100 ? 'Fehlerfrei!' : percent >= 80 ? 'Sehr gut!' : percent >= 50 ? 'Gute Übung!' : 'Dranbleiben!'}
          </h1>
          <p className="mt-2 text-fg-muted">
            {percent >= 80
              ? 'Rechenaufgaben bringen in der Prüfung sichere Punkte. Eine Runde pro Woche hält das frisch.'
              : 'Schau dir bei Fehlern den Rechenweg genau an – und dann gleich noch eine Runde. Jede Runde hat neue Zahlen.'}
          </p>
          {best !== undefined && <p className="mt-2 text-sm text-fg-subtle">Dein Bestwert: {Math.max(best, percent)} %</p>}
          <div className="mt-7 flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-center">
            <ButtonLink to="/ueben" variant="secondary" size="lg">
              Zurück zum Üben
            </ButtonLink>
            <Button variant="primary" size="lg" icon={Shuffle} onClick={restart}>
              Neue Runde
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <FocusTopBar
        closeTo="/ueben"
        title={trainer.title}
        subtitle={`Aufgabe ${i + 1} von ${ROUND}`}
        right={
          <Button variant="ghost" size="sm" icon={RotateCcw} onClick={restart} className="max-sm:hidden">
            Neue Zahlen
          </Button>
        }
        progress={<Segments total={ROUND} current={i} states={results} label="Aufgabe" />}
      />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${seed}-${i}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
          >
            <TaskView
              task={tasks[i]}
              last={i === ROUND - 1}
              onResult={(ok) => setResults((r) => r.map((x, j) => (j === i ? (ok ? 'right' : 'wrong') : x)))}
              onNext={() => {
                if (i < ROUND - 1) setI(i + 1);
                else finish(results);
              }}
            />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function TaskView({
  task,
  last,
  onResult,
  onNext,
}: {
  task: TrainerTask;
  last: boolean;
  onResult: (ok: boolean) => void;
  onNext: () => void;
}) {
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState<null | boolean>(null);
  const [hint, setHint] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const mono = /bin|hex|ip|adresse|maske|broadcast|host/i.test(task.kind) && task.inputMode !== 'numeric';

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (checked !== null) nextRef.current?.focus({ preventScroll: true });
  }, [checked]);

  const submit = () => {
    if (checked !== null) return onNext();
    if (!value.trim()) return;
    const ok = task.check(value);
    setChecked(ok);
    setShowSteps(!ok);
    onResult(ok);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="text-sm font-semibold text-primary-ink">{task.kind}</div>
      <h1 className="mt-2 text-xl leading-snug font-semibold text-balance sm:text-2xl">{renderInline(task.prompt)}</h1>

      <div className="mt-6 flex items-center gap-3">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            className={cn(
              inputCls,
              'h-14 text-lg',
              mono && 'font-mono tracking-wide',
              task.unit && 'pr-16',
              checked === true && 'border-success focus:border-success focus:ring-success/25',
              checked === false && 'border-danger focus:border-danger focus:ring-danger/25',
            )}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            readOnly={checked !== null}
            inputMode={task.inputMode}
            placeholder={task.placeholder ?? 'Deine Antwort'}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-label="Deine Antwort"
            aria-invalid={checked === false}
          />
          {task.unit && <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-fg-muted">{task.unit}</span>}
        </div>
      </div>

      {checked === null && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {task.hint ? (
            <Button type="button" variant="ghost" size="sm" icon={Lightbulb} onClick={() => setHint((h) => !h)} aria-expanded={hint}>
              {hint ? 'Tipp ausblenden' : 'Tipp'}
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" variant="primary" icon={Check} disabled={!value.trim()} className="min-w-32">
            Prüfen
          </Button>
        </div>
      )}
      <AnimatePresence>
        {hint && checked === null && task.hint && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 overflow-hidden rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-ink"
          >
            {task.hint}
          </motion.p>
        )}
      </AnimatePresence>

      {checked !== null && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 space-y-4" aria-live="polite">
          <div className={cn('flex gap-3 rounded-xl p-4', checked ? 'bg-success-soft text-success-ink' : 'bg-danger-soft text-danger-ink')}>
            {checked ? <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden /> : <CircleX className="mt-0.5 size-5 shrink-0" aria-hidden />}
            <div className="text-sm">
              <div className="font-semibold">{checked ? 'Richtig!' : 'Nicht ganz.'}</div>
              <div className="mt-0.5">
                Lösung: <span className="font-mono font-semibold">{task.answer}</span>
                {task.unit ? ` ${task.unit}` : ''}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold"
              onClick={() => setShowSteps((s) => !s)}
              aria-expanded={showSteps}
            >
              Rechenweg
              <span className="text-xs font-normal text-fg-muted">{showSteps ? 'ausblenden' : 'anzeigen'}</span>
            </button>
            {showSteps && (
              <ol className="space-y-2 border-t border-border px-4 py-3 text-sm">
                {task.steps.map((s, k) => (
                  <li key={k} className="flex gap-3">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary-ink tabular-nums">
                      {k + 1}
                    </span>
                    <span className="font-mono text-[13px] leading-5">{s}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {checked === false ? (
              <button
                type="button"
                className="text-sm text-fg-muted underline-offset-2 hover:text-fg hover:underline"
                onClick={() => {
                  setChecked(true);
                  onResult(true);
                }}
              >
                Ich hatte es richtig (anderes Format)
              </button>
            ) : (
              <span className="hidden items-center gap-1.5 text-xs text-fg-subtle sm:flex">
                <Kbd>Enter</Kbd> weiter
              </span>
            )}
            <Button ref={nextRef} type="submit" variant="primary" iconRight={ArrowRight} className="min-w-32">
              {last ? 'Auswertung' : 'Weiter'}
            </Button>
          </div>
        </motion.div>
      )}
    </form>
  );
}
