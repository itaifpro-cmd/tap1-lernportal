/**
 * Schutzziele-Dreieck (CIA-Triade)
 * --------------------------------
 * Drei Ecken: Vertraulichkeit, Integrität, Verfügbarkeit – englisch Confidentiality, Integrity, Availability.
 * Von links nach rechts gelesen ergibt das Dreieck „V – I – V“ (englisch „C – I – A“).
 * Antippen einer Ecke zeigt Definition, typische Bedrohung, Maßnahmen und ein Prüfungsbeispiel.
 * Darunter kurz die erweiterten Schutzziele. Fokus-Modus: drei ruhige Karten mit allen Infos.
 *
 * Beispieltexte sind PLATZHALTER (recherchiert, Begriffe nach BSI IT-Grundschutz)
 * und können durch eigene Materialien ersetzt werden.
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  FileCheck,
  GraduationCap,
  Lock,
  Server,
  ShieldCheck,
  TriangleExclamationPoint,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { DiagramFrame, ExploreCounter, useExplored } from './shared';
import type { DiagramProps } from './types';

type GoalId = 'vertraulichkeit' | 'integritaet' | 'verfuegbarkeit';

interface Goal {
  id: GoalId;
  de: string;
  en: string;
  icon: LucideIcon;
  /** Ein Satz: Was bedeutet das Schutzziel? */
  definition: string;
  threat: string;
  measures: string[];
  /** Mini-Fall im Stil der Prüfung: „Welches Schutzziel ist verletzt?“ */
  example: string;
}

const GOALS: Goal[] = [
  {
    id: 'vertraulichkeit',
    de: 'Vertraulichkeit',
    en: 'Confidentiality',
    icon: Lock,
    definition: 'Nur Befugte können die Informationen einsehen – für alle anderen bleiben sie geheim.',
    threat: 'Datenleck: Unbefugte lesen mit – z. B. im offenen WLAN, per Phishing oder auf einem gestohlenen Notebook.',
    measures: [
      'Verschlüsselung (z. B. BitLocker, HTTPS, VPN)',
      'Zugriffsrechte nach Berechtigungskonzept',
      'Sichere Anmeldung, z. B. mit MFA',
    ],
    example: 'Die Gehaltsliste wird versehentlich an alle Beschäftigten gemailt.',
  },
  {
    id: 'integritaet',
    de: 'Integrität',
    en: 'Integrity',
    icon: FileCheck,
    definition: 'Daten sind korrekt und vollständig – unerlaubte Änderungen werden verhindert oder zumindest bemerkt.',
    threat:
      'Manipulation: Daten werden unbemerkt verändert – z. B. Preise in einer Kalkulation oder die IBAN in einer Rechnung.',
    measures: [
      'Hashwerte bzw. Prüfsummen (z. B. SHA\u2011256)',
      'Digitale Signatur',
      'Schreibrechte begrenzen, Änderungen protokollieren',
    ],
    example: 'Ein Angreifer ändert die IBAN in einer Rechnung, bevor sie bezahlt wird.',
  },
  {
    id: 'verfuegbarkeit',
    de: 'Verfügbarkeit',
    en: 'Availability',
    icon: Server,
    definition: 'Systeme und Daten sind nutzbar, wenn man sie braucht.',
    threat:
      'Ausfall: Server, Netz oder Daten sind nicht nutzbar – z. B. durch Defekt, Stromausfall, DDoS-Angriff oder Ransomware.',
    measures: [
      'Backups (z. B. nach der 3-2-1-Regel)',
      'USV gegen Stromausfall',
      'Redundanz, z. B. RAID oder ein zweiter Server',
      'Wartungsvertrag mit kurzer Reaktionszeit',
    ],
    example: 'Nach einem Stromausfall ist der Webshop stundenlang nicht erreichbar.',
  },
];

const EXTENDED: { term: string; text: string }[] = [
  {
    term: 'Authentizität',
    text: 'Echtheit: Absender, Gerät oder Daten sind wirklich die, für die sie sich ausgeben (z. B. Zertifikat).',
  },
  {
    term: 'Verbindlichkeit / Nichtabstreitbarkeit',
    text: 'Wer etwas gesendet oder zugesagt hat, kann es später nicht abstreiten (z. B. digitale Signatur).',
  },
  {
    term: 'Zurechenbarkeit',
    text: 'Jede Aktion lässt sich eindeutig einer Person zuordnen (z. B. persönliche Konten, Protokolle).',
  },
];

