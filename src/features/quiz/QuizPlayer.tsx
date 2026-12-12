import { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { questionKey, topicHref, unitHref, type SubtopicEntry } from '@/content';
import { DEFAULT_PASS_PERCENT } from '@/config/exam';
import { Button, ButtonLink, StatusBadge } from '@/components/ui';
import { FocusTopBar } from '@/components/FocusTopBar';
import { celebrate } from '@/components/Confetti';
import { useProgress } from '@/stores/progress';
import { shuffle } from '@/lib/quiz';
import { cn } from '@/lib/cn';
import { MissingUnit } from '@/features/learn/MissingUnit';
import { nextAfter, partClass, useSubtopicRoute } from '@/features/learn/unitRoute';
import { QuizResults, QuizRunner, type RunnerQuestion, type RunnerSummary } from './QuizRunner';

export function QuizPlayer() {
  const entry = useSubtopicRoute();
  if (!entry || !entry.subtopic.quiz?.questions.length) return <MissingUnit entry={entry} what="Das Quiz" />;
  return <Quiz key={entry.subtopic.id} entry={entry} />;
}

function Quiz({ entry }: { entry: SubtopicEntry }) {
  const s = entry.subtopic;
  const pass = s.quiz?.passPercent ?? DEFAULT_PASS_PERCENT;
  const recordQuiz = useProgress((st) => st.recordQuiz);
  const setLast = useProgress((st) => st.setLast);
  const [attempt, setAttempt] = useState(0);
  const [summary, setSummary] = useState<RunnerSummary | null>(null);
  const [firstPass, setFirstPass] = useState(false);

  const questions = useMemo<RunnerQuestion[]>(() => {
    const pc = partClass(entry);
    const list = (s.quiz?.questions ?? []).map((question) => ({
      key: questionKey(s.id, question.id),
      question,
      partClass: pc,
    }));
    // Erster Versuch in Lern-Reihenfolge, Wiederholungen gemischt
    return attempt === 0 ? list : shuffle(list, attempt * 97 + 13);
  }, [s, attempt, entry]);

  useEffect(() => {
    setLast({ href: unitHref(entry, 'quiz'), title: s.title, subtitle: `Quiz · ${entry.topic.title}` });
  }, [entry, s.title, setLast]);

  if (summary) {
    const passed = summary.percent >= pass;
    const nx = nextAfter(entry, 'quiz');
    const retry = (
      <Button
        variant={passed ? 'ghost' : 'part'}
        size="lg"
        icon={RotateCcw}
        onClick={() => {
          setSummary(null);
          setAttempt((a) => a + 1);
          window.scrollTo({ top: 0 });
        }}
      >
        Nochmal versuchen
      </Button>
    );
    return (
      <div className={cn('min-h-dvh', partClass(entry))}>
        <FocusTopBar closeTo={topicHref(entry)} title={s.title} subtitle="Quiz-Auswertung" />
        <QuizResults
          summary={summary}
          questions={questions}
          passPercent={pass}
          title={passed ? (firstPass ? 'Bestanden – Unterthema geschafft!' : 'Bestanden!') : 'Noch nicht ganz'}
          text={
            passed
              ? 'Sehr gut. Falsche Antworten landen im Fehlerheft und kommen beim Üben wieder.'
              : `Dir fehlen noch ${pass - summary.percent} Prozentpunkte. Lies dir die Erklärungen unten durch und versuch es dann nochmal – Fehler gehören zum Lernen dazu.`
          }
          actions={
            passed ? (
              <>
                <ButtonLink to={topicHref(entry)} variant="secondary" size="lg">
                  Zum Thema
                </ButtonLink>
                {retry}
                {!nx.isTopic && (
                  <ButtonLink to={nx.href} variant="part" size="lg">
                    {nx.label}
                  </ButtonLink>
                )}
              </>
            ) : (
              <>
                <ButtonLink to={unitHref(entry, 'lektion')} variant="secondary" size="lg">
                  Lektion wiederholen
                </ButtonLink>
                {retry}
              </>
            )
          }
        />
      </div>
    );
  }

  return (
    <QuizRunner
      key={attempt}
      questions={questions}
      seed={attempt + 1}
      title={s.title}
      closeTo={topicHref(entry)}
      right={<StatusBadge status={s.status} className="max-sm:hidden" />}
      onFinish={(sum) => {
        const before = useProgress.getState().quizzes[s.id]?.passedAt;
        recordQuiz(
          s.id,
          sum.percent,
          pass,
          sum.results.map((r) => ({ key: r.key, correct: r.correct })),
          sum.minutes,
        );
        const nowPassed = sum.percent >= pass;
        setFirstPass(nowPassed && !before);
        if (nowPassed) celebrate();
        setSummary(sum);
        window.scrollTo({ top: 0 });
      }}
    />
  );
}
