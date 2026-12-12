import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpenCheck, Check, RotateCcw, Target } from 'lucide-react';
import { topicHref, unitHref, type SubtopicEntry } from '@/content';
import { Button, Kbd, StatusBadge } from '@/components/ui';
import { FocusTopBar, Segments } from '@/components/FocusTopBar';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { useHotkeys } from '@/lib/useHotkeys';
import { cn } from '@/lib/cn';
import { MissingUnit } from '@/features/learn/MissingUnit';
import { UnitComplete } from '@/features/learn/UnitComplete';
import { nextAfter, partClass, useSubtopicRoute } from '@/features/learn/unitRoute';
import { BlockList } from './Blocks';

export function LessonPlayer() {
  const entry = useSubtopicRoute();
  if (!entry || !entry.subtopic.lesson?.slides.length) return <MissingUnit entry={entry} what="Die Lektion" />;
  return <Lesson key={entry.subtopic.id} entry={entry} />;
}

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 32 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -32 }),
};

function Lesson({ entry }: { entry: SubtopicEntry }) {
  const s = entry.subtopic;
  const slides = s.lesson!.slides;
  const total = slides.length;
  const navigate = useNavigate();
  const focus = useSettings((st) => st.learnMode) === 'fokus';
  const markSlide = useProgress((st) => st.markSlide);
  const completeLesson = useProgress((st) => st.completeLesson);
  const setLast = useProgress((st) => st.setLast);

  const [index, setIndex] = useState(() => {
    const lp = useProgress.getState().lessons[s.id];
    return lp && !lp.completedAt && lp.seen > 0 ? Math.min(lp.seen - 1, total - 1) : 0;
  });
  const [maxSeen, setMaxSeen] = useState(() => Math.max(useProgress.getState().lessons[s.id]?.seen ?? 0, index + 1));
  const [dir, setDir] = useState(1);
  const [finished, setFinished] = useState(false);
  const startRef = useRef(Date.now());
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);

  useEffect(() => {
    markSlide(s.id, index, total);
    setMaxSeen((m) => Math.max(m, index + 1));
  }, [index, s.id, total, markSlide]);

  useEffect(() => {
    setLast({ href: unitHref(entry, 'lektion'), title: s.title, subtitle: `Lektion · ${entry.topic.title}` });
  }, [entry, s.title, setLast]);

  const go = (i: number) => {
    if (i < 0 || i >= total || i === index) return;
    setDir(i > index ? 1 : -1);
    setIndex(i);
    window.scrollTo({ top: 0 });
  };
  const finish = () => {
    const minutes = Math.min(Math.max((Date.now() - startRef.current) / 60000, 1), total * 3);
    completeLesson(s.id, total, Math.round(minutes));
    setFinished(true);
    window.scrollTo({ top: 0 });
  };
  const next = () => (index < total - 1 ? go(index + 1) : finish());
  const prev = () => go(index - 1);

  useHotkeys(
    {
      ArrowRight: next,
      ArrowLeft: prev,
      Escape: () => navigate(topicHref(entry)),
    },
    !finished,
  );

  const onTouchStart = (e: TouchEvent) => {
    const el = e.target as HTMLElement;
    if (el.closest('[data-noswipe], input, textarea, select, [role="slider"]')) {
      touch.current = null;
      return;
    }
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, t: Date.now() };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const st = touch.current;
    touch.current = null;
    if (!st) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - st.x;
    const dy = t.clientY - st.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - st.t < 700) {
      if (dx < 0) next();
      else prev();
    }
  };

  if (finished) {
    const nx = nextAfter(entry, 'lektion');
    return (
      <div className={cn('min-h-dvh', partClass(entry))}>
        <FocusTopBar closeTo={topicHref(entry)} title={s.title} subtitle="Lektion abgeschlossen" />
        <UnitComplete
          icon={BookOpenCheck}
          title="Lektion geschafft!"
          text={
            nx.isTopic
              ? 'Stark. Wiederhole die Inhalte in ein paar Tagen – so bleiben sie langfristig hängen.'
              : 'Jetzt festigen: Wer Wissen aktiv aus dem Kopf abruft, behält es deutlich länger.'
          }
          next={{ href: nx.href, label: nx.label }}
          back={nx.isTopic ? undefined : { href: topicHref(entry), label: 'Zum Thema' }}
          extra={
            <Button
              variant="ghost"
              size="lg"
              icon={RotateCcw}
              onClick={() => {
                setFinished(false);
                setDir(-1);
                setIndex(0);
                startRef.current = Date.now();
              }}
            >
              Nochmal ansehen
            </Button>
          }
        />
      </div>
    );
  }

  const slide = slides[index];
  const last = index === total - 1;

  return (
    <div className={cn('flex min-h-dvh flex-col', partClass(entry))}>
      <FocusTopBar
        closeTo={topicHref(entry)}
        title={s.title}
        subtitle={`Lektion · Folie ${index + 1} von ${total}`}
        right={<StatusBadge status={s.status} className="max-sm:hidden" />}
        progress={<Segments total={total} current={index} onJump={go} canJump={(i) => i < maxSeen} />}
      />

      <main
        id="inhalt"
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.article
            key={index}
            custom={dir}
            variants={variants}
            initial={focus ? { opacity: 0 } : 'enter'}
            animate="center"
            exit={focus ? { opacity: 0 } : 'exit'}
            transition={{ duration: focus ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-roledescription="Folie"
            aria-label={`Folie ${index + 1} von ${total}`}
          >
            {index === 0 && s.goals && s.goals.length > 0 && (
              <div className="mb-6 rounded-xl border border-border bg-surface p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Target className="size-4 text-part-ink" aria-hidden />
                  Nach dieser Lektion …
                </div>
                <ul className="space-y-1 text-sm text-fg-muted">
                  {s.goals.map((g) => (
                    <li key={g} className="flex gap-2">
                      <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-part" aria-hidden />
                      {g.replace(/^Du kannst /, '… kannst du ').replace(/\.$/, '')}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {slide.kicker && (
              <div className="mb-1.5 text-sm font-semibold tracking-wide text-part-ink">{slide.kicker}</div>
            )}
            {slide.title && (
              <h1 className="mb-6 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-[32px]">
                {slide.title}
              </h1>
            )}
            <BlockList blocks={slide.blocks} />
          </motion.article>
        </AnimatePresence>
      </main>

      <footer className="sticky bottom-0 z-20 border-t border-border bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <Button variant="ghost" icon={ArrowLeft} onClick={prev} disabled={index === 0} aria-label="Zurück zur vorherigen Folie">
            <span className="hidden sm:inline">Zurück</span>
          </Button>
          <span className="hidden items-center gap-1.5 text-xs text-fg-subtle md:flex">
            <Kbd>←</Kbd>
            <Kbd>→</Kbd> blättern
          </span>
          <span className="text-sm text-fg-muted tabular-nums md:hidden">
            {index + 1} / {total}
          </span>
          <Button
            variant="part"
            iconRight={last ? Check : ArrowRight}
            onClick={next}
            className="min-w-32"
            aria-label={last ? 'Lektion abschließen' : 'Weiter zur nächsten Folie'}
          >
            {last ? 'Abschließen' : 'Weiter'}
          </Button>
        </div>
      </footer>
    </div>
  );
}
