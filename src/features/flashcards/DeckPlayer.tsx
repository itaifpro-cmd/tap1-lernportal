import { useEffect, useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import { cardKey, topicHref, unitHref, type SubtopicEntry } from '@/content';
import { FocusTopBar } from '@/components/FocusTopBar';
import { ProgressBar, StatusBadge } from '@/components/ui';
import { useProgress } from '@/stores/progress';
import { isDue, isLearned } from '@/lib/srs';
import { todayISO } from '@/lib/dates';
import { shuffle } from '@/lib/quiz';
import { cn } from '@/lib/cn';
import { MissingUnit } from '@/features/learn/MissingUnit';
import { UnitComplete } from '@/features/learn/UnitComplete';
import { nextAfter, partClass, useSubtopicRoute } from '@/features/learn/unitRoute';
import { CardSession, RatingSummary, type SessionCard, type SessionStats } from './CardSession';

export function DeckPlayer() {
  const entry = useSubtopicRoute();
  if (!entry || !entry.subtopic.cards?.length) return <MissingUnit entry={entry} what="Die Lernkarten" />;
  return <Deck key={entry.subtopic.id} entry={entry} />;
}

function Deck({ entry }: { entry: SubtopicEntry }) {
  const s = entry.subtopic;
  const completeDeck = useProgress((st) => st.completeDeck);
  const setLast = useProgress((st) => st.setLast);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(0);
  const [result, setResult] = useState<SessionStats | null>(null);

  const cards = useMemo<SessionCard[]>(() => {
    const p = useProgress.getState();
    const all = (s.cards ?? []).map((card) => ({ key: cardKey(s.id, card.id), card }));
    if (!p.decks[s.id]?.completedAt && round === 0) return all;
    // Wiederholung: fällige und ungelernte zuerst, Rest gemischt
    const today = todayISO();
    const first = all.filter((c) => !isLearned(p.cards[c.key]) || isDue(p.cards[c.key], today));
    const rest = shuffle(all.filter((c) => !first.includes(c)));
    return [...first, ...rest];
  }, [s, round]);

  useEffect(() => {
    setLast({ href: unitHref(entry, 'karten'), title: s.title, subtitle: `Lernkarten · ${entry.topic.title}` });
  }, [entry, s.title, setLast]);

  if (result) {
    const nx = nextAfter(entry, 'karten');
    const strong = result.gut >= result.schwer + result.nochmal;
    return (
      <div className={cn('min-h-dvh', partClass(entry))}>
        <FocusTopBar closeTo={topicHref(entry)} title={s.title} subtitle="Lernkarten abgeschlossen" />
        <UnitComplete
          icon={Layers}
          title={strong ? 'Karten sitzen!' : 'Runde geschafft!'}
          text={
            <>
              Du hast {result.cards} Karten durchgearbeitet. Sie kommen automatisch wieder, kurz bevor du sie vergessen
              würdest.
            </>
          }
          next={{ href: nx.href, label: nx.label }}
          back={nx.isTopic ? undefined : { href: topicHref(entry), label: 'Zum Thema' }}
          extra={
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setDone(0);
                setRound((r) => r + 1);
              }}
              className="inline-flex h-12 items-center justify-center rounded-xl px-5 text-base font-medium text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              Nochmal üben
            </button>
          }
        >
          <RatingSummary stats={result} />
        </UnitComplete>
      </div>
    );
  }

  return (
    <div className={cn('flex min-h-dvh flex-col', partClass(entry))}>
      <FocusTopBar
        closeTo={topicHref(entry)}
        title={s.title}
        subtitle={`Lernkarten · ${done} von ${cards.length} sicher`}
        right={<StatusBadge status={s.status} className="max-sm:hidden" />}
        progress={<ProgressBar value={done / cards.length} size="sm" label="Fortschritt der Lernkarten" />}
      />
      <main id="inhalt" className="flex-1 px-4 py-6 sm:py-10">
        <CardSession
          key={round}
          cards={cards}
          onProgress={(d) => setDone(d)}
          onFinish={(st) => {
            completeDeck(s.id, st.minutes);
            setResult(st);
            window.scrollTo({ top: 0 });
          }}
        />
      </main>
    </div>
  );
}
