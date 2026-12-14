import { useParams } from 'react-router';
import { motion } from 'motion/react';
import { Check, ChevronDown, Clock, Hourglass, PartyPopper, Target } from 'lucide-react';
import { getPart, getTopic, type SubtopicEntry } from '@/content';
import { lernfelderOf } from '@/content/lernfelder';
import { unitsOf } from '@/content/units';
import { Card, ProgressRing, StatusBadge } from '@/components/ui';
import { Illustration } from '@/illustrations/Illustration';
import { topicIllustration } from '@/illustrations/registry';
import { useProgress } from '@/stores/progress';
import { subtopicState, topicProgress, unitFraction } from '@/lib/progress';
import { cn } from '@/lib/cn';
import { NotFound } from '@/features/info/NotFound';
import { Breadcrumbs, LernfeldBadges, RelevanceBadge } from './shared';
import { UnitTile } from './unitTile';
import { MediaList } from './MediaList';
import { KannRow, KannZaehler } from './kann';
import { zieleOf, zielKey } from '@/lib/kann';

export function TopicPage() {
  const { partId, topicId } = useParams();
  const part = getPart(partId);
  const tEntry = getTopic(topicId);
  const progress = useProgress();
  if (!part || !tEntry || tEntry.part.id !== part.id) return <NotFound />;
  const { topic } = tEntry;
  const agg = topicProgress(progress, topic);
  const complete = agg.totalUnits > 0 && agg.doneUnits === agg.totalUnits;
  const topicIndex = part.topics.findIndex((t) => t.id === topic.id);

  // Empfehlung: erste offene, verfügbare Einheit
  let nextKey: string | undefined;
  for (const s of topic.subtopics) {
    const u = unitsOf(s).find((x) => x.available && unitFraction(progress, s, x.kind) < 1);
    if (u) {
      nextKey = `${s.id}:${u.kind}`;
      break;
    }
  }

  return (
    <div className={`part-${part.number}`}>
      <Breadcrumbs
        items={[
          { label: 'Lernen', to: '/lernen' },
          { label: `Teil ${part.number}`, to: `/lernen/${part.id}` },
          { label: topic.title },
        ]}
      />

      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <Illustration name={topicIllustration(topic)} backdrop className="-my-3 size-24 shrink-0 sm:size-32" />
          <div className="min-w-0">
            <div className="text-sm font-medium text-part-ink">
              Teil {part.number} · Thema {topicIndex + 1} von {part.topics.length}
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{topic.title}</h1>
            <p className="mt-2 max-w-2xl text-fg-muted">{topic.summary}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:flex-col sm:items-end">
          <ProgressRing value={agg.fraction} size={72} stroke={7} tone={complete ? 'success' : 'part'} label="Themenfortschritt">
            <span className="text-sm font-semibold tabular-nums">{Math.round(agg.fraction * 100)} %</span>
          </ProgressRing>
          <span className="text-sm whitespace-nowrap text-fg-muted">
            {agg.doneUnits}/{agg.totalUnits} Einheiten
          </span>
        </div>
      </header>

      {complete && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-3 rounded-2xl border border-success/30 bg-success-soft p-4 text-success-ink"
        >
          <PartyPopper className="size-5 shrink-0" aria-hidden />
          <div className="text-sm">
            <span className="font-semibold">Thema abgeschlossen!</span> Die Lernkarten tauchen ab jetzt in deiner
            Wiederholung auf, damit nichts verloren geht.
          </div>
        </motion.div>
      )}

      <ol className="relative">
        {topic.subtopics.map((s, i) => {
          const entry: SubtopicEntry = {
            part,
            topic,
            subtopic: s,
            indexInTopic: i,
            order: 0,
          };
          const state = subtopicState(progress, s);
          const units = unitsOf(s);
          const last = i === topic.subtopics.length - 1;
          return (
            <li key={s.id} className="relative flex gap-4 pb-6 last:pb-0">
              {!last && (
                <span
                  className={cn(
                    'absolute top-10 bottom-0 left-[17px] w-0.5 rounded-full',
                    state === 'fertig' ? 'bg-success/50' : 'bg-border',
                  )}
                  aria-hidden
                />
              )}
              <span
                className={cn(
                  'relative z-10 mt-4 flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums',
                  state === 'fertig' && 'border-success bg-success text-white',
                  state === 'begonnen' && 'border-part bg-surface text-part-ink',
                  state === 'neu' && 'border-border-strong bg-surface text-fg-muted',
                  state === 'folgt' && 'border-dashed border-border-strong bg-bg text-fg-subtle',
                )}
                aria-hidden
              >
                {state === 'fertig' ? <Check className="size-4" strokeWidth={3} /> : i + 1}
              </span>

              <Card className={cn('min-w-0 flex-1 p-5', state === 'folgt' && 'placeholder-hatch')}>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="mr-1 text-lg font-semibold tracking-tight">{s.title}</h2>
                  <StatusBadge status={s.status} />
                  <RelevanceBadge relevance={s.relevance} />
                  <LernfeldBadges lernfelder={lernfelderOf(s.id)} />
                </div>
                <p className="mt-1 text-sm text-fg-muted">{s.summary}</p>

                {s.goals && s.goals.length > 0 && (
                  <details className="group mt-3">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-lg text-sm font-medium text-fg-muted hover:text-fg [&::-webkit-details-marker]:hidden">
                      <Target className="size-4" aria-hidden />
                      Lernziele
                      <KannZaehler
                        done={s.goals.filter((g) => !!progress.kann[zielKey(s.id, g)]).length}
                        total={s.goals.length}
                      />
                      <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="mt-2 text-xs text-fg-subtle">Hak ab, was du schon kannst. Das zählt für die Kann-Liste deines Lernfelds.</p>
                    <ul className="mt-1 -ml-2">
                      {zieleOf(entry).map((e) => (
                        <KannRow key={e.key} eintrag={e} />
                      ))}
                    </ul>
                  </details>
                )}

                {state === 'folgt' ? (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-border-strong p-3 text-sm text-fg-muted">
                    <Hourglass className="size-4 shrink-0" aria-hidden />
                    Inhalt folgt – Lektion, Lernkarten und Quiz werden aus euren Materialien erstellt.
                    <span className="ml-auto hidden items-center gap-1 text-xs text-fg-subtle sm:inline-flex">
                      <Clock className="size-3.5" aria-hidden />~{units.reduce((a, u) => a + u.minutes, 0)} Min.
                    </span>
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {units.map((u) => (
                      <UnitTile
                        key={u.kind}
                        entry={entry}
                        unit={u}
                        progress={progress}
                        highlight={nextKey === `${s.id}:${u.kind}`}
                      />
                    ))}
                  </div>
                )}

                {s.media && s.media.length > 0 && <MediaList media={s.media} />}
              </Card>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
