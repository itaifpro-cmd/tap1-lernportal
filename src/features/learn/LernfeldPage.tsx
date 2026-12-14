import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Hourglass, ListTodo } from 'lucide-react';
import { PARTS, topicHref } from '@/content';
import { getLernfeld, lernfeldHref, LERNFELDER, subtopicsOfLernfeld } from '@/content/lernfelder';
import { unitsOf } from '@/content/units';
import { Badge, Card, ProgressRing, StatusBadge } from '@/components/ui';
import { Illustration, IllustrationTile } from '@/illustrations/Illustration';
import { lernfeldIllustration, partIllustration } from '@/illustrations/registry';
import { useProgress } from '@/stores/progress';
import { subtopicState, subtopicsProgress, unitFraction } from '@/lib/progress';
import { cn } from '@/lib/cn';
import { NotFound } from '@/features/info/NotFound';
import { Breadcrumbs, RelevanceBadge } from './shared';
import { UnitTile } from './unitTile';
import { MediaList } from './MediaList';
import { KannListeKarte } from './kann';

export function LernfeldPage() {
  const { lfId } = useParams();
  const lf = getLernfeld(lfId);
  const progress = useProgress();
  if (!lf) return <NotFound />;

  const entries = subtopicsOfLernfeld(lf);
  const agg = subtopicsProgress(
    progress,
    entries.map((e) => e.subtopic),
  );
  const complete = agg.totalUnits > 0 && agg.doneUnits === agg.totalUnits;
  const idx = LERNFELDER.findIndex((x) => x.id === lf.id);
  const prev = LERNFELDER[idx - 1];
  const next = LERNFELDER[idx + 1];

  // Empfehlung: erste offene, verfügbare Einheit im Lernfeld
  let nextKey: string | undefined;
  for (const { subtopic: s } of entries) {
    const u = unitsOf(s).find((x) => x.available && unitFraction(progress, s, x.kind) < 1);
    if (u) {
      nextKey = `${s.id}:${u.kind}`;
      break;
    }
  }

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Lernen', to: '/lernen' }, { label: `Lernfeld ${lf.nummer}` }]} />

      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <Illustration name={lernfeldIllustration(lf)} backdrop className="-my-3 size-24 shrink-0 sm:size-32" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-primary-ink">
              Lernfeld {lf.nummer}
              {lf.nummer <= 6 ? (
                <Badge tone="primary">AP1-Stoff</Badge>
              ) : (
                <Badge title="Laut Rahmenlehrplan nicht Teil der AP1, kommt aber im Unterricht vor">Nach der AP1</Badge>
              )}
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{lf.titel}</h1>
            <p className="mt-2 max-w-2xl text-fg-muted">
              Alle Unterthemen aus den drei Prüfungsteilen, die zu diesem Lernfeld gehören.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:flex-col sm:items-end">
          <ProgressRing value={agg.fraction} size={72} stroke={7} tone={complete ? 'success' : 'primary'} label="Fortschritt im Lernfeld">
            <span className="text-sm font-semibold tabular-nums">{Math.round(agg.fraction * 100)} %</span>
          </ProgressRing>
          <span className="text-sm whitespace-nowrap text-fg-muted">
            {agg.doneSubtopics}/{agg.totalSubtopics} Unterthemen
          </span>
        </div>
      </header>

      <KannListeKarte lf={lf} className="mb-8" />

      {entries.length === 0 && (
        <Card className="mb-6 flex items-center gap-3 p-5 text-sm text-fg-muted">
          <Hourglass className="size-5 shrink-0" aria-hidden />
          Für dieses Lernfeld gibt es im Portal noch keine Unterthemen.
        </Card>
      )}

      {PARTS.map((part) => {
        const inPart = entries.filter((e) => e.part.id === part.id);
        if (inPart.length === 0) return null;
        return (
          <section key={part.id} className={`part-${part.number} mb-8`} aria-labelledby={`teil-${part.number}`}>
            <h2 id={`teil-${part.number}`} className="mb-3 flex items-center gap-2.5 text-base font-semibold">
              <IllustrationTile name={partIllustration(part)} size="sm" />
              <span>
                <span className="text-part-ink">Teil {part.number}</span> · {part.title}
              </span>
            </h2>
            <ol className="grid gap-3">
              {inPart.map((entry) => {
                const s = entry.subtopic;
                const state = subtopicState(progress, s);
                const units = unitsOf(s);
                return (
                  <li key={s.id}>
                    <Card className={cn('p-5', state === 'folgt' && 'placeholder-hatch')}>
                      <Link
                        to={topicHref(entry)}
                        className="text-xs font-medium text-fg-muted hover:text-fg hover:underline"
                      >
                        {entry.topic.title}
                      </Link>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <h3 className="mr-1 text-lg font-semibold tracking-tight">{s.title}</h3>
                        <StatusBadge status={s.status} />
                        <RelevanceBadge relevance={s.relevance} />
                      </div>
                      <p className="mt-1 text-sm text-fg-muted">{s.summary}</p>
                      {state === 'folgt' ? (
                        <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-border-strong p-3 text-sm text-fg-muted">
                          <Hourglass className="size-4 shrink-0" aria-hidden />
                          Inhalt folgt – Lektion, Lernkarten und Quiz werden aus euren Materialien erstellt.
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
          </section>
        );
      })}

      {lf.fehlt && lf.fehlt.length > 0 && (
        <section aria-labelledby="fehlt" className="mb-8">
          <h2 id="fehlt" className="mb-3 flex items-center gap-2 text-base font-semibold">
            <ListTodo className="size-5 text-fg-muted" aria-hidden />
            Kommt im Unterricht vor, fehlt hier noch
          </h2>
          <Card className="placeholder-hatch p-5">
            <ul className="space-y-1.5 pl-5 text-sm text-fg-muted">
              {lf.fehlt.map((t) => (
                <li key={t} className="list-disc marker:text-fg-subtle">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-fg-subtle">Diese Themen werden aus euren Unterlagen ergänzt.</p>
          </Card>
        </section>
      )}

      <nav aria-label="Weitere Lernfelder" className="flex items-center justify-between gap-3 border-t border-border pt-5 text-sm">
        {prev ? (
          <Link to={lernfeldHref(prev)} className="inline-flex items-center gap-1.5 font-medium text-fg-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden />
            Lernfeld {prev.nummer}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={lernfeldHref(next)} className="inline-flex items-center gap-1.5 font-medium text-fg-muted hover:text-fg">
            Lernfeld {next.nummer}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </nav>
    </div>
  );
}
