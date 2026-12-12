import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Check,
  Eye,
  GraduationCap,
  Headphones,
  Info,
  Lightbulb,
  ListChecks,
  Sparkles,
  TriangleExclamationPoint,
  type LucideIcon,
} from 'lucide-react';
import type { Block, CompareSide, MnemonicPart, WorkedStep } from '@/content/types';
import { Inline, RichText } from '@/components/RichText';
import { Button } from '@/components/ui';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { Diagram } from '@/diagrams/registry';
import { QuestionCard } from '@/features/quiz/QuestionCard';
import { useSettings } from '@/stores/settings';
import { cn } from '@/lib/cn';

/** Rendert alle Blöcke einer Folie */
export function BlockList({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

export function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case 'text':
      return <RichText text={b.text} className="text-[17px] text-fg" />;
    case 'liste':
      return <ListBlock items={b.items} style={b.style ?? 'punkte'} />;
    case 'merke':
      return (
        <Callout icon={Lightbulb} label={b.title ?? 'Merke'} tone="primary">
          <RichText text={b.text} className="text-[16px] font-medium" />
        </Callout>
      );
    case 'definition':
      return (
        <div className="rounded-r-xl border-l-4 border-part bg-part-soft/50 py-3 pr-4 pl-4">
          <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-part-ink">
            <BookOpen className="size-4" aria-hidden />
            Definition
          </div>
          <div className="text-[16px]">
            <strong className="font-semibold">{b.term}:</strong> <Inline text={b.text} />
          </div>
        </div>
      );
    case 'beispiel':
      return (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface-2/50 p-4">
          <div className="mb-1.5 text-xs font-semibold tracking-wide text-fg-muted uppercase">
            {b.title ?? 'Beispiel'}
          </div>
          <RichText text={b.text} className="text-[16px]" />
        </div>
      );
    case 'hinweis': {
      const cfg = HINT[b.tone];
      return (
        <Callout icon={cfg.icon} label={b.title ?? cfg.label} tone={cfg.tone}>
          <RichText text={b.text} className="text-[15.5px]" />
        </Callout>
      );
    }
    case 'eselsbruecke':
      return <Mnemonic phrase={b.phrase} parts={b.parts} note={b.note} />;
    case 'diagramm':
      return <Diagram id={b.id} props={b.props} caption={b.caption} />;
    case 'tabelle':
      return <TableBlock head={b.head} rows={b.rows} caption={b.caption} />;
    case 'vergleich':
      return <Compare left={b.left} right={b.right} />;
    case 'schritte':
      return <Steps title={b.title} steps={b.steps} />;
    case 'aufdecken':
      return <Reveal prompt={b.prompt} answer={b.answer} />;
    case 'check':
      return (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-part-soft px-2.5 py-1 text-xs font-semibold text-part-ink">
            <ListChecks className="size-3.5" aria-hidden />
            Kurz gecheckt
          </div>
          <QuestionCard question={b.question} compact />
        </div>
      );
    case 'video':
      return <YouTubeEmbed youtubeId={b.youtubeId} title={b.title} channel={b.channel} start={b.start} />;
    case 'audio':
      return (
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-ink">
            <Headphones className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <div className="font-medium">{b.title}</div>
            {b.src ? (
              <audio controls preload="none" src={b.src} className="mt-2 w-full">
                Dein Browser kann dieses Audio nicht abspielen.
              </audio>
            ) : (
              <div className="text-sm text-fg-muted">{b.note ?? 'Audio-Erklärung folgt.'}</div>
            )}
          </div>
        </div>
      );
    case 'bild':
      return (
        <figure>
          <img src={b.src} alt={b.alt} loading="lazy" className="w-full rounded-xl border border-border" />
          {b.caption && <figcaption className="mt-2 text-center text-sm text-fg-muted">{b.caption}</figcaption>}
        </figure>
      );
  }
}

/* ---------- Callouts ---------- */

type Tone = 'primary' | 'success' | 'warning' | 'danger' | 'part';

const HINT: Record<'info' | 'tipp' | 'pruefung' | 'achtung', { icon: LucideIcon; label: string; tone: Tone }> = {
  info: { icon: Info, label: 'Info', tone: 'primary' },
  tipp: { icon: Sparkles, label: 'Tipp', tone: 'success' },
  pruefung: { icon: GraduationCap, label: 'Prüfungstipp', tone: 'part' },
  achtung: { icon: TriangleExclamationPoint, label: 'Achtung', tone: 'danger' },
};

