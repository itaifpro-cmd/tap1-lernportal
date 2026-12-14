import { Link, useParams } from 'react-router';
import { ArrowRight, CircleCheckBig } from 'lucide-react';
import { getPart, topicHref } from '@/content';
import { Card, ProgressBar, ProgressRing, StatusBadge } from '@/components/ui';
import { Illustration, IllustrationTile } from '@/illustrations/Illustration';
import { partIllustration, topicIllustration } from '@/illustrations/registry';
import { useProgress } from '@/stores/progress';
import { partProgress, subtopicState, topicProgress } from '@/lib/progress';
import { cn } from '@/lib/cn';
import { NotFound } from '@/features/info/NotFound';
import { Breadcrumbs } from './shared';

export function PartPage() {
  const { partId } = useParams();
  const part = getPart(partId);
  const progress = useProgress();
  if (!part) return <NotFound />;
  const agg = partProgress(progress, part);

  return (
    <div className={`part-${part.number}`}>
      <Breadcrumbs items={[{ label: 'Lernen', to: '/lernen' }, { label: `Teil ${part.number}` }]} />

      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <Illustration name={partIllustration(part)} backdrop className="-my-3 size-24 shrink-0 sm:size-32" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-part-ink">
              Teil {part.number} · {part.motto}
              <StatusBadge status={part.status} />
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{part.title}</h1>
            <p className="mt-2 max-w-2xl text-fg-muted">{part.summary}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:flex-col sm:items-end">
          <ProgressRing value={agg.fraction} size={72} stroke={7} label={`Fortschritt Teil ${part.number}`}>
            <span className="text-sm font-semibold tabular-nums">{Math.round(agg.fraction * 100)} %</span>
          </ProgressRing>
          <span className="text-sm whitespace-nowrap text-fg-muted">
            {agg.doneSubtopics}/{agg.totalSubtopics} Unterthemen
          </span>
        </div>
      </header>

      <ol className="grid gap-3">
        {part.topics.map((topic, i) => {
          const t = topicProgress(progress, topic);
          const complete = t.totalUnits > 0 && t.doneUnits === t.totalUnits;
          const available = topic.subtopics.filter((s) => subtopicState(progress, s) !== 'folgt').length;
          return (
            <li key={topic.id}>
              <Link to={topicHref({ part, topic })} className="group block rounded-2xl">
                <Card className="flex flex-col gap-4 p-5 transition-colors group-hover:border-border-strong sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="relative">
                      <IllustrationTile name={topicIllustration(topic)} size="lg" />
                      <span className="absolute -top-1.5 -left-1.5 flex size-5 items-center justify-center rounded-full border border-border bg-surface text-[11px] font-semibold text-fg-muted tabular-nums">
                        {i + 1}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-semibold tracking-tight">{topic.title}</h2>
                      <p className="mt-0.5 text-sm text-fg-muted">{topic.summary}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {topic.subtopics.map((s) => {
                          const st = subtopicState(progress, s);
                          return (
                            <span
                              key={s.id}
                              className={cn(
                                'inline-flex h-6 items-center gap-1 rounded-full border px-2 text-xs',
                                st === 'fertig' && 'border-transparent bg-success-soft text-success-ink',
                                st === 'begonnen' && 'border-part/40 text-fg',
                                st === 'neu' && 'border-border text-fg-muted',
                                st === 'folgt' && 'border-dashed border-border-strong text-fg-subtle',
                              )}
                              title={st === 'folgt' ? 'Inhalt folgt' : undefined}
                            >
                              {st === 'fertig' && <CircleCheckBig className="size-3" aria-hidden />}
                              {s.title}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-4 sm:w-56">
                    <div className="flex-1">
                      <div className="mb-1.5 flex justify-between text-xs text-fg-muted">
                        <span>{complete ? 'Abgeschlossen' : `${t.doneSubtopics}/${t.totalSubtopics} geschafft`}</span>
                        <span className="tabular-nums">{Math.round(t.fraction * 100)} %</span>
                      </div>
                      <ProgressBar value={t.fraction} tone={complete ? 'success' : 'part'} size="sm" />
                      {available < topic.subtopics.length && (
                        <div className="mt-1.5 text-xs text-fg-subtle">
                          {topic.subtopics.length - available} Unterthema{topic.subtopics.length - available > 1 ? 'en' : ''}{' '}
                          folgt
                        </div>
                      )}
                    </div>
                    <ArrowRight
                      className="size-5 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden
                    />
                  </div>
                </Card>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
