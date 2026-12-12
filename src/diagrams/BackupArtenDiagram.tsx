/**
 * Backup-Arten im Wochenverlauf
 * -----------------------------
 * Sonntag Vollsicherung, danach Mo–Fr jeden Abend eine Sicherung. Jeden Tag ändern sich Daten (Blöcke A–G).
 * Umschalter: Vollsicherung | Inkrementell | Differenziell → was steckt in jeder Tagessicherung, wie groß ist sie?
 * Wiederherstellen: „Ausfall am …“ zeigt, welche Sicherungen in welcher Reihenfolge nötig sind.
 * Darunter: Vergleich (Speicherbedarf, Sicherungsdauer, Wiederherstellung) und das Archivbit.
 * Fokus-Modus: alle drei Arten untereinander, Wiederherstellung nach Ausfall am Freitag, Vergleich.
 *
 * Beispieltexte und Zahlen sind PLATZHALTER (vereinfachtes Modell) und können durch eigene Materialien ersetzt werden.
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Info, RotateCcw, Zap } from 'lucide-react';
import { Badge, Segmented } from '@/components/ui';
import { Inline } from '@/components/RichText';
import { cn } from '@/lib/cn';
import { DiagramFrame } from './shared';
import { pickProp, type DiagramProps } from './types';

const MODES = ['voll', 'inkrementell', 'differenziell'] as const;
type Mode = (typeof MODES)[number];

const MODE_INFO: Record<Mode, { name: string; short: string; rule: string }> = {
  voll: {
    name: 'Vollsicherung',
    short: 'Voll',
    rule: 'Jeden Tag werden **alle Daten** gesichert.',
  },
  inkrementell: {
    name: 'Inkrementell',
    short: 'Inkr.',
    rule: 'Nur die Änderungen seit der **letzten Sicherung** – egal, welcher Art.',
  },
  differenziell: {
    name: 'Differenziell',
    short: 'Diff.',
    rule: 'Alle Änderungen seit der **letzten Vollsicherung**. Wird jeden Tag größer.',
  },
};

interface Day {
  short: string;
  long: string;
  /** Neue oder geänderte Dateien an diesem Tag */
  changes: string[];
}

/** So = Vollsicherung, danach jeden Abend eine Sicherung */
const DAYS: Day[] = [
  { short: 'So', long: 'Sonntag', changes: [] },
  { short: 'Mo', long: 'Montag', changes: ['A', 'B'] },
  { short: 'Di', long: 'Dienstag', changes: ['C'] },
  { short: 'Mi', long: 'Mittwoch', changes: ['D', 'E'] },
  { short: 'Do', long: 'Donnerstag', changes: ['F'] },
  { short: 'Fr', long: 'Freitag', changes: ['G'] },
];

/** Modell: Datenbestand vom Sonntag („Basis“) und Größe je geändertem Block */
const BASIS_GB = 100;
const BLOCK_GB = 10;
const MAX_GB = BASIS_GB + DAYS.reduce((sum, d) => sum + d.changes.length, 0) * BLOCK_GB;

interface Backup {
  kind: Mode;
  basis: boolean;
  blocks: string[];
  gb: number;
}

function backupFor(mode: Mode, day: number): Backup {
  if (day === 0) return { kind: 'voll', basis: true, blocks: [], gb: BASIS_GB };
  const sinceFull = DAYS.slice(1, day + 1).flatMap((d) => d.changes);
  const blocks = mode === 'inkrementell' ? DAYS[day].changes : sinceFull;
  const basis = mode === 'voll';
  return { kind: mode, basis, blocks, gb: (basis ? BASIS_GB : 0) + blocks.length * BLOCK_GB };
}

/** Welche Sicherungen braucht man – in dieser Reihenfolge – nach einem Ausfall am Abend von `fail`? */
function restoreChain(mode: Mode, fail: number): number[] {
  if (mode === 'voll') return [fail];
  if (mode === 'differenziell') return [0, fail];
  return DAYS.slice(0, fail + 1).map((_, i) => i);
}

const weekTotal = (mode: Mode) => DAYS.reduce((sum, _, i) => sum + backupFor(mode, i).gb, 0);

/** ["A","B","C","D"] → „A bis D“, ["A","B"] → „A und B“ (geschützte Leerzeichen: bleibt in einer Zeile) */
function fmtBlocks(blocks: string[]): string {
  if (blocks.length >= 3) return `${blocks[0]}\u00a0bis\u00a0${blocks[blocks.length - 1]}`;
  return blocks.join('\u00a0und\u00a0');
}

