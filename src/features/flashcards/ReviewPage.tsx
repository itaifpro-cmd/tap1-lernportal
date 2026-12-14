import { useMemo, useState } from 'react';
import { getCard, getSubtopic } from '@/content';
import { FocusTopBar } from '@/components/FocusTopBar';
import { ButtonLink, EmptyState, ProgressBar } from '@/components/ui';
import { Illustration } from '@/illustrations/Illustration';
import { useProgress } from '@/stores/progress';
import { dueCardKeys } from '@/lib/progress';
import { fmt, todayISO } from '@/lib/dates';
import { UnitComplete } from '@/features/learn/UnitComplete';
import { CardSession, RatingSummary, type SessionCard, type SessionStats } from './CardSession';

const SESSION_MAX = 40;

/** Wiederholung aller fälligen Karten über alle Themen (gemischt = Interleaving) */
export function ReviewPage() {
  const [result, setResult] = useState<SessionStats | null>(null);
  const [done, setDone] = useState(0);

  const { cards, totalDue } = useMemo(() => {
    const p = useProgress.getState();
    const today = todayISO();
    const keys = dueCardKeys(p, today).sort((a, b) => (p.cards[a].due < p.cards[b].due ? -1 : 1));
    const list: SessionCard[] = [];
    for (const key of keys) {
      const c = getCard(key);
      const e = c && getSubtopic(c.subtopicId);
      if (!c || !e) continue;
      list.push({ key, card: c.card, context: e.subtopic.title, partClass: `part-${e.part.number}` });
    }
    return { cards: list.slice(0, SESSION_MAX), totalDue: list.length };
  }, []);

  const nextDue = useMemo(() => {
    const p = useProgress.getState();
    const today = todayISO();
    const dues = Object.values(p.cards)
      .filter((c) => c.box >= 1 && c.due > today)
      .map((c) => c.due)
      .sort();
    return dues[0];
  }, [result]);

  if (result) {
    const more = totalDue - cards.length;
    return (
      <div className="min-h-dvh">
        <FocusTopBar closeTo="/ueben" title="Wiederholung" subtitle="Abgeschlossen" />
        <UnitComplete
          art="wiederholen"
          title="Wiederholung erledigt!"
          text={
            more > 0
              ? `Noch ${more} fällige Karten übrig – mach gern eine zweite Runde.`
              : 'Alle fälligen Karten sind wiederholt. Genau so funktioniert Spaced Repetition.'
          }
          next={more > 0 ? { href: '/ueben/wiederholen', label: 'Nächste Runde' } : { href: '/ueben', label: 'Zum Üben' }}
          back={more > 0 ? { href: '/ueben', label: 'Zum Üben' } : { href: '/', label: 'Zur Startseite' }}
        >
          <RatingSummary stats={result} />
        </UnitComplete>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="min-h-dvh">
        <FocusTopBar closeTo="/ueben" title="Wiederholung" />
        <EmptyState
          art={<Illustration name="pause" backdrop className="size-40" />}
          title="Nichts fällig – sehr gut!"
          text={
            nextDue
              ? `Die nächsten Karten sind am ${fmt(nextDue, 'EEEE, d. MMMM')} wieder dran.`
              : 'Sobald du Lernkarten gelernt hast, erscheinen sie hier zur Wiederholung.'
          }
          action={<ButtonLink to="/lernen">Weiterlernen</ButtonLink>}
          className="py-24"
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <FocusTopBar
        closeTo="/ueben"
        title="Wiederholung"
        subtitle={`${done} von ${cards.length} wiederholt${totalDue > cards.length ? ` · ${totalDue} fällig` : ''}`}
        progress={<ProgressBar value={done / cards.length} size="sm" tone="primary" label="Fortschritt der Wiederholung" />}
      />
      <main id="inhalt" className="flex-1 px-4 py-6 sm:py-10">
        <CardSession
          cards={cards}
          onProgress={(d) => setDone(d)}
          onFinish={(st) => {
            setResult(st);
            window.scrollTo({ top: 0 });
          }}
        />
      </main>
    </div>
  );
}
