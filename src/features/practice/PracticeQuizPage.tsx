import { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { RotateCcw } from 'lucide-react';
import { ALL_QUESTIONS, getQuestion, getSubtopic } from '@/content';
import { Button, ButtonLink, EmptyState } from '@/components/ui';
import { FocusTopBar } from '@/components/FocusTopBar';
import { Illustration } from '@/illustrations/Illustration';
import { celebrate } from '@/components/Confetti';
import { useProgress } from '@/stores/progress';
import { shuffle } from '@/lib/quiz';
import { NotFound } from '@/features/info/NotFound';
import { QuizResults, QuizRunner, type RunnerQuestion, type RunnerSummary } from '@/features/quiz/QuizRunner';

const MAX_MISTAKES = 15;

function toRunner(key: string): RunnerQuestion | null {
  const q = getQuestion(key);
  if (!q) return null;
  const e = getSubtopic(q.subtopicId);
  return {
    key,
    question: q.question,
    context: e ? `Teil ${e.part.number} · ${e.subtopic.title}` : undefined,
    partClass: e ? `part-${e.part.number}` : undefined,
  };
}

/** Teile aus ?teile=1,3 lesen (Standard: alle) */
function parseParts(v: string | null): number[] {
  const parts = (v ?? '')
    .split(',')
    .map(Number)
    .filter((n) => n >= 1 && n <= 3);
  return parts.length ? [...new Set(parts)].sort() : [1, 2, 3];
}

export function PracticeQuizPage() {
  const { mode } = useParams();
  if (mode !== 'fehler' && mode !== 'mix') return <NotFound />;
  return <PracticeQuiz key={mode} mode={mode} />;
}

function PracticeQuiz({ mode }: { mode: 'fehler' | 'mix' }) {
  const [params] = useSearchParams();
  const mistakes = useProgress((s) => s.mistakes);
  const recordPractice = useProgress((s) => s.recordPractice);
  const [round, setRound] = useState(0);
  const [summary, setSummary] = useState<RunnerSummary | null>(null);
  // Fehlerliste beim Start einfrieren, damit sie sich während der Runde nicht verändert
  const [frozenMistakes, setFrozen] = useState(() => mistakes);
  const parts = parseParts(params.get('teile'));
  const count = Math.min(30, Math.max(5, Number(params.get('n')) || 10));

  const questions = useMemo<RunnerQuestion[]>(() => {
    if (mode === 'fehler') {
      const keys = Object.entries(frozenMistakes)
        .sort((a, b) => b[1].count - a[1].count || (a[1].lastAt < b[1].lastAt ? -1 : 1))
        .map(([k]) => k)
        .slice(0, MAX_MISTAKES);
      return shuffle(keys, round * 31 + 7)
        .map(toRunner)
        .filter((q): q is RunnerQuestion => !!q);
    }
    const pool = ALL_QUESTIONS.filter((q) => parts.includes(getSubtopic(q.subtopicId)?.part.number ?? 0));
    return shuffle(pool, Date.now() % 100000 + round)
      .slice(0, count)
      .map((q) => toRunner(q.key))
      .filter((q): q is RunnerQuestion => !!q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, frozenMistakes, round, parts.join(','), count]);

  const title = mode === 'fehler' ? 'Fehlerheft' : 'Gemischtes Quiz';
  const subtitle = mode === 'fehler' ? 'Zweimal hintereinander richtig – dann ist die Frage raus' : `Teil ${parts.join(', ')} · bunt gemischt`;

  if (questions.length === 0)
    return (
      <div className="min-h-dvh">
        <FocusTopBar closeTo="/ueben" title={title} />
        <EmptyState
          className="py-20"
          art={<Illustration name={mode === 'fehler' ? 'pause' : 'baustelle'} backdrop className="size-40" />}
          title={mode === 'fehler' ? 'Dein Fehlerheft ist leer' : 'Noch keine Fragen vorhanden'}
          text={
            mode === 'fehler'
              ? 'Falsch beantwortete Quizfragen landen automatisch hier. Gerade gibt es nichts aufzuholen – stark!'
              : 'Für die gewählten Teile gibt es noch keine Quizfragen. Sobald Inhalte da sind, kannst du hier mischen.'
          }
          action={
            <ButtonLink to="/ueben" variant="secondary">
              Zurück zum Üben
            </ButtonLink>
          }
        />
      </div>
    );

  if (summary) {
    const again = () => {
      setSummary(null);
      setFrozen(useProgress.getState().mistakes);
      setRound((r) => r + 1);
      window.scrollTo({ top: 0 });
    };
    const left = Object.keys(useProgress.getState().mistakes).length;
    return (
      <div className="min-h-dvh">
        <FocusTopBar closeTo="/ueben" title={title} subtitle="Auswertung" />
        <QuizResults
          summary={summary}
          questions={questions}
          title={summary.percent >= 80 ? 'Stark gemacht!' : summary.percent >= 50 ? 'Gute Runde!' : 'Weiter üben lohnt sich'}
          text={
            mode === 'fehler'
              ? left === 0
                ? 'Dein Fehlerheft ist jetzt leer. Richtig gut!'
                : `Noch ${left} ${left === 1 ? 'Frage' : 'Fragen'} im Fehlerheft. Was du zweimal hintereinander richtig hast, fliegt raus.`
              : 'Gemischtes Üben ist anstrengender als Thema für Thema – genau deshalb bleibt mehr hängen.'
          }
          actions={
            <>
              <ButtonLink to="/ueben" variant="secondary" size="lg">
                Zurück zum Üben
              </ButtonLink>
              {(mode === 'mix' || left > 0) && (
                <Button variant="primary" size="lg" icon={RotateCcw} onClick={again}>
                  {mode === 'fehler' ? 'Weiter mit dem Fehlerheft' : 'Neue Mischung'}
                </Button>
              )}
            </>
          }
        />
      </div>
    );
  }

  return (
    <QuizRunner
      key={round}
      questions={questions}
      title={title}
      subtitle={subtitle}
      closeTo="/ueben"
      seed={round + 1}
      onFinish={(s) => {
        recordPractice(
          s.results.map((r) => ({ key: r.key, correct: r.correct })),
          s.minutes,
        );
        if (s.percent >= 80) celebrate();
        setSummary(s);
        window.scrollTo({ top: 0 });
      }}
    />
  );
}