function Callout({
  icon: Icon,
  label,
  tone,
  children,
}: {
  icon: LucideIcon;
  label: string;
  tone: Tone;
  children: ReactNode;
}) {
  const t = {
    primary: ['bg-primary-soft', 'text-primary-ink'],
    success: ['bg-success-soft', 'text-success-ink'],
    warning: ['bg-warning-soft', 'text-warning-ink'],
    danger: ['bg-danger-soft', 'text-danger-ink'],
    part: ['bg-part-soft', 'text-part-ink'],
  }[tone];
  return (
    <div className={cn('rounded-xl p-4', t[0])}>
      <div className={cn('mb-1.5 flex items-center gap-2 text-sm font-semibold', t[1])}>
        <Icon className="size-4" aria-hidden />
        {label}
      </div>
      {children}
    </div>
  );
}

/* ---------- Liste ---------- */

function ListBlock({ items, style }: { items: string[]; style: 'punkte' | 'nummern' | 'haken' }) {
  if (style === 'nummern')
    return (
      <ol className="space-y-2.5 text-[16.5px]">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-part-soft text-xs font-semibold text-part-ink">
              {i + 1}
            </span>
            <span className="leading-relaxed">
              <Inline text={it} />
            </span>
          </li>
        ))}
      </ol>
    );
  return (
    <ul className="space-y-2.5 text-[16.5px]">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          {style === 'haken' ? (
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-success-soft text-success-ink">
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
            </span>
          ) : (
            <span className="mt-[0.65em] size-2 shrink-0 rounded-full bg-part" aria-hidden />
          )}
          <span className="leading-relaxed">
            <Inline text={it} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Tabelle ---------- */

function TableBlock({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <figure>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface" data-noswipe>
        <table className="w-full text-left text-[14.5px]">
          <thead className="bg-surface-2">
            <tr>
              {head.map((h, i) => (
                <th key={i} scope="col" className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                  <Inline text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border">
                {r.map((c, j) => (
                  <td key={j} className={cn('px-3.5 py-2.5 align-top', j === 0 && 'font-medium')}>
                    <Inline text={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-fg-muted">{caption}</figcaption>}
    </figure>
  );
}

/* ---------- Vergleich ---------- */

function Compare({ left, right }: { left: CompareSide; right: CompareSide }) {
  const side = (s: CompareSide, accent: string) => (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className={cn('mb-0.5 h-1 w-10 rounded-full', accent)} aria-hidden />
      <div className="mt-2 text-lg font-semibold">{s.title}</div>
      {s.subtitle && <div className="text-sm text-fg-muted">{s.subtitle}</div>}
      <ul className="mt-3 space-y-1.5 text-[15px]">
        {s.points.map((p, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-fg-subtle" aria-hidden />
            <span>
              <Inline text={p} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
      {side(left, 'bg-part')}
      <span
        className="absolute top-1/2 left-1/2 z-10 hidden size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg text-xs font-semibold text-fg-muted sm:flex"
        aria-hidden
      >
        vs
      </span>
      {side(right, 'bg-primary')}
    </div>
  );
}

/* ---------- Schritte (Worked Example) ---------- */

function Steps({ title, steps }: { title?: string; steps: WorkedStep[] }) {
  const focus = useSettings((s) => s.learnMode) === 'fokus';
  const [shown, setShown] = useState(focus ? steps.length : 1);
  const all = shown >= steps.length;
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      {title && <div className="mb-4 font-semibold">{title}</div>}
      <ol className="relative space-y-4">
        {steps.slice(0, shown).map((s, i) => (
          <motion.li
            key={i}
            initial={i === 0 ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="relative flex gap-3.5"
          >
            {i < steps.length - 1 && (
              <span className="absolute top-8 bottom-[-1rem] left-[13px] w-px bg-border" aria-hidden />
            )}
            <span className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full bg-part text-sm font-semibold text-white dark:text-[#0c0e13]">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="font-semibold">{s.title}</div>
              <RichText text={s.text} className="mt-0.5 text-[15.5px] text-fg-muted" />
              {s.result && (
                <div className="mt-2 inline-flex max-w-full items-center rounded-lg bg-part-soft px-2.5 py-1 font-mono text-sm font-semibold break-all text-part-ink">
                  {s.result}
                </div>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
      {!all && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-sm text-fg-muted">
            Schritt {shown} von {steps.length} – überleg kurz, wie es weitergeht.
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShown(steps.length)}>
              Alle zeigen
            </Button>
            <Button variant="part" size="sm" onClick={() => setShown((n) => n + 1)}>
              Nächster Schritt
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Aufdecken ---------- */

function Reveal({ prompt, answer }: { prompt: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5">
      <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary-ink">
        <Lightbulb className="size-3.5" aria-hidden />
        Erst selbst überlegen
      </div>
      <RichText text={prompt} className="text-[16.5px] font-medium" />
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div
            key="a"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-xl bg-surface-2 p-4">
              <div className="mb-1.5 text-xs font-semibold tracking-wide text-fg-muted uppercase">Lösung</div>
              <RichText text={answer} className="text-[15.5px]" />
            </div>
          </motion.div>
        ) : (
          <motion.div key="b" exit={{ opacity: 0 }} className="mt-4">
            <Button variant="secondary" icon={Eye} onClick={() => setOpen(true)}>
              Antwort aufdecken
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Eselsbrücke ---------- */

type Seg = { text: string; part?: number };

function splitPhrase(phrase: string, parts: MnemonicPart[]): Seg[] {
  const segs: Seg[] = [];
  let cursor = 0;
  parts.forEach((p, i) => {
    let idx = phrase.indexOf(p.word, cursor);
    if (idx < 0) idx = phrase.toLowerCase().indexOf(p.word.toLowerCase(), cursor);
    if (idx < 0) return;
    if (idx > cursor) segs.push({ text: phrase.slice(cursor, idx) });
    segs.push({ text: phrase.slice(idx, idx + p.word.length), part: i });
    cursor = idx + p.word.length;
  });
  if (cursor < phrase.length) segs.push({ text: phrase.slice(cursor) });
  return segs;
}

function Mnemonic({ phrase, parts, note }: { phrase: string; parts: MnemonicPart[]; note?: string }) {
  const focus = useSettings((s) => s.learnMode) === 'fokus';
  const [open, setOpen] = useState<Set<number>>(() => new Set(focus ? parts.map((_, i) => i) : []));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const segs = splitPhrase(phrase, parts);
  const allOpen = open.size === parts.length;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-semibold text-warning-ink">
        <Sparkles className="size-3.5" aria-hidden />
        Eselsbrücke
      </div>

      {/* Buchstabenreihe */}
      <div className="mb-4 flex flex-wrap gap-1.5" aria-hidden>
        {parts.map((p, i) => (
          <span
            key={i}
            className={cn(
              'flex size-10 items-center justify-center rounded-xl text-lg font-bold transition-colors',
              open.has(i) ? 'bg-part text-white dark:text-[#0c0e13]' : 'bg-part-soft text-part-ink',
            )}
          >
            {p.key.toUpperCase()}
          </span>
        ))}
      </div>

      <p className="text-[17px] leading-loose">
        {segs.map((s, i) =>
          s.part === undefined ? (
            <span key={i}>{s.text}</span>
          ) : (
            <button
              key={i}
              type="button"
              onClick={() => toggle(s.part!)}
              aria-expanded={open.has(s.part)}
              className={cn(
                // -mx-1 gleicht das Padding aus: kein sichtbarer Abstand vor Satzzeichen („Economy ,“)
                '-mx-1 rounded-md px-1 py-0.5 font-semibold underline decoration-part/50 decoration-2 underline-offset-4 transition-colors hover:bg-part-soft',
                open.has(s.part) && 'bg-part-soft',
              )}
            >
              <span className="text-part-ink">{s.text.slice(0, parts[s.part].key.length)}</span>
              {s.text.slice(parts[s.part].key.length)}
            </button>
          ),
        )}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {parts.map((p, i) => (
          <AnimatePresence key={i} initial={false}>
            {open.has(i) && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-2.5 rounded-lg bg-surface-2 px-3 py-2 text-sm"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-part-soft text-xs font-bold text-part-ink">
                  {p.key.toUpperCase()}
                </span>
                <span>
                  <span className="font-medium">{p.word}</span>
                  <span className="text-fg-muted"> → {p.meaning}</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {note ? <p className="text-sm text-fg-muted">{note}</p> : <span />}
        {!focus && (
          <Button variant="ghost" size="sm" onClick={() => setOpen(allOpen ? new Set() : new Set(parts.map((_, i) => i)))}>
            {allOpen ? 'Alle verdecken' : 'Alle aufdecken'}
          </Button>
        )}
      </div>
      {!focus && open.size === 0 && (
        <p className="mt-1 text-xs text-fg-subtle">Tippe auf die markierten Wörter, um ihre Bedeutung aufzudecken.</p>
      )}
    </div>
  );
}
