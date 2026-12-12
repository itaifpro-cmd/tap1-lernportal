/**
 * Bit-Schalter: acht Bits an- und ausschalten
 * -------------------------------------------
 * Live-Anzeige: Dezimal, Binär (zwei Nibbles) und Hexadezimal – plus Summenzeile „128 + 32 + … = 173“.
 * Challenge: Zielzahl einstellen (Prop `ziel` oder Zufallszahl 1–255).
 * Fokus-Modus: keine Challenge, dafür immer der Rechenweg Dezimal → Binär.
 *
 * Beispieltexte sind PLATZHALTER und können durch eigene Materialien ersetzt werden.
 */
import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, ListOrdered, RotateCcw, Shuffle, Target } from 'lucide-react';
import { Badge, Button, Segmented } from '@/components/ui';
import { cn } from '@/lib/cn';
import { DiagramFrame } from './shared';
import type { DiagramProps } from './types';

/** Stellenwerte von Bit 7 (links) bis Bit 0 (rechts) */
const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];
const POWERS = ['2⁷', '2⁶', '2⁵', '2⁴', '2³', '2²', '2¹', '2⁰'];
const HEX = '0123456789ABCDEF';
/** Startwert im Fokus-Modus – passt zum Beispiel im Rechenweg */
const EXAMPLE = 173;

type Mode = 'frei' | 'challenge';

const bin8 = (v: number) => v.toString(2).padStart(8, '0');
const nibbles = (v: number) => `${bin8(v).slice(0, 4)} ${bin8(v).slice(4)}`;
const hex2 = (v: number) => v.toString(16).toUpperCase().padStart(2, '0');
const termsOf = (v: number) => PLACES.filter((p) => (v & p) !== 0);

function readZiel(props?: Record<string, unknown>): number | null {
  const raw = props?.ziel;
  const v = typeof raw === 'string' && /^\d{1,3}$/.test(raw.trim()) ? Number(raw) : raw;
  // 0 wäre sofort gelöst (alle Bits starten aus), deshalb erst ab 1
  return typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 255 ? v : null;
}

/** Zufallszahl 1–255, die keiner der übergebenen Zahlen entspricht */
function randomTarget(...avoid: number[]): number {
  let n = 1 + Math.floor(Math.random() * 255);
  while (avoid.includes(n)) n = 1 + Math.floor(Math.random() * 255);
  return n;
}

export default function BitSchalterDiagram({ props, focus }: DiagramProps) {
  // Beim Umschalten des Fokus-Modus neu starten (andere Startwerte)
  return <BitSchalter key={focus ? 'fokus' : 'aktiv'} ziel={readZiel(props)} focus={focus} />;
}

