import { useMemo } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check } from 'lucide-react';
import { topicHref } from '@/content';
import { kannListeHref, type Lernfeld } from '@/content/lernfelder';
import { ProgressBar } from '@/components/ui';
import { IllustrationTile } from '@/illustrations/Illustration';
import { useProgress } from '@/stores/progress';
import { kannOfLernfeld, kannStand, type KannEintrag } from '@/lib/kann';
import { cn } from '@/lib/cn';

/**
 * Ein Punkt einer Kann-Liste zum Abhaken („kann ich“). Der Haken liegt in `ap1:progress` → `kann`.
 * Links zu Unterthemen stehen neben dem Schalter, nicht darin (keine verschachtelten Bedienelemente).
 */
export function KannRow({
  eintrag,
  onToggle,
  className,
}: {
  eintrag: KannEintrag;
  /** Wird nach dem Umschalten aufgerufen, mit dem neuen Zustand */
  onToggle?: (done: boolean) => void;
  className?: string;
}) {
  const done = useProgress((s) => !!s.kann[eintrag.key]);
  const toggle = useProgress((s) => s.toggleKann);
  return (
    <li className={cn('flex flex-col', className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        onClick={() => {
          toggle(eintrag.key);
          onToggle?.(!done);
        }}
        className="group flex min-h-11 w-full items-start gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span
          aria-hidden
          className={cn(
            'mt-px flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-[background-color,border-color,transform] duration-200 group-active:scale-90',
            done ? 'border-success bg-success text-white' : 'border-border-strong bg-surface group-hover:border-fg-subtle',
          )}
        >
          <Check className={cn('size-3.5 transition-opacity', done ? 'opacity-100' : 'opacity-0')} strokeWidth={3.5} />
        </span>
        <span className={cn('text-sm leading-snug transition-colors', done ? 'text-fg-muted' : 'text-fg')}>{eintrag.text}</span>
      </button>
      {eintrag.links.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pb-1 pl-10">
          {eintrag.links.map((l) => (
            <Link
              key={l.subtopic.id}
              to={topicHref(l)}
              className={`part-${l.part.number} inline-flex items-center gap-1 rounded-full bg-part-soft px-2 py-0.5 text-xs font-medium text-part-ink hover:underline`}
            >
              {l.subtopic.title}
              <ArrowRight className="size-3" aria-hidden />
            </Link>
          ))}
        </div>
      )}
    </li>
  );
}

/** „3/7“ als kleines Zählerchen, grün, wenn alles abgehakt ist */
export function KannZaehler({ done, total, className }: { done: number; total: number; className?: string }) {
  const all = total > 0 && done === total;
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums',
        all ? 'bg-success-soft text-success-ink' : 'bg-surface-2 text-fg-muted',
        className,
      )}
    >
      {all && <Check className="size-3" strokeWidth={3} aria-hidden />}
      {done}/{total}
      <span className="sr-only"> abgehakt</span>
    </span>
  );
}

/** Einstieg zur Kann-Liste auf der Lernfeld-Seite */
export function KannListeKarte({ lf, className }: { lf: Lernfeld; className?: string }) {
  const kann = useProgress((s) => s.kann);
  const data = useMemo(() => kannOfLernfeld(lf), [lf]);
  const st = kannStand(kann, data.keys);
  const all = st.total > 0 && st.done === st.total;
  const jahre = [...new Set(data.listen.map((l) => l.liste.lehrjahr).filter(Boolean))];
  const n = data.listen.length;
  const text =
    n > 0
      ? `${n} Kann-Liste${n === 1 ? '' : 'n'} aus dem Unterricht${jahre.length ? ` (${jahre.map((j) => `${j}.`).join(', ')} Lehrjahr)` : ''}, dazu die Lernziele aus dem Portal.`
      : st.total > 0
        ? 'Hak die Lernziele ab, die du schon sicher kannst. So siehst du, was noch fehlt.'
        : 'Noch nichts zum Abhaken. Die Liste kommt mit euren Unterlagen.';
  return (
    <Link
      to={kannListeHref(lf)}
      className={cn('card group flex items-center gap-4 p-4 transition-colors hover:border-border-strong', className)}
    >
      <IllustrationTile name="kann-liste" size="md" />
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-semibold">Kann-Liste</span>
          {st.total > 0 && <KannZaehler done={st.done} total={st.total} />}
        </span>
        <span className="text-sm text-fg-muted">{text}</span>
        {st.total > 0 && (
          <ProgressBar
            value={st.fraction}
            tone={all ? 'success' : 'primary'}
            size="xs"
            label={`Kann-Liste Lernfeld ${lf.nummer}`}
          />
        )}
      </span>
      <ArrowRight className="size-5 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
