import { Link } from 'react-router';
import { ArrowRight, Brain } from 'lucide-react';
import { PARTS, partHref } from '@/content';
import { Card, PageHeader, ProgressBar, StatusBadge } from '@/components/ui';
import { Illustration, IllustrationTile } from '@/illustrations/Illustration';
import { partIllustration, type IllustrationName } from '@/illustrations/registry';
import { useProgress } from '@/stores/progress';
import { partProgress } from '@/lib/progress';
import { LernfeldGrid } from './LernfeldGrid';

const CYCLE: { art: IllustrationName; title: string; text: string }[] = [
  { art: 'lektion', title: 'Verstehen', text: 'Kurze Folien, eine Idee pro Schritt' },
  { art: 'karten', title: 'Einprägen', text: 'Lernkarten mit cleverem Wiederholen' },
  { art: 'quiz', title: 'Prüfen', text: 'Quiz bestehen und Thema abhaken' },
  { art: 'wiederholen', title: 'Wiederholen', text: 'Kurz vor dem Vergessen auffrischen' },
];

export function LearnPage() {
  const progress = useProgress();
  return (
    <>
      <PageHeader
        kicker="Lernen"
        title="Drei Teile, ein Ziel"
        subtitle="Arbeite dich Thema für Thema durch. Jede Einheit ist kurz und endet mit einer kleinen Abfrage – so bleibt mehr hängen."
        illustration={<Illustration name="lernen" backdrop className="size-24 sm:size-36" />}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PARTS.map((part) => {
          const agg = partProgress(progress, part);
          const done = agg.totalUnits > 0 && agg.doneUnits === agg.totalUnits;
          return (
            <Link
              key={part.id}
              to={partHref(part)}
              className={`part-${part.number} group block rounded-2xl focus-visible:outline-offset-4`}
            >
              <Card className="relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow,transform] duration-200 group-hover:-translate-y-0.5 group-hover:border-border-strong group-hover:shadow-pop">
                <div className="relative flex h-40 items-center justify-center bg-part-soft sm:h-44">
                  <Illustration name={partIllustration(part)} className="size-36 sm:size-40" />
                  <StatusBadge status={part.status} className="absolute top-3 left-3" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-sm font-medium text-part-ink">
                    Teil {part.number} · {part.motto}
                  </div>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight">{part.title}</h2>
                  <p className="mt-2 text-sm text-fg-muted">{part.summary}</p>
                  <div className="mt-auto pt-6">
                    <div className="mb-2 flex items-baseline justify-between text-sm">
                      <span className="text-fg-muted">
                        {part.topics.length} Themen · {agg.totalSubtopics} Unterthemen
                      </span>
                      <span className="font-semibold tabular-nums">{Math.round(agg.fraction * 100)} %</span>
                    </div>
                    <ProgressBar value={agg.fraction} label={`Fortschritt Teil ${part.number}`} />
                    <div className="mt-4 flex items-center justify-between text-sm font-medium">
                      <span className={done ? 'text-success-ink' : 'text-fg-muted'}>
                        {done ? 'Abgeschlossen' : `${agg.doneSubtopics} von ${agg.totalSubtopics} geschafft`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-part-ink">
                        Öffnen
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <LernfeldGrid />

      <section aria-labelledby="zyklus" className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="zyklus" className="text-base font-semibold">
            So läuft jedes Unterthema ab
          </h2>
          <Link to="/so-lernst-du" className="text-sm font-medium text-primary-ink hover:underline">
            Warum so?
          </Link>
        </div>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CYCLE.map((s, i) => (
            <li key={s.title} className="group card flex items-center gap-3 p-3">
              <IllustrationTile name={s.art} size="md" />
              <div>
                <div className="text-sm font-semibold">
                  {i + 1}. {s.title}
                </div>
                <div className="text-sm text-fg-muted">{s.text}</div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 flex items-center gap-2 text-sm text-fg-subtle">
          <Brain className="size-4" aria-hidden />
          Ein Unterthema gilt als geschafft, wenn Lektion, Lernkarten und Quiz erledigt sind.
        </p>
      </section>
    </>
  );
}