function BitSchalter({ ziel, focus }: { ziel: number | null; focus: boolean }) {
  const [value, setValue] = useState(focus ? EXAMPLE : 0);
  const [mode, setMode] = useState<Mode>(ziel !== null ? 'challenge' : 'frei');
  const [target, setTarget] = useState(() => ziel ?? randomTarget(0));
  const [solved, setSolved] = useState(0);
  /** Ziel, für das der Treffer schon gezählt wurde (kein Doppelzählen beim Hin- und Herschalten) */
  const [countedFor, setCountedFor] = useState<number | null>(null);
  const [showWay, setShowWay] = useState(false);

  const challenge = !focus && mode === 'challenge';
  const hit = challenge && value === target;

  const toggle = (p: number) => {
    const next = value ^ p;
    setValue(next);
    if (challenge && next === target && countedFor !== target) {
      setSolved((s) => s + 1);
      setCountedFor(target);
    }
  };

  const newTarget = () => {
    setTarget((t) => randomTarget(t, 0));
    setCountedFor(null);
    setValue(0);
  };

  const changeMode = (m: Mode) => {
    setMode(m);
    if (m === 'challenge' && target === value) setTarget(randomTarget(target, value));
  };

  return (
    <DiagramFrame
      title="Bit-Schalter"
      className="@container"
      toolbar={
        focus ? undefined : (
          <Segmented
            size="sm"
            label="Bit-Schalter-Modus"
            value={mode}
            onChange={changeMode}
            options={[
              { value: 'frei', label: 'Frei üben' },
              { value: 'challenge', label: 'Challenge', icon: Target },
            ]}
          />
        )
      }
    >
      <div className="mx-auto max-w-[46rem]">
        {challenge && (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={hit ? 'treffer' : `ziel-${target}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              className={cn(
                'mb-5 flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-xl p-3 @md:px-4',
                hit ? 'bg-success-soft' : 'border border-part/40 bg-part-soft',
              )}
              aria-live="polite"
            >
              <div className="flex min-w-[13rem] flex-1 items-center gap-3">
                {hit ? (
                  <>
                    <CircleCheck className="size-7 shrink-0 text-success-ink" aria-hidden />
                    <div className="min-w-0">
                      <div className="font-semibold text-success-ink">Richtig! Das ist die {target}.</div>
                      <div className="font-mono text-sm text-fg-muted">
                        {target} = {nibbles(target)} = 0x{hex2(target)}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <Target className="size-7 shrink-0 text-part-ink" aria-hidden />
                    <div className="min-w-0">
                      <div className="text-lg leading-tight font-semibold">
                        Stelle <span className="font-mono text-part-ink">{target}</span> ein
                      </div>
                      <div className="text-xs text-fg-muted">Tipp: Fang links beim größten Wert an.</div>
                    </div>
                  </>
                )}
              </div>
              <div className="ml-auto flex items-center gap-2">
                {solved > 0 && <Badge tone="success">{solved} geschafft</Badge>}
                {hit ? (
                  <Button variant="part" size="sm" icon={Shuffle} onClick={newTarget}>
                    Neue Zahl
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" icon={Shuffle} onClick={newTarget}>
                    Andere Zahl
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        <Toggles value={value} onToggle={toggle} animate={!focus} />
        <SumLine value={value} />
        <Readouts value={value} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-fg-muted">
            {focus
              ? 'Tippe auf ein Bit – Anzeige und Rechenweg passen sich an.'
              : 'Tippe auf ein Bit, um es umzuschalten.'}
          </p>
          <div className="flex flex-wrap gap-2">
            {!focus && (
              <Button
                variant={showWay ? 'secondary' : 'ghost'}
                size="sm"
                icon={ListOrdered}
                aria-pressed={showWay}
                onClick={() => setShowWay((s) => !s)}
              >
                Rechenweg
              </Button>
            )}
            <Button variant="secondary" size="sm" icon={RotateCcw} disabled={value === 0} onClick={() => setValue(0)}>
              Alle aus
            </Button>
          </div>
        </div>

        {(focus || showWay) && <Rechenweg value={value} />}
      </div>
    </DiagramFrame>
  );
}

/* ---------------- Schalter ---------------- */

function Toggles({ value, onToggle, animate }: { value: number; onToggle: (p: number) => void; animate: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 @md:gap-6">
      {[0, 1].map((nib) => {
        const nibVal = nib === 0 ? value >> 4 : value & 15;
        return (
          <div key={nib} className="min-w-0">
            <div className="grid grid-cols-4 gap-1 @sm:gap-1.5 @md:gap-2">
              {PLACES.slice(nib * 4, nib * 4 + 4).map((p, j) => {
                const i = nib * 4 + j;
                const on = (value & p) !== 0;
                const digit = on ? 1 : 0;
                return (
                  <div key={p} className="flex min-w-0 flex-col items-center gap-1">
                    <span className="text-[10px] leading-none text-fg-subtle @md:text-[11px]">{POWERS[i]}</span>
                    <button
                      type="button"
                      onClick={() => onToggle(p)}
                      aria-pressed={on}
                      aria-label={`Bit ${7 - i}, Wert ${p}, ${on ? 'an' : 'aus'}`}
                      className={cn(
                        'relative flex h-14 w-full items-center justify-center overflow-hidden rounded-xl border font-mono text-2xl font-bold transition-colors duration-150 @md:h-[4.5rem] @md:text-3xl',
                        on
                          ? 'border-transparent bg-part text-white shadow-sm dark:text-[#0c0e13]'
                          : 'border-border-strong bg-surface-2 text-fg-subtle hover:border-part/60 hover:text-fg',
                      )}
                    >
                      {animate ? (
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={digit}
                            initial={{ y: on ? 16 : -16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: on ? -16 : 16, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                          >
                            {digit}
                          </motion.span>
                        </AnimatePresence>
                      ) : (
                        <span>{digit}</span>
                      )}
                    </button>
                    <span
                      className={cn(
                        'text-xs font-semibold tabular-nums transition-colors @md:text-sm',
                        on ? 'text-part-ink' : 'text-fg-muted',
                      )}
                    >
                      {p}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Klammer: vier Bits = ein Nibble = eine Hex-Ziffer */}
            <div className="mx-2 mt-1.5 h-2 rounded-b-md border-x-2 border-b-2 border-border-strong" aria-hidden />
            <div className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-1.5 font-mono text-xs @md:text-sm">
              <span>{bin8(value).slice(nib * 4, nib * 4 + 4)}</span>
              <span className="text-fg-muted">= {nibVal}</span>
              <span className="text-fg-muted">→</span>
              <span className="font-bold text-part-ink">
                <span className="sr-only">Hex-Ziffer </span>
                {HEX[nibVal]}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Anzeige ---------------- */

function SumLine({ value }: { value: number }) {
  const terms = termsOf(value);
  return (
    <div
      className="mt-4 flex min-h-11 flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-xl border border-border px-3 py-2 font-mono text-sm @md:text-base"
      aria-live="polite"
      aria-atomic="true"
    >
      {terms.length === 0 ? (
        <span className="font-sans text-fg-muted">Alle Bits aus</span>
      ) : (
        terms.map((t, i) => (
          <span key={t} className="whitespace-nowrap">
            {i > 0 && <span className="text-fg-subtle">+</span>} {t}
          </span>
        ))
      )}
      <span className="whitespace-nowrap">
        <span className="text-fg-subtle">=</span> <strong className="font-bold text-part-ink">{value}</strong>
      </span>
    </div>
  );
}

function Readout({
  label,
  base,
  children,
  className,
}: {
  label: string;
  base: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('rounded-xl bg-surface-2 px-3 py-2.5', className)}>
      <div className="text-[11px] font-medium tracking-wide text-fg-subtle uppercase">{label}</div>
      <div className="mt-0.5 font-mono text-xl font-semibold tabular-nums @md:text-2xl">{children}</div>
      <div className="text-[11px] text-fg-muted">{base}</div>
    </div>
  );
}

function Readouts({ value }: { value: number }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-2 @lg:grid-cols-3">
      <Readout label="Binär" base="Basis 2 · zwei Nibbles" className="col-span-2 @lg:col-span-1">
        {nibbles(value)}
      </Readout>
      <Readout label="Dezimal" base="Basis 10">
        {value}
      </Readout>
      <Readout label="Hexadezimal" base="Basis 16">
        <span className="text-fg-subtle">0x</span>
        {hex2(value)}
      </Readout>
    </div>
  );
}

/* ---------------- Rechenweg ---------------- */

function Rechenweg({ value }: { value: number }) {
  let rest = value;
  const rows = PLACES.map((p, i) => {
    const before = rest;
    const fits = before >= p;
    if (fits) rest -= p;
    return { p, i, before, fits, after: rest };
  });
  const terms = termsOf(value);

  return (
    <div className="mt-5 rounded-xl border border-border p-3.5 @md:p-4">
      <div className="text-sm font-semibold">So rechnest du {value} in Binär um</div>
      <p className="mt-1 text-sm text-fg-muted">
        Prüfe von links nach rechts: Passt der Stellenwert in den Rest? Dann Bit = 1 und abziehen. Sonst Bit = 0.
      </p>
      <ol className="mt-3 grid gap-1 @xl:grid-flow-col @xl:grid-rows-4 @xl:gap-x-4">
        {rows.map((r) => (
          <li
            key={r.p}
            className="flex items-center gap-2.5 rounded-lg bg-surface-2/70 p-1 font-mono text-xs @md:text-sm"
          >
            <span className="w-10 shrink-0 rounded-md bg-surface-3 py-0.5 text-center font-semibold text-fg-muted @md:w-11">
              <span className="sr-only">Stellenwert </span>
              {r.p}
            </span>
            {r.fits ? (
              <span className="min-w-0 flex-1">
                {r.before} − {r.p} = {r.after}
              </span>
            ) : (
              <span className="min-w-0 flex-1 text-fg-muted">
                {r.before} &lt; {r.p} <span className="font-sans">→ passt nicht</span>
              </span>
            )}
            <span
              className={cn(
                'flex size-6 shrink-0 items-center justify-center rounded-md text-sm font-bold',
                r.fits ? 'bg-part text-white dark:text-[#0c0e13]' : 'bg-surface-3 text-fg-muted',
              )}
            >
              <span className="sr-only">Bit {7 - r.i} = </span>
              {r.fits ? 1 : 0}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm">
        Die Bits von oben nach unten gelesen: <span className="font-mono font-semibold">{nibbles(value)}</span>
        {terms.length > 0 && (
          <span className="text-fg-muted">
            {' '}
            · Probe:{' '}
            <span className="font-mono">
              {terms.join(' + ')} = {value}
            </span>
          </span>
        )}
      </p>
    </div>
  );
}
