import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, CircleCheck, CircleX, Lightbulb } from 'lucide-react';
import type { Question } from '@/content/types';
import { FocusTopBar, Segments } from '@/components/FocusTopBar';
import { ProgressRing } from '@/components/ui';
import { RichText } from '@/components/RichText';
import { cn } from '@/lib/cn';
import { QuestionCard } from './QuestionCard';

export interface RunnerQuestion {
  key: string;
  question: Question;
  /** z. B. Unterthema bei gemischten Quizzen */
  context?: string;
  partClass?: string;
}

export interface RunnerResult {
  key: string;
  score: number;
  correct: boolean;
}

export interface RunnerSummary {
  results: RunnerResult[];
  /** 0 … 100 */
  percent: number;
  minutes: number;
}

/** Spielt eine Liste von Fragen nacheinander ab (Quiz, Fehlerheft, gemischtes Quiz). */
export function QuizRunner({
  questions,
  title,
  subtitle,
  closeTo,
  right,
  seed = 1,
  onFinish,
}: {
  questions: RunnerQuestion[];
  title: string;
  subtitle?: string;
  closeTo: string;
  right?: ReactNode;
  seed?: number;
  onFinish: (s: RunnerSummary) => void;
}) {
  const [i, setI] = useState(0);
  const [states, setStates] = useState<('right' | 'wrong' | 'open')[]>(() => questions.map(() => 'open'));
  const results = useRef<RunnerResult[]>([]);
  const start = useRef(Date.now());
  const q = questions[i];
  const n = questions.length;

  const finish = () => {
    const rs = results.current;
    const percent = Math.round((rs.reduce((sum, r) => sum + r.score, 0) / Math.max(1, n)) * 100);
    onFinish({ results: rs, percent, minutes: Math.max(1, Math.round((Date.now() - start.current) / 60000)) });
  };

  return (
    <div className={cn('flex min-h-dvh flex-col', q.partClass)}>
      <FocusTopBar
        closeTo={closeTo}
        title={title}
        subtitle={subtitle ?? `Frage ${i + 1} von ${n}`}
        right={right}
        progress={<Segments total={n} current={i} states={states} label="Frage" />}
      />
      <main id="inhalt" className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <motion.div
          key={q.key + i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <QuestionCard
            key={q.key + i}
            question={q.question}
            seed={seed * 31 + i}
            label={
              <span className="flex flex-wrap items-center gap-x-2">
                <span>
                  Frage {i + 1} von {n}
                </span>
                {q.context && <span className="text-part-ink">· {q.context}</span>}
              </span>
            }
            onResult={(r) => {
              const correct = r.score >= 0.999;
              results.current = [...results.current.filter((x) => x.key !== q.key), { key: q.key, score: r.score, correct }];
              setStates((st) => st.map((s, j) => (j === i ? (correct ? 'right' : 'wrong') : s)));
            }}
            onNext={() => {
              if (i < n - 1) {
                setI(i + 1);
                window.scrollTo({ top: 0 });
              } else finish();
            }}
            nextLabel={i < n - 1 ? 'Nächste Frage' : 'Zur Auswertung'}
          />
        </motion.div>
      </main>
    </div>
  );
}

/** Auswertung mit Ring, Bestehensgrenze und aufklappbaren Erklärungen */
export function QuizResults({
  summary,
  questions,
  passPercent,
  title,
  text,
  actions,
}: {
  summary: RunnerSummary;
  questions: RunnerQuestion[];
  passPercent?: number;
  title: string;
  text: ReactNode;
  actions: ReactNode;
}) {
  const passed = passPercent === undefined || summary.percent >= passPercent;
  const byKey = new Map(summary.results.map((r) => [r.key, r]));
  const right = summary.results.filter((r) => r.correct).length;
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col items-center text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <ProgressRing
            value={summary.percent / 100}
            size={132}
            stroke={11}
            tone={passed ? 'success' : 'part'}
            label={`${summary.percent} Prozent`}
          >
            <div>
              <div className="text-3xl font-bold tabular-nums">{summary.percent} %</div>
              <div className="text-xs text-fg-muted">
                {right} von {questions.length} richtig
              </div>
            </div>
          </ProgressRing>
        </motion.div>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-md text-fg-muted">{text}</p>
        {passPercent !== undefined && (
          <div className="mt-3 text-xs text-fg-subtle">Bestanden ab {passPercent} %</div>
        )}
        <div className="mt-7 flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-center">{actions}</div>
      </div>

      <h2 className="mt-12 mb-3 text-sm font-semibold text-fg-muted">Deine Antworten</h2>
      <ol className="space-y-2">
        {questions.map((q, i) => {
          const r = byKey.get(q.key);
          const ok = r?.correct;
          const partial = r && !r.correct && r.score > 0;
          return (
            <li key={q.key + i}>
              <details className="group card overflow-hidden">
                <summary className="flex cursor-pointer list-none items-start gap-3 p-3.5 [&::-webkit-details-marker]:hidden">
                  {ok ? (
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-success-ink" aria-label="richtig" />
                  ) : partial ? (
                    <Lightbulb className="mt-0.5 size-5 shrink-0 text-warning-ink" aria-label="teilweise richtig" />
                  ) : (
                    <CircleX className="mt-0.5 size-5 shrink-0 text-danger-ink" aria-label="falsch" />
                  )}
                  <div className="min-w-0 flex-1 text-sm">
                    <RichText text={q.question.prompt} className="line-clamp-2 font-medium" />
                    {q.context && <div className="mt-0.5 text-xs text-fg-muted">{q.context}</div>}
                  </div>
                  <ChevronDown
                    className="mt-0.5 size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-border bg-surface-2/50 px-4 py-3 text-sm">
                  <SolutionText q={q.question} />
                  {q.question.explanation && <RichText text={q.question.explanation} className="mt-2 text-fg-muted" />}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Kurze Lösungsangabe je Fragetyp */
function SolutionText({ q }: { q: Question }) {
  let text = '';
  switch (q.type) {
    case 'single':
      text = `Richtig: ${q.options[q.answer]}`;
      break;
    case 'multi':
      text = `Richtig: ${q.answer.map((a) => q.options[a]).join(' · ')}`;
      break;
    case 'wahr-falsch':
      text = `Richtig: ${q.answer ? 'Wahr' : 'Falsch'}`;
      break;
    case 'zahl':
      text = `Richtig: ${q.answer.toLocaleString('de-DE', { maximumFractionDigits: 4 })}${q.unit ? ` ${q.unit}` : ''}`;
      break;
    case 'reihenfolge':
      text = `Reihenfolge: ${q.items.join(' → ')}`;
      break;
    case 'zuordnung':
      text = q.pairs.map((p) => `${p.left} → ${p.right}`).join('\n');
      break;
    case 'freitext':
      text = q.modelAnswer;
      break;
  }
  return <RichText text={text} className="font-medium" />;
}