/** „Vollsicherung: Basis + A und B, 120 GB“ – für Screenreader */
function describe(b: Backup): string {
  const parts = [b.basis ? 'Basis' : '', fmtBlocks(b.blocks)].filter(Boolean);
  return `${MODE_INFO[b.kind].name}: ${parts.join(' + ')}, ${b.gb} GB`;
}

function chunk<T>(list: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

export default function BackupArtenDiagram({ props, focus }: DiagramProps) {
  const [mode, setMode] = useState<Mode>(() => pickProp(props, 'start', MODES, 'voll'));
  return (
    <DiagramFrame
      title="Backup-Arten"
      className="@container"
      toolbar={
        focus ? undefined : (
          <Segmented
            size="sm"
            label="Backup-Art"
            value={mode}
            onChange={setMode}
            options={MODES.map((m) => ({ value: m, label: MODE_INFO[m].name }))}
          />
        )
      }
    >
      {focus ? <StaticAll /> : <Explore mode={mode} />}
    </DiagramFrame>
  );
}

/* ---------------- Bausteine ---------------- */

/** Ein geänderter Datenblock. `fresh`: an genau diesem Tag geändert (gefüllt), sonst früher (Umriss). */
function BlockChip({ letter, fresh }: { letter: string; fresh: boolean }) {
  return (
    <span
      className={cn(
        'flex size-[18px] items-center justify-center rounded-[5px] text-[10px] leading-none font-bold @md:size-[22px] @md:text-[11px]',
        fresh ? 'bg-part text-white dark:text-[#0c0e13]' : 'border border-part/60 bg-part-soft text-part-ink',
      )}
    >
      {letter}
    </span>
  );
}

function BasisChip() {
  return (
    <span className="flex h-[18px] w-[38px] items-center justify-center rounded-[5px] border border-border-strong bg-surface-3 text-[9px] leading-none font-semibold text-fg-muted @md:h-[22px] @md:w-[46px] @md:text-[10px]">
      Basis
    </span>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-fg-muted">
      <span className="inline-flex items-center gap-1.5">
        <BlockChip letter="A" fresh /> an diesem Tag geändert
      </span>
      <span className="inline-flex items-center gap-1.5">
        <BlockChip letter="A" fresh={false} /> früher geändert
      </span>
      <span className="inline-flex items-center gap-1.5">
        <BasisChip /> alle Daten vom So ({BASIS_GB} GB)
      </span>
      <span>je Buchstabe {BLOCK_GB} GB</span>
    </div>
  );
}

/**
 * Wochenleiste: je Tag Art der Sicherung, Inhalt als Stapel (neueste oben), Größe als Balken.
 * `fail`: Wiederherstellung nach Ausfall an diesem Abend → nötige Sicherungen nummeriert.
 */
function Timeline({
  mode,
  fail = null,
  selected = null,
  onSelect,
  dimUnneeded = true,
}: {
  mode: Mode;
  fail?: number | null;
  selected?: number | null;
  onSelect?: (day: number) => void;
  dimUnneeded?: boolean;
}) {
  const chain = fail === null ? [] : restoreChain(mode, fail);

  return (
    <div className="grid grid-cols-6 gap-1 @md:gap-1.5">
      {DAYS.map((d, i) => {
        const b = backupFor(mode, i);
        const order = chain.indexOf(i);
        const future = fail !== null && i > fail;
        const unneeded = fail !== null && !future && order === -1;
        const highlighted = order >= 0 || selected === i;
        const restoreNote =
          order >= 0 ? ` – wird als ${order + 1}. zurückgespielt` : unneeded ? ' – wird nicht gebraucht' : '';
        const label = future
          ? `${d.long}: nach dem Ausfall – noch keine Sicherung`
          : `${d.long}: ${describe(b)}${restoreNote}`;

        const content = (
          <>
            <span className="text-xs leading-none font-semibold">{d.short}</span>
            <span
              className={cn(
                'mt-1 rounded-[5px] px-1 text-[10px] leading-4 font-semibold',
                future && 'invisible',
                b.kind === 'voll' ? 'bg-fg text-surface' : 'bg-surface-3 text-fg-muted',
              )}
            >
              {MODE_INFO[b.kind].short}
            </span>
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'mt-1.5 flex h-[98px] flex-col-reverse items-center gap-[2px] @md:h-[118px]',
                future && 'invisible',
              )}
            >
              {b.basis && <BasisChip />}
              {chunk(b.blocks, 2).map((row) => (
                <span key={row.join('')} className="flex gap-[2px]">
                  {row.map((l) => (
                    <BlockChip key={l} letter={l} fresh={d.changes.includes(l)} />
                  ))}
                </span>
              ))}
            </motion.div>
            <span
              className={cn(
                'mt-1.5 h-1.5 w-[38px] overflow-hidden rounded-full bg-surface-3 @md:w-[46px]',
                future && 'invisible',
              )}
            >
              <span
                className="block h-full rounded-full bg-fg-muted transition-[width] duration-300"
                style={{ width: `${(b.gb / MAX_GB) * 100}%`, minWidth: 2 }}
              />
            </span>
            <span
              className={cn(
                'mt-1 text-[10px] leading-none whitespace-nowrap text-fg-muted tabular-nums',
                future && 'invisible',
              )}
            >
              {`${b.gb}\u202fGB`}
            </span>
            {order >= 0 && (
              <span className="absolute -top-2 -right-1.5 z-10 flex size-5 items-center justify-center rounded-full bg-part text-[11px] font-bold text-white shadow-sm dark:text-[#0c0e13]">
                {order + 1}
              </span>
            )}
          </>
        );

        const cls = cn(
          'relative flex min-w-0 flex-col items-center rounded-xl border px-0.5 pt-2 pb-1.5 transition-[opacity,box-shadow,border-color,background-color] duration-200',
          future ? 'border-dashed border-border-strong' : 'border-border bg-surface',
          highlighted && 'border-transparent bg-part-soft ring-2 ring-part',
          unneeded && dimUnneeded && 'opacity-45',
        );

        return onSelect ? (
          <button
            key={d.short}
            type="button"
            onClick={() => onSelect(i)}
            aria-pressed={selected === i}
            aria-label={label}
            className={cn(cls, !highlighted && !future && 'hover:border-part/50')}
          >
            {content}
          </button>
        ) : (
          <div key={d.short} className={cls} role="group" aria-label={label}>
            {content}
          </div>
        );
      })}
      {fail !== null && (
        <span
          className="flex items-center justify-center gap-0.5 pt-0.5 text-[10px] font-semibold text-danger-ink"
          style={{ gridColumnStart: fail + 1 }}
        >
          <Zap className="size-3 shrink-0" aria-hidden />
          Ausfall
        </span>
      )}
    </div>
  );
}

