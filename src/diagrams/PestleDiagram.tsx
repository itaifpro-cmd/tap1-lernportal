/**
 * PESTLE-Diagramm mit drei Ansichten
 * ----------------------------------
 * erkunden – sechs Bereiche rund um das Projekt, antippen zeigt IT-Beispiele
 * kette    – Eselsbrücke als Kette P → E → S → T → L → E, Glied für Glied
 * swot     – SWOT-Matrix in der Mitte, PESTLE-Buchstaben außen um die externen Felder
 *
 * Beispieltexte sind PLATZHALTER (recherchiert) und können durch eigene Materialien ersetzt werden.
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { Button, Segmented } from '@/components/ui';
import { Inline } from '@/components/RichText';
import { cn } from '@/lib/cn';
import { DiagramFrame, ExploreCounter, useExplored } from './shared';
import { pickProp, type DiagramProps } from './types';

const MODES = ['erkunden', 'kette', 'swot'] as const;
type Mode = (typeof MODES)[number];

interface Factor {
  id: string;
  letter: string;
  /** Wort aus der Eselsbrücke (Politics, Economy, …) */
  word: string;
  en: string;
  de: string;
  question: string;
  examples: string[];
  chance: string;
  risk: string;
}

const FACTORS: Factor[] = [
  {
    id: 'p',
    letter: 'P',
    word: 'Politics',
    en: 'Political',
    de: 'Politisch',
    question: 'Was plant oder fördert die Politik?',
    examples: ['Förderprogramme für Digitalisierung', 'Steuern und Abschreibungsregeln', 'Handelsabkommen und Zölle'],
    chance: 'Förderung für neue Hardware',
    risk: 'Zölle verteuern importierte Geräte',
  },
  {
    id: 'e1',
    letter: 'E',
    word: 'Economy',
    en: 'Economic',
    de: 'Wirtschaftlich',
    question: 'Wie entwickeln sich Preise, Kosten und Nachfrage?',
    examples: ['Steigende Chip- und Energiepreise', 'Fachkräftemangel', 'Zinsen beeinflussen Leasingraten'],
    chance: 'Sinkende Cloud-Preise',
    risk: 'Steigende Strompreise',
  },
  {
    id: 's',
    letter: 'S',
    word: 'Social',
    en: 'Social',
    de: 'Gesellschaftlich',
    question: 'Was wollen und wie arbeiten die Menschen?',
    examples: ['Wunsch nach Homeoffice', 'Demografischer Wandel', 'Digitale Kompetenzen der Belegschaft'],
    chance: 'Homeoffice macht den Betrieb attraktiv',
    risk: 'Wenig IT-Wissen bei Nutzenden',
  },
  {
    id: 't',
    letter: 'T',
    word: 'Technology',
    en: 'Technological',
    de: 'Technologisch',
    question: 'Welche neue Technik kommt auf uns zu?',
    examples: ['Cloud-Dienste und KI', 'Neue Funkstandards (z. B. Wi-Fi 7)', 'Kürzere Produktzyklen'],
    chance: 'KI-Tools beschleunigen den Support',
    risk: 'Neue Angriffe, z. B. KI-Phishing',
  },
  {
    id: 'l',
    letter: 'L',
    word: 'Laws',
    en: 'Legal',
    de: 'Rechtlich',
    question: 'Welche Regeln müssen wir verbindlich einhalten?',
    examples: ['DSGVO', 'Arbeitsstättenverordnung (Bildschirmarbeit)', 'Lizenz- und Urheberrecht'],
    chance: 'Klare Regeln schaffen Vertrauen',
    risk: 'Bußgelder bei Datenschutzverstößen',
  },
  {
    id: 'e2',
    letter: 'E',
    word: 'Environment',
    en: 'Environmental',
    de: 'Ökologisch',
    question: 'Wie wirkt sich das auf Umwelt und Klima aus?',
    examples: ['Energieverbrauch von Rechenzentren', 'Elektroschrott und Recycling', 'CO₂-Ziele des Unternehmens'],
    chance: 'Effiziente Geräte senken Kosten und CO₂',
    risk: 'Strengere Auflagen für Rechenzentren',
  },
];

export default function PestleDiagram({ props, focus }: DiagramProps) {
  const [mode, setMode] = useState<Mode>(() => pickProp(props, 'start', MODES, 'erkunden'));
  return (
    <DiagramFrame
      title="PESTLE"
      toolbar={
        <Segmented
          size="sm"
          label="PESTLE-Ansicht"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'erkunden', label: 'Erkunden' },
            { value: 'kette', label: 'Kette' },
            { value: 'swot', label: 'Mit SWOT' },
          ]}
        />
      }
    >
      {mode === 'erkunden' && (focus ? <ExploreStatic /> : <ExploreRing />)}
      {mode === 'kette' && <Chain focus={focus} />}
      {mode === 'swot' && <SwotView focus={focus} />}
    </DiagramFrame>
  );
}