/** Ecken des Dreiecks – von links nach rechts gelesen: V – I – V */
const CORNERS: Record<GoalId, { cls: string; x: number; y: number }> = {
  vertraulichkeit: { cls: 'bottom-0 left-0', x: 0, y: 100 },
  integritaet: { cls: 'top-0 left-1/2 -translate-x-1/2', x: 50, y: 0 },
  verfuegbarkeit: { cls: 'right-0 bottom-0', x: 100, y: 100 },
};

const EDGES: [GoalId, GoalId][] = [
  ['vertraulichkeit', 'integritaet'],
  ['integritaet', 'verfuegbarkeit'],
  ['verfuegbarkeit', 'vertraulichkeit'],
];

/** „z. B.“ nie am Zeilenende auseinanderreißen */
const nb = (s: string) => s.replaceAll('z. B.', 'z.\u00a0B.');

/** Größe der Ecken-Kacheln in px – das Dreieck verbindet ihre Mittelpunkte */
const NODE_W = 116;
const NODE_H = 66;

export default function CiaDiagram({ focus }: DiagramProps) {
  return (
    <DiagramFrame title="Schutzziele · CIA-Triade" className="@container">
      {focus ? <GoalCards /> : <ExploreTriangle />}
      <ExtendedGoals />
    </DiagramFrame>
  );
}

/* ---------------- Erkunden ---------------- */