/** Erklärung zur Sicherung eines Tages */
function explain(mode: Mode, day: number): string {
  const b = backupFor(mode, day);
  if (day === 0) return `Basis: alle Daten, ${b.gb} GB. Darauf baut die ganze Woche auf.`;
  const firstDay = day === 1 ? ' Am ersten Tag nach der Vollsicherung sind inkrementell und differenziell gleich.' : '';
  if (mode === 'voll') return `Basis + ${fmtBlocks(b.blocks)}: wieder alle Daten, ${b.gb} GB.`;
  if (mode === 'inkrementell')
    return `Nur ${fmtBlocks(b.blocks)}: die Änderungen seit der letzten Sicherung (${DAYS[day - 1].long}), ${b.gb} GB.${firstDay}`;
  return `${fmtBlocks(b.blocks)}: alle Änderungen seit der Vollsicherung am Sonntag, ${b.gb} GB.${firstDay}`;
}

function restoreSentence(mode: Mode, fail: number): string {
  const day = DAYS[fail].long;
  if (mode === 'voll') return `Du spielst nur die Vollsicherung vom ${day} zurück – sie enthält schon alles.`;
  if (mode === 'differenziell')
    return `Du spielst die Vollsicherung vom Sonntag zurück und danach nur die differenzielle Sicherung vom ${day}.`;
  if (fail === 1) return 'Du spielst die Vollsicherung vom Sonntag zurück und danach die inkrementelle vom Montag.';
  return `Du spielst die Vollsicherung vom Sonntag zurück und danach jede inkrementelle Sicherung von Montag bis ${day} – lückenlos und der Reihe nach.`;
}