/* ---------------- Erkunden ---------------- */

function ExploreRing() {
  const [active, setActive] = useState<string | null>(null);
  const { seen, mark } = useExplored();
  const current = FACTORS.find((f) => f.id === active);

  return (
    <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative mx-auto aspect-square w-full max-w-[320px]">
        {/* Verbindungslinien */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          {FACTORS.map((f, i) => {
            const a = ((i * 60 - 90) * Math.PI) / 180;
            const on = active === f.id;
            return (
              <line
                key={f.id}
                x1={50 + 38 * Math.cos(a)}
                y1={50 + 38 * Math.sin(a)}
                x2={50 + 21 * Math.cos(a)}
                y2={50 + 21 * Math.sin(a)}
                stroke={on ? 'var(--part)' : 'var(--border-strong)'}
                strokeWidth={on ? 1.2 : 0.6}
                strokeDasharray={on ? undefined : '1.5 1.5'}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        {/* Mitte */}
        <div className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full border border-border bg-surface-2 text-center">
          <span className="text-[11px] font-medium tracking-wide text-fg-subtle uppercase">Mitte</span>
          <span className="px-2 text-sm leading-tight font-semibold">Dein Projekt</span>
        </div>
        {/* Buchstaben */}
        {FACTORS.map((f, i) => {
          const a = ((i * 60 - 90) * Math.PI) / 180;
          const isActive = active === f.id;
          const wasSeen = seen.has(f.id);
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setActive(f.id);
                mark(f.id);
              }}
              aria-pressed={isActive}
              aria-label={`${f.letter} ${f.word}: ${f.en} – ${f.de}`}
              className={cn(
                'absolute flex size-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border text-center transition-all duration-200',
                isActive
                  ? 'scale-110 border-transparent bg-part text-white shadow-pop dark:text-[#0c0e13]'
                  : wasSeen
                    ? 'border-part/40 bg-part-soft text-part-ink hover:scale-105'
                    : 'border-border bg-surface text-fg shadow-card hover:scale-105 hover:border-part/50',
              )}
              style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }}
            >
              <span className="text-xl leading-none font-bold sm:text-2xl">{f.letter}</span>
              <span className="mt-1 hidden text-[9px] leading-none font-medium opacity-80 min-[360px]:block sm:text-[10px]">
                {f.word}
              </span>
              {wasSeen && !isActive && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-success text-white">
                  <Check className="size-2.5" strokeWidth={4} aria-hidden />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="min-h-[200px]">
        <AnimatePresence mode="wait" initial={false}>
          {current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              aria-live="polite"
            >
              <FactorDetail f={current} />
            </motion.div>
          ) : (
            <motion.div
              key="leer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed border-border-strong p-5 text-center text-sm text-fg-muted"
            >
              <span className="mb-1 font-medium text-fg">Sechs Brillen für das Umfeld</span>
              Tippe auf einen Buchstaben. Jeder steht für einen Bereich, der dein Projekt von außen beeinflusst.
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-4">
          <ExploreCounter seen={seen.size} total={FACTORS.length} />
        </div>
      </div>
    </div>
  );
}

function FactorDetail({ f }: { f: Factor }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-part text-lg font-bold text-white dark:text-[#0c0e13]">
          {f.letter}
        </span>
        <div>
          <div className="font-semibold">{f.en}</div>
          <div className="text-sm text-fg-muted">{f.de}</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-fg-muted italic">„{f.question}“</p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {f.examples.map((e) => (
          <li key={e} className="flex gap-2">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-part" aria-hidden />
            {e}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExploreStatic() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {FACTORS.map((f) => (
        <div key={f.id} className="rounded-xl border border-border bg-surface-2/60 p-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-part-soft font-bold text-part-ink">
              {f.letter}
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{f.en}</div>
              <div className="text-xs text-fg-muted">{f.de}</div>
            </div>
          </div>
          <ul className="mt-2.5 space-y-1 text-sm text-fg-muted">
            {f.examples.map((e) => (
              <li key={e}>· {e}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Kette (Eselsbrücke) ---------------- */

const CHAIN = [
  '**Politics** steuert die **Economy**,',
  'die Economy prägt das **Social** Life,',
  'die Gesellschaft treibt die **Technology**,',
  'neue Technik braucht **Laws** –',
  'und Gesetze schützen das **Environment**.',
];

function Chain({ focus }: { focus: boolean }) {
  const [step, setStep] = useState(focus ? CHAIN.length : 0);
  const [hidden, setHidden] = useState(false);
  const done = step >= CHAIN.length;

  return (
    <div>
      {/* Buchstabenkette */}
      <div className="flex items-center justify-center gap-1 sm:gap-2" aria-label="P, E, S, T, L, E">
        {FACTORS.map((f, i) => {
          const lit = i <= step;
          return (
            <div key={f.id} className="flex items-center gap-1 sm:gap-2">
              {i > 0 && (
                <ArrowRight
                  className={cn('size-3.5 transition-colors sm:size-4', i <= step ? 'text-part' : 'text-border-strong')}
                  aria-hidden
                />
              )}
              <motion.div
                initial={false}
                animate={{ scale: i === step && !done ? 1.12 : 1 }}
                className={cn(
                  'flex size-10 flex-col items-center justify-center rounded-xl border font-bold transition-colors sm:size-12 sm:text-lg',
                  lit
                    ? 'border-transparent bg-part text-white dark:text-[#0c0e13]'
                    : 'border-border bg-surface-2 text-fg-subtle',
                )}
              >
                {f.letter}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Satz */}
      <div className="relative mt-5 min-h-[120px] rounded-xl bg-surface-2 p-4 text-[17px] leading-relaxed">
        <p className={cn('transition-[filter] duration-300', hidden && 'blur-md select-none')} aria-hidden={hidden}>
          {CHAIN.map((part, i) => (
            <AnimatePresence key={i} initial={false}>
              {i < step && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mr-1 inline"
                >
                  <Inline text={part} />{' '}
                </motion.span>
              )}
            </AnimatePresence>
          ))}
          {step === 0 && <span className="text-fg-muted">Starte mit dem ersten Glied: Politics …</span>}
        </p>
        {hidden && (
          <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm font-medium">
            Sag die Kette jetzt laut auf – ohne hinzusehen.
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-fg-muted">
          {done ? 'Kette komplett – jetzt selbst testen.' : `Glied ${step + 1} von ${CHAIN.length + 1}`}
        </span>
        <div className="flex gap-2">
          {!done && (
            <>
              <Button variant="ghost" size="sm" onClick={() => setStep(CHAIN.length)}>
                Alles zeigen
              </Button>
              <Button variant="part" size="sm" iconRight={ArrowRight} onClick={() => setStep((s) => s + 1)}>
                Nächstes Glied
              </Button>
            </>
          )}
          {done && (
            <>
              {!focus && (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={RotateCcw}
                  onClick={() => {
                    setStep(0);
                    setHidden(false);
                  }}
                >
                  Von vorn
                </Button>
              )}
              <Button variant="secondary" size="sm" icon={hidden ? Eye : EyeOff} onClick={() => setHidden((h) => !h)}>
                {hidden ? 'Aufdecken' : 'Verdecken & testen'}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- SWOT mit PESTLE außen ---------------- */

type Quadrant = 'S' | 'W' | 'O' | 'T';

const QUADRANTS: Record<
  Quadrant,
  { name: string; de: string; side: 'intern' | 'extern'; examples: string[]; cls: string; ink: string }
> = {
  S: {
    name: 'Strengths',
    de: 'Stärken',
    side: 'intern',
    examples: ['Erfahrenes IT-Team', 'Eigenes Rechenzentrum'],
    cls: 'bg-success-soft',
    ink: 'text-success-ink',
  },
  W: {
    name: 'Weaknesses',
    de: 'Schwächen',
    side: 'intern',
    examples: ['Veraltete Server', 'Kaum Dokumentation'],
    cls: 'bg-warning-soft',
    ink: 'text-warning-ink',
  },
  O: {
    name: 'Opportunities',
    de: 'Chancen',
    side: 'extern',
    examples: ['Förderprogramm (P)', 'Günstige Cloud-Dienste (E, T)'],
    cls: 'bg-primary-soft',
    ink: 'text-primary-ink',
  },
  T: {
    name: 'Threats',
    de: 'Risiken',
    side: 'extern',
    examples: ['Steigende Strompreise (E)', 'DSGVO-Bußgelder (L)'],
    cls: 'bg-danger-soft',
    ink: 'text-danger-ink',
  },
};

function SwotView({ focus }: { focus: boolean }) {
  const [sel, setSel] = useState<{ kind: 'q'; id: Quadrant } | { kind: 'f'; id: string } | null>(null);
  const factor = sel?.kind === 'f' ? FACTORS.find((f) => f.id === sel.id) : undefined;
  const externHighlight = sel?.kind === 'f';

  const letterBtn = (f: Factor) => {
    const on = sel?.kind === 'f' && sel.id === f.id;
    return (
      <button
        key={f.id}
        type="button"
        disabled={focus}
        onClick={() => setSel({ kind: 'f', id: f.id })}
        aria-pressed={on}
        aria-label={`${f.letter} – ${f.en}: Chance und Risiko anzeigen`}
        className={cn(
          'flex size-9 items-center justify-center rounded-lg border text-sm font-bold transition-all sm:size-10',
          on
            ? 'scale-110 border-transparent bg-part text-white dark:text-[#0c0e13]'
            : 'border-part/40 bg-part-soft text-part-ink hover:scale-105 disabled:hover:scale-100',
        )}
      >
        {f.letter}
      </button>
    );
  };

  const quadrant = (id: Quadrant) => {
    const q = QUADRANTS[id];
    const on = sel?.kind === 'q' && sel.id === id;
    const glow = externHighlight && q.side === 'extern';
    const dim = externHighlight && q.side === 'intern';
    return (
      <button
        type="button"
        disabled={focus}
        onClick={() => setSel({ kind: 'q', id })}
        aria-pressed={on}
        className={cn(
          'relative flex min-h-[92px] flex-col items-start rounded-xl p-3 text-left transition-all duration-200 sm:min-h-[110px]',
          q.cls,
          on && 'ring-2 ring-fg/70',
          glow && 'ring-2 ring-part',
          dim && 'opacity-40',
        )}
      >
        <span className={cn('text-2xl leading-none font-bold', q.ink)}>{id}</span>
        <span className="mt-1 text-sm font-semibold">{q.de}</span>
        <span className="text-[11px] text-fg-muted">{q.name}</span>
        {focus && (
          <ul className="mt-2 space-y-0.5 text-xs text-fg-muted">
            {q.examples.map((e) => (
              <li key={e}>· {e}</li>
            ))}
          </ul>
        )}
      </button>
    );
  };

  const [p, e1, s, t, l, e2] = FACTORS;

  return (
    <div className="grid items-center gap-5 sm:grid-cols-[auto_minmax(0,1fr)]">
      <div className="mx-auto w-full max-w-[340px]">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
          {/* Zeile intern */}
          <span className="w-9 sm:w-10" />
          <div className="grid grid-cols-2 gap-2">
            {quadrant('S')}
            {quadrant('W')}
          </div>
          <span className="w-9 [writing-mode:vertical-rl] text-center text-[11px] font-medium tracking-wide text-fg-subtle uppercase sm:w-10">
            intern
          </span>
          {/* Zeile extern mit Buchstaben links/rechts */}
          <div className="flex flex-col gap-2">
            {letterBtn(p)}
            {letterBtn(e1)}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {quadrant('O')}
            {quadrant('T')}
          </div>
          <div className="flex flex-col gap-2">
            {letterBtn(l)}
            {letterBtn(e2)}
          </div>
          {/* Buchstaben unten */}
          <span />
          <div className="flex justify-center gap-2">
            {letterBtn(s)}
            {letterBtn(t)}
          </div>
          <span />
        </div>
        <p className="mt-3 text-center text-xs text-fg-muted">
          PESTLE liegt <strong>außen</strong> – und liefert die Chancen und Risiken.
        </p>
      </div>

      <div className="min-h-[150px]">
        {focus ? (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Innen</strong> (Stärken, Schwächen) kann der Betrieb selbst beeinflussen.
            </p>
            <p>
              <strong>Außen</strong> (Chancen, Risiken) kommt aus dem Umfeld – genau das, was die PESTLE-Analyse findet.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            {sel === null && (
              <motion.p
                key="leer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-dashed border-border-strong p-4 text-sm text-fg-muted"
              >
                Tippe auf ein Feld der Matrix – oder auf einen PESTLE-Buchstaben außen herum.
              </motion.p>
            )}
            {sel?.kind === 'q' && (
              <motion.div
                key={sel.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <div className="text-xs font-medium tracking-wide text-fg-subtle uppercase">
                  {QUADRANTS[sel.id].side === 'intern' ? 'Intern · selbst beeinflussbar' : 'Extern · aus dem Umfeld'}
                </div>
                <div className="mt-1 font-semibold">
                  {QUADRANTS[sel.id].de} <span className="font-normal text-fg-muted">({QUADRANTS[sel.id].name})</span>
                </div>
                <ul className="mt-2 space-y-1 text-sm">
                  {QUADRANTS[sel.id].examples.map((ex) => (
                    <li key={ex}>· {ex}</li>
                  ))}
                </ul>
              </motion.div>
            )}
            {factor && (
              <motion.div
                key={factor.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <div className="font-semibold">
                  {factor.en} <span className="font-normal text-fg-muted">· {factor.de}</span>
                </div>
                <p className="mt-1 text-sm text-fg-muted">Ein Faktor von außen kann beides sein:</p>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="rounded-lg bg-primary-soft px-3 py-2">
                    <span className="font-semibold text-primary-ink">Chance:</span> {factor.chance}
                  </div>
                  <div className="rounded-lg bg-danger-soft px-3 py-2">
                    <span className="font-semibold text-danger-ink">Risiko:</span> {factor.risk}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
