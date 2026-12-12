import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import type { Flashcard } from '@/content/types';
import { RichText } from '@/components/RichText';
import { Button, Kbd } from '@/components/ui';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { BOX_LABEL, MAX_BOX, rateCard, type Rating } from '@/lib/srs';
import { diffDaysISO, todayISO } from '@/lib/dates';
import { useHotkeys } from '@/lib/useHotkeys';
import { cn } from '@/lib/cn';

export interface SessionCard {
  key: string;
  card: Flashcard;
  /** z. B. Unterthema – bei gemischten Wiederholungen */
  context?: string;
  /** CSS-Klasse für die Teil-Farbe (part-1 …) */
  partClass?: string;
}

export interface SessionStats {
  gut: number;
  schwer: number;
  nochmal: number;
  /** Anzahl unterschiedlicher Karten */
  cards: number;
  minutes: number;
}

const RATING_UI: { rating: Rating; label: string; key: string; cls: string }[] = [
  { rating: 'nochmal', label: 'Nochmal', key: '1', cls: 'hover:border-danger/60 hover:bg-danger-soft' },
  { rating: 'schwer', label: 'Schwer', key: '2', cls: 'hover:border-warning/60 hover:bg-warning-soft' },
  { rating: 'gut', label: 'Gut', key: '3', cls: 'hover:border-success/60 hover:bg-success-soft' },
];

function intervalLabel(days: number) {
  if (days <= 0) return 'gleich nochmal';
  if (days === 1) return 'morgen';
  return `in ${days} Tagen`;
}

/**
 * Lernkarten-Sitzung (Leitner): Karte ansehen → im Kopf beantworten → umdrehen → ehrlich bewerten.
 * "Nochmal" schiebt die Karte in dieser Sitzung ein paar Plätze nach hinten.
 */