function ExploreTriangle() {
  const [active, setActive] = useState<GoalId | null>(null);
  const { seen, mark } = useExplored();
  const current = GOALS.find((g) => g.id === active);

  return (
    <div className="grid items-start gap-5 @xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[340px]">
          {/* Dreieck zwischen den Mittelpunkten der Ecken-Kacheln */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute overflow-visible"
            style={{
              left: NODE_W / 2,
              top: NODE_H / 2,
              width: `calc(100% - ${NODE_W}px)`,
              height: `calc(100% - ${NODE_H}px)`,
            }}
            aria-hidden
          >
            <polygon points="50,0 0,100 100,100" fill="var(--surface-2)" />
            {EDGES.map(([a, b]) => {
              const on = active === a || active === b;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={CORNERS[a].x}
                  y1={CORNERS[a].y}
                  x2={CORNERS[b].x}
                  y2={CORNERS[b].y}
                  stroke={on ? 'var(--part)' : 'var(--border-strong)'}
                  strokeWidth={on ? 2.5 : 1.5}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {/* Mitte */}
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ top: `calc(${NODE_H / 2}px + (100% - ${NODE_H}px) * 0.6)` }}
          >
            <div className="text-[10px] font-medium tracking-wide text-fg-subtle uppercase">CIA-Triade</div>
            <div className="text-sm leading-tight font-semibold">Schutzziele</div>
          </div>

          {/* Ecken */}
          {GOALS.map((g) => {
            const isActive = active === g.id;
            const wasSeen = seen.has(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setActive(g.id);
                  mark(g.id);
                }}
                aria-pressed={isActive}
                aria-label={`${g.de} (${g.en})`}
                className={cn(
                  'absolute flex flex-col items-center justify-center rounded-2xl border px-1.5 text-center transition-all duration-200',
                  CORNERS[g.id].cls,
                  isActive
                    ? 'scale-105 border-transparent bg-part text-white shadow-pop dark:text-[#0c0e13]'
                    : wasSeen
                      ? // Deckende Fläche unter dem Soft-Ton, damit die Dreieckslinie nicht durchscheint (Dark Mode)
                        'border-part/40 bg-surface bg-[linear-gradient(var(--part-soft),var(--part-soft))] text-part-ink hover:scale-105'
                      : 'border-border bg-surface text-fg shadow-card hover:scale-105 hover:border-part/50',
                )}
                style={{ width: NODE_W, height: NODE_H }}
              >
                <g.icon className="size-[18px]" aria-hidden />
                <span className="mt-1 text-[13px] leading-tight font-semibold">{g.de}</span>
                <span className="text-[10px] leading-tight opacity-80">
                  <span className="font-bold">{g.en[0]}</span>
                  {g.en.slice(1)}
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
        <Mnemonic className="mt-3 text-center" />
      </div>

      <div>
        <div aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {current ? (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-part text-white dark:text-[#0c0e13]">
                    <current.icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold">{current.de}</div>
                    <div className="text-sm text-fg-muted">
                      {current.en} · das „{current.en[0]}“ in CIA
                    </div>
                  </div>
                </div>
                <GoalBody g={current} />
              </motion.div>
            ) : (
              <motion.div
                key="leer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-border-strong p-5 text-center text-sm text-fg-muted @xl:min-h-[290px]"
              >
                <span className="mb-1 font-medium text-fg">Drei Ziele, ein Dreieck</span>
                Tippe auf eine Ecke. Jede steht für ein Schutzziel, das Informationen sicher macht.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-4">
          <ExploreCounter seen={seen.size} total={GOALS.length} />
        </div>
      </div>
    </div>
  );
}

/**
 * Definition, Bedrohung, Maßnahmen, Prüfungsbeispiel – gleich im Panel und in den Fokus-Karten.
 * `split`: zweispaltig, sobald die umgebende Karte (eigener @container) breit genug ist.
 */
function GoalBody({ g, split = false }: { g: Goal; split?: boolean }) {
  return (
    <div className={cn(split && 'grid @xl:grid-cols-2 @xl:gap-x-5')}>
      <div>
        <p className="mt-3 text-sm">{nb(g.definition)}</p>
        <div className="mt-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-danger-ink">
            <TriangleExclamationPoint className="size-3.5" aria-hidden />
            Typische Bedrohung
          </div>
          <p className="mt-1 text-sm text-fg-muted">{nb(g.threat)}</p>
        </div>
      </div>
      <div>
        <div className="mt-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-success-ink">
            <ShieldCheck className="size-3.5" aria-hidden />
            Maßnahmen
          </div>
          <ul className="mt-1 space-y-1 text-sm">
            {g.measures.map((m) => (
              <li key={m} className="flex gap-2">
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-part" aria-hidden />
                {nb(m)}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 rounded-lg bg-surface-2 px-3 py-2.5 text-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-fg-muted">
            <GraduationCap className="size-3.5" aria-hidden />
            Prüfungsbeispiel
          </div>
          <p className="mt-1">
            „{nb(g.example)}“{' '}
            <span className="whitespace-nowrap">
              → verletzt: <strong>{g.de}</strong>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Mnemonic({ className }: { className?: string }) {
  return (
    <p className={cn('text-xs text-fg-muted', className)}>
      <span className="whitespace-nowrap">
        Von links nach rechts: <strong className="text-fg">V – I – V</strong>
      </span>{' '}
      ·{' '}
      <span className="whitespace-nowrap">
        englisch <strong className="text-fg">C – I – A</strong>
      </span>
    </p>
  );
}

/* ---------------- Fokus: drei Karten ---------------- */

function GoalCards() {
  return (
    <div>
      <Mnemonic className="mb-3" />
      <div className="grid gap-3 @3xl:grid-cols-3">
        {GOALS.map((g) => (
          <div key={g.id} className="@container rounded-xl border border-border bg-surface-2/60 p-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-part-soft text-part-ink">
                <g.icon className="size-4" aria-hidden />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold">{g.de}</div>
                <div className="text-xs text-fg-muted">{g.en}</div>
              </div>
            </div>
            <GoalBody g={g} split />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Erweiterte Schutzziele ---------------- */

function ExtendedGoals() {
  return (
    <div className="mt-5 rounded-xl border border-border p-3.5">
      <div className="text-xs font-medium tracking-wide text-fg-subtle uppercase">Erweiterte Schutzziele</div>
      <ul className="mt-2 grid gap-2 text-sm @3xl:grid-cols-3 @3xl:gap-4">
        {EXTENDED.map((e) => (
          <li key={e.term}>
            <span className="font-semibold">{e.term}</span>
            <span className="text-fg-muted"> – {nb(e.text)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