/** Zusammenfassung der Wiederherstellung: Anzahl, Satz, Reihenfolge */
function RestoreSummary({ mode, fail }: { mode: Mode; fail: number }) {
  const chain = restoreChain(mode, fail);
  const n = chain.length;
  const all = DAYS.slice(1, fail + 1).flatMap((d) => d.changes);
  return (
    <div>
      <Badge tone="part">
        {n} {n === 1 ? 'Sicherung' : 'Sicherungen'} nötig
      </Badge>
      <p className="mt-2 text-sm">{restoreSentence(mode, fail)}</p>
      <ol className="mt-2 flex flex-wrap items-center gap-1 text-xs" aria-label="Reihenfolge beim Zurückspielen">
        {chain.map((d, k) => (
          <li key={d} className="flex items-center gap-1">
            {k > 0 && <ArrowRight className="size-3 text-fg-subtle" aria-hidden />}
            <span className="inline-flex items-center gap-1 rounded-md bg-surface-2 px-1.5 py-0.5 whitespace-nowrap">
              <span className="font-bold text-part-ink">{k + 1}.</span> {DAYS[d].short}
              <span className="text-fg-muted">({MODE_INFO[backupFor(mode, d).kind].short})</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-fg-muted">
        Ergebnis: Stand vom {DAYS[fail].long}abend – Basis + {fmtBlocks(all)}.
      </p>
    </div>
  );
}

/* ---------------- Erkunden ---------------- */

function Explore({ mode }: { mode: Mode }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [fail, setFail] = useState<number | null>(null);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl bg-surface-2 px-3.5 py-2.5 text-sm">
        <p>
          <strong>{MODE_INFO[mode].name}:</strong> <Inline text={MODE_INFO[mode].rule} />
        </p>
        <span className="text-xs whitespace-nowrap text-fg-muted">
          Woche gesamt: <strong className="text-fg tabular-nums">{weekTotal(mode)} GB</strong>
        </span>
      </div>

      <div className="mt-4 grid items-start gap-5 @2xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div>
          <Timeline
            mode={mode}
            fail={fail}
            selected={selected}
            onSelect={(i) => {
              setSelected(i);
              setFail(null);
            }}
          />
          <div className="mt-3">
            <Legend />
          </div>
          <p className="mt-3 min-h-10 text-sm" aria-live="polite">
            {selected === null ? (
              <span className="text-fg-muted">Tippe auf einen Tag: Was steckt in dieser Sicherung?</span>
            ) : (
              <>
                <strong>
                  {DAYS[selected].long} · {MODE_INFO[backupFor(mode, selected).kind].name}:
                </strong>{' '}
                {explain(mode, selected)}
              </>
            )}
          </p>
        </div>

        <div className="rounded-xl border border-border p-3.5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <RotateCcw className="size-4 text-part-ink" aria-hidden />
            Wiederherstellen
          </div>
          <div className="mt-2.5 text-sm text-fg-muted">Der Server fällt aus am …</div>
          <div className="mt-1.5 grid grid-cols-5 gap-1.5" role="group" aria-label="Ausfall am">
            {DAYS.slice(1).map((d, k) => {
              const i = k + 1;
              const on = fail === i;
              return (
                <button
                  key={d.short}
                  type="button"
                  onClick={() => {
                    setFail(on ? null : i);
                    setSelected(null);
                  }}
                  aria-pressed={on}
                  aria-label={`Ausfall am ${d.long}`}
                  className={cn(
                    'h-8 rounded-lg border text-sm font-medium transition-colors',
                    on
                      ? 'border-transparent bg-part text-white dark:text-[#0c0e13]'
                      : 'border-border bg-surface-2 text-fg hover:bg-surface-3',
                  )}
                >
                  {d.short}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-fg-muted">
            Annahme: Gesichert wird jeden Abend, der Ausfall passiert danach. Fällt der Server schon tagsüber aus, gibt
            es die Sicherung dieses Tages noch nicht.
          </p>
          <div className="mt-3 border-t border-border pt-3" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {fail === null ? (
                <motion.p
                  key="leer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-fg-muted"
                >
                  Wähle einen Tag. Dann siehst du, welche Sicherungen du zurückspielen musst – und in welcher
                  Reihenfolge.
                </motion.p>
              ) : (
                <motion.div
                  key={`${mode}-${fail}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <RestoreSummary mode={mode} fail={fail} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Comparison mode={mode} />
    </div>
  );
}

/* ---------------- Vergleich + Archivbit ---------------- */

type Rating = 'gut' | 'mittel' | 'schlecht';

const RATING_CLS: Record<Rating, string> = {
  gut: 'text-success-ink',
  mittel: 'text-warning-ink',
  schlecht: 'text-danger-ink',
};

const COMPARE: { label: string; cells: Record<Mode, [string, Rating]> }[] = [
  {
    label: 'Speicher\u00adbedarf',
    cells: { voll: ['hoch', 'schlecht'], inkrementell: ['gering', 'gut'], differenziell: ['mittel, wächst', 'mittel'] },
  },
  {
    label: 'Sicherungs\u00addauer',
    cells: { voll: ['lang', 'schlecht'], inkrementell: ['kurz', 'gut'], differenziell: ['mittel, wächst', 'mittel'] },
  },
  {
    label: 'Wieder\u00adherstellung',
    cells: {
      voll: ['schnell: 1\u00a0Sicherung', 'gut'],
      inkrementell: ['aufwendig: Voll + alle Inkr.', 'schlecht'],
      differenziell: ['mittel: Voll + letzte Diff.', 'mittel'],
    },
  },
];

function Comparison({ mode }: { mode?: Mode }) {
  return (
    <div className="mt-5 grid gap-4 @2xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <table className="w-full border-separate border-spacing-0 text-left text-xs">
        <caption className="sr-only">Vergleich der drei Backup-Arten</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[28%] pb-1.5 font-medium text-fg-subtle">
              Vergleich
            </th>
            {MODES.map((m) => (
              <th
                key={m}
                scope="col"
                className={cn(
                  'rounded-t-lg px-1.5 pt-1.5 pb-1.5 font-semibold',
                  m === mode && 'bg-part-soft text-part-ink',
                )}
              >
                <span className="@md:hidden">{MODE_INFO[m].short}</span>
                <span className="hidden @md:inline">{MODE_INFO[m].name}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((row, r) => (
            <tr key={row.label}>
              <th scope="row" className="border-t border-border py-2 pr-1.5 align-top font-medium text-fg-muted">
                {row.label}
              </th>
              {MODES.map((m) => {
                const [text, rating] = row.cells[m];
                return (
                  <td
                    key={m}
                    className={cn(
                      'border-t border-border px-1.5 py-2 align-top',
                      m === mode && 'bg-part-soft',
                      m === mode && r === COMPARE.length - 1 && 'rounded-b-lg',
                    )}
                  >
                    <span className={cn('font-medium', RATING_CLS[rating])}>{text}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="rounded-xl bg-surface-2 p-3.5 text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <Info className="size-4 text-fg-muted" aria-hidden />
          Archivbit
        </div>
        <p className="mt-1 text-fg-muted">
          Dieses Datei-Attribut wird gesetzt, wenn eine Datei neu ist oder geändert wurde.{' '}
          <strong className="text-fg">Voll</strong> und <strong className="text-fg">Inkrementell</strong> setzen es nach
          der Sicherung zurück, <strong className="text-fg">Differenziell nicht</strong>. Darum sichert Differenziell
          jeden Tag wieder alles seit der letzten Vollsicherung.
        </p>
      </div>
    </div>
  );
}

/* ---------------- Fokus: alle drei Arten ---------------- */

const FOCUS_FAIL = DAYS.length - 1; // Freitag

function StaticAll() {
  return (
    <div>
      <Legend />
      <div className="mt-4 space-y-4">
        {MODES.map((m) => {
          const n = restoreChain(m, FOCUS_FAIL).length;
          return (
            <section
              key={m}
              aria-label={MODE_INFO[m].name}
              className="grid items-center gap-3 border-t border-border pt-4 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] @2xl:gap-4 @2xl:rounded-xl @2xl:border @2xl:p-3.5"
            >
              <div className="text-sm">
                <div className="font-semibold">{MODE_INFO[m].name}</div>
                <p className="mt-0.5 text-fg-muted">
                  <Inline text={MODE_INFO[m].rule} />
                </p>
                <p className="mt-2 text-xs text-fg-muted">
                  Woche gesamt: <strong className="text-fg tabular-nums">{weekTotal(m)} GB</strong>
                </p>
                <p className="mt-2">
                  <span className="font-medium">Ausfall am Freitag:</span>{' '}
                  <strong className="text-part-ink">
                    {n} {n === 1 ? 'Sicherung' : 'Sicherungen'}
                  </strong>{' '}
                  <span className="text-fg-muted">
                    –{' '}
                    {restoreChain(m, FOCUS_FAIL)
                      .map((d) => DAYS[d].short)
                      .join(' → ')}
                  </span>
                </p>
              </div>
              <Timeline mode={m} fail={FOCUS_FAIL} dimUnneeded={false} />
            </section>
          );
        })}
      </div>
      <Comparison />
    </div>
  );
}