export function CardSession({
  cards,
  onFinish,
  onProgress,
}: {
  cards: SessionCard[];
  onFinish: (stats: SessionStats) => void;
  onProgress?: (done: number, total: number) => void;
}) {
  const rate = useProgress((s) => s.rate);
  const cardStates = useProgress((s) => s.cards);
  const examDate = useSettings((s) => s.examDate);
  const focus = useSettings((s) => s.learnMode) === 'fokus';
  const [queue, setQueue] = useState<SessionCard[]>(cards);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hint, setHint] = useState(false);
  const stats = useRef({ gut: 0, schwer: 0, nochmal: 0 });
  const start = useRef(Date.now());
  const finishedKeys = useRef(new Set<string>());

  const current = queue[pos];
  const today = todayISO();
  const state = current ? cardStates[current.key] : undefined;

  const previews = useMemo(() => {
    if (!current) return {} as Record<Rating, string>;
    const out = {} as Record<Rating, string>;
    for (const r of ['nochmal', 'schwer', 'gut'] as Rating[]) {
      const next = rateCard(state, r, today, examDate);
      out[r] = intervalLabel(diffDaysISO(today, next.due));
    }
    return out;
  }, [current, state, today, examDate]);

  const doRate = (r: Rating) => {
    if (!current || !flipped) return;
    rate(current.key, r);
    stats.current[r] += 1;
    let nextQueue = queue;
    if (r === 'nochmal') {
      // Karte kommt in dieser Sitzung wieder (3 Plätze später oder ans Ende)
      const insertAt = Math.min(pos + 4, queue.length);
      nextQueue = [...queue.slice(0, insertAt), current, ...queue.slice(insertAt)];
      setQueue(nextQueue);
    } else {
      finishedKeys.current.add(current.key);
    }
    const nextPos = pos + 1;
    setFlipped(false);
    setHint(false);
    onProgress?.(finishedKeys.current.size, cards.length);
    if (nextPos >= nextQueue.length) {
      onFinish({
        ...stats.current,
        cards: cards.length,
        minutes: Math.max(1, Math.round((Date.now() - start.current) / 60000)),
      });
    } else {
      setPos(nextPos);
    }
  };

  useHotkeys({
    ' ': (e) => {
      e.preventDefault();
      setFlipped((f) => !f);
    },
    Enter: () => setFlipped(true),
    '1': () => doRate('nochmal'),
    '2': () => doRate('schwer'),
    '3': () => doRate('gut'),
  });

  if (!current) return null;
  const box = state?.box ?? 0;

  const front = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-fg-subtle">
        <span className="tracking-wide uppercase">Frage</span>
        <BoxDots box={box} />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
        {current.context && <div className="mb-3 text-xs font-medium text-part-ink">{current.context}</div>}
        <RichText text={current.card.front} className="text-xl leading-snug font-semibold text-balance sm:text-2xl" />
        {current.card.hint && !flipped && (
          <div className="mt-5 min-h-9">
            {hint ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-warning-soft px-3 py-1.5 text-sm text-warning-ink">
                <Lightbulb className="size-4" aria-hidden />
                {current.card.hint}
              </span>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setHint(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-fg-muted hover:bg-surface-2 hover:text-fg"
              >
                <Lightbulb className="size-4" aria-hidden />
                Tipp
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const back = (
    <div className="flex h-full flex-col">
      <div className="text-xs font-medium tracking-wide text-fg-subtle uppercase">Antwort</div>
      <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
        <RichText text={current.card.back} className="text-lg leading-relaxed sm:text-xl" />
      </div>
    </div>
  );

  return (
    <div className={cn('mx-auto w-full max-w-xl', current.partClass)}>
      {/* Karte */}
      {focus ? (
        <div className="space-y-3">
          <div className="min-h-[220px] rounded-3xl border border-border bg-surface p-5 shadow-card sm:p-6">{front}</div>
          <AnimatePresence initial={false}>
            {flipped && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="min-h-[160px] rounded-3xl border border-part/40 bg-part-soft/40 p-5 sm:p-6"
              >
                {back}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="[perspective:1400px]">
          <motion.div
            key={`${current.key}-${pos}`}
            initial={{ opacity: 0, y: 12, rotateY: 0 }}
            animate={{ opacity: 1, y: 0, rotateY: flipped ? 180 : 0 }}
            transition={{ rotateY: { type: 'spring', stiffness: 160, damping: 20 }, default: { duration: 0.2 } }}
            className="relative grid cursor-pointer select-none"
            style={{ transformStyle: 'preserve-3d' }}
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'Karte umdrehen: Frage zeigen' : 'Karte umdrehen: Antwort zeigen'}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
          >
            <div
              className="col-start-1 row-start-1 min-h-[300px] rounded-3xl border border-border bg-surface p-5 shadow-card sm:min-h-[340px] sm:p-7"
              style={{ backfaceVisibility: 'hidden' }}
              aria-hidden={flipped}
            >
              {front}
            </div>
            <div
              className="col-start-1 row-start-1 min-h-[300px] rounded-3xl border border-part/40 bg-surface p-5 shadow-card sm:min-h-[340px] sm:p-7"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              aria-hidden={!flipped}
            >
              {back}
            </div>
          </motion.div>
        </div>
      )}

      {/* Aktionen */}
      <div className="mt-6 min-h-[92px]">
        {!flipped ? (
          <div className="flex flex-col items-center gap-2">
            <Button variant="part" size="lg" onClick={() => setFlipped(true)} className="w-full sm:w-64">
              Antwort zeigen
            </Button>
            <span className="text-xs text-fg-subtle">
              Erst im Kopf beantworten, dann umdrehen · <Kbd>Leertaste</Kbd>
            </span>
          </div>
        ) : (
          <div>
            <div className="mb-2 text-center text-sm font-medium">Wie gut wusstest du es?</div>
            <div className="grid grid-cols-3 gap-2">
              {RATING_UI.map((r) => (
                <button
                  key={r.rating}
                  type="button"
                  onClick={() => doRate(r.rating)}
                  className={cn(
                    'flex flex-col items-center rounded-xl border border-border bg-surface px-2 py-2.5 transition-colors',
                    r.cls,
                  )}
                >
                  <span className="flex items-center gap-1.5 font-semibold">
                    {r.label}
                    <kbd className="hidden h-5 min-w-5 items-center justify-center rounded border border-border px-1 font-mono text-[10px] text-fg-subtle sm:inline-flex">
                      {r.key}
                    </kbd>
                  </span>
                  <span className="mt-0.5 text-xs text-fg-muted">{previews[r.rating]}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="mx-auto mt-3 flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-fg-muted hover:text-fg"
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Frage nochmal ansehen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Leitner-Stufe als Punkte */
export function BoxDots({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-1.5" title={`Stufe ${box} von ${MAX_BOX}: ${BOX_LABEL[box]}`}>
      <span className="sr-only">
        Stufe {box} von {MAX_BOX}
      </span>
      <span className="normal-case">{BOX_LABEL[box]}</span>
      <span className="flex gap-0.5" aria-hidden>
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span key={i} className={cn('size-1.5 rounded-full', i < box ? 'bg-part' : 'bg-surface-3')} />
        ))}
      </span>
    </span>
  );
}

/** Ergebnis-Balken für Abschlussbildschirme */
export function RatingSummary({ stats }: { stats: Pick<SessionStats, 'gut' | 'schwer' | 'nochmal'> }) {
  const total = stats.gut + stats.schwer + stats.nochmal || 1;
  const rows = [
    { label: 'Gut', value: stats.gut, cls: 'bg-success' },
    { label: 'Schwer', value: stats.schwer, cls: 'bg-warning' },
    { label: 'Nochmal', value: stats.nochmal, cls: 'bg-danger' },
  ];
  return (
    <div className="card space-y-2.5 p-4 text-left">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-3 text-sm">
          <span className="w-16 text-fg-muted">{r.label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-3">
            <motion.div
              className={cn('h-full rounded-full', r.cls)}
              initial={{ width: 0 }}
              animate={{ width: `${(r.value / total) * 100}%` }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
          </div>
          <span className="w-6 text-right font-semibold tabular-nums">{r.value}</span>
        </div>
      ))}
    </div>
  );
}
