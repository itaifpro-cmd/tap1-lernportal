import { Link } from 'react-router';
import { useProgress } from '@/stores/progress';
import { subtopicsProgress } from '@/lib/progress';
import { LERNFELDER, lernfeldHref, subtopicsOfLernfeld } from '@/content/lernfelder';
import { ProgressBar } from '@/components/ui';
import { IllustrationTile } from '@/illustrations/Illustration';
import { lernfeldIllustration } from '@/illustrations/registry';
import { cn } from '@/lib/cn';

/** Kacheln „Nach Lernfeld lernen“ für die Lernen-Seite */
export function LernfeldGrid() {
  const progress = useProgress();
  return (
    <section aria-labelledby="lernfelder" className="mt-10">
      <div className="mb-3">
        <h2 id="lernfelder" className="text-base font-semibold">
          Nach Lernfeld lernen
        </h2>
        <p className="text-sm text-fg-muted">
          Dieselben Inhalte, sortiert wie im Unterricht. Jedes Lernfeld hat eine Kann-Liste zum Abhaken. Lernfeld 1 bis 6 sind AP1-Stoff.
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LERNFELDER.map((lf) => {
          const entries = subtopicsOfLernfeld(lf);
          const agg = subtopicsProgress(
            progress,
            entries.map((e) => e.subtopic),
          );
          const ap1 = lf.nummer <= 6;
          return (
            <li key={lf.id}>
              <Link
                to={lernfeldHref(lf)}
                className="card group flex h-full items-start gap-3 p-4 transition-colors hover:border-border-strong"
              >
                <IllustrationTile name={lernfeldIllustration(lf)} size="md" />
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span>
                    <span className={cn('block text-xs font-medium', ap1 ? 'text-primary-ink' : 'text-fg-muted')}>
                      Lernfeld {lf.nummer}
                    </span>
                    <span className="block text-sm leading-snug font-semibold">{lf.titel}</span>
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 text-xs text-fg-muted">
                    <span>
                      {entries.length} Unterthema{entries.length === 1 ? '' : 'en'}
                      {!ap1 && ' · nach der AP1'}
                    </span>
                    <span className="shrink-0 whitespace-nowrap tabular-nums">{Math.round(agg.fraction * 100)} %</span>
                  </span>
                  <ProgressBar value={agg.fraction} tone="primary" size="xs" label={`Fortschritt Lernfeld ${lf.nummer}`} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
