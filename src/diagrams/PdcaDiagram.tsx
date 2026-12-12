/**
 * PDCA-Zyklus (Deming-Kreis)
 * --------------------------
 * Vier Phasen im Uhrzeigersinn: Plan → Do → Check → Act → wieder Plan.
 * Antippen einer Phase oder „Nächste Phase“ zeigt, was passiert – mit einem durchgehenden
 * IT-Beispiel (neues Ticketsystem im Support). Darunter das KVP-Bild: Das PDCA-Rad rollt den
 * Hang hinauf, der Keil „Standard“ verhindert das Zurückrollen.
 * Fokus-Modus: vier Karten im Uhrzeigersinn mit Pfeilen, alles sichtbar.
 *
 * Beispieltexte sind PLATZHALTER (recherchiert) und können durch eigene Materialien ersetzt werden.
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, RotateCcw, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';
import { DiagramFrame, ExploreCounter, useExplored } from './shared';
import type { DiagramProps } from './types';

interface Phase {
  id: string;
  letter: string;
  en: string;
  de: string;
  /** Leitfrage der Phase */
  question: string;
  tasks: string[];
  /** Durchgehendes Beispiel: neues Ticketsystem im Support */
  example: string;
}

const PHASES: Phase[] = [
  {
    id: 'plan',
    letter: 'P',
    en: 'Plan',
    de: 'Planen',
    question: 'Was wollen wir erreichen – und wie?',
    tasks: ['Ist-Zustand und Ursachen analysieren', 'Messbares Ziel festlegen', 'Maßnahmen und Zeitplan planen'],
    example:
      'Kunden warten im Schnitt 9 Stunden auf die erste Antwort. Ziel: unter 4 Stunden. Idee: ein neues Ticketsystem, das Anfragen automatisch zuweist.',
  },
  {
    id: 'do',
    letter: 'D',
    en: 'Do',
    de: 'Umsetzen',
    question: 'Klappt es im Kleinen?',
    tasks: [
      'Maßnahme erst im kleinen Rahmen testen (Pilot)',
      'Beteiligte schulen',
      'Ablauf und Messwerte dokumentieren',
    ],
    example:
      'Ein Support-Team arbeitet vier Wochen lang mit dem neuen Ticketsystem. Vorher gibt es eine kurze Schulung.',
  },
  {
    id: 'check',
    letter: 'C',
    en: 'Check',
    de: 'Überprüfen',
    question: 'Haben wir das Ziel erreicht?',
    tasks: ['Ergebnisse messen (Kennzahlen)', 'Soll-Ist-Vergleich mit dem Ziel', 'Feedback der Beteiligten einholen'],
    example:
      'Kennzahlen auswerten: Im Pilot liegt die Antwortzeit bei 3,5 Stunden – Ziel erreicht. Feedback: Die Ticket-Kategorien sind zu ungenau.',
  },
  {
    id: 'act',
    letter: 'A',
    en: 'Act',
    de: 'Handeln',
    question: 'Was wird Standard – was verbessern wir noch?',
    tasks: [
      'Erfolg: als neuen Standard für alle einführen',
      'Kein Erfolg: Ursachen suchen, neu planen',
      'Den nächsten Zyklus starten',
    ],
    example:
      'Das Ticketsystem wird Standard für alle Teams – mit Anleitung und Schulung. Die ungenauen Kategorien kommen im nächsten Zyklus dran.',
  },
];

/* ---------------- Geometrie des Kreises (viewBox 0–100) ---------------- */

/** Radius der Kreisbahn, auf der die Phasen-Kacheln sitzen */
const R = 36;
/** P oben, D rechts, C unten, A links → im Uhrzeigersinn */
const ANGLE = [-90, 0, 90, 180];
/** Abstand der Pfeilbögen zu den Kacheln (Grad) */
const GAP = 30;

const pt = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
};
const f = (n: number) => n.toFixed(2);

/** Pfeilbogen von Phase i zur nächsten Phase, mit Pfeilspitze in Laufrichtung */
const ARCS = ANGLE.map((start) => {
  const p0 = pt(start + GAP);
  const end = start + 90 - GAP;
  const p1 = pt(end);
  const a = (end * Math.PI) / 180;
  const t = { x: -Math.sin(a), y: Math.cos(a) }; // Tangente im Uhrzeigersinn
  const n = { x: Math.cos(a), y: Math.sin(a) };
  const tip = { x: p1.x + t.x * 2.8, y: p1.y + t.y * 2.8 };
  const l = { x: p1.x - t.x * 0.4 + n.x * 2.1, y: p1.y - t.y * 0.4 + n.y * 2.1 };
  const r = { x: p1.x - t.x * 0.4 - n.x * 2.1, y: p1.y - t.y * 0.4 - n.y * 2.1 };
  return {
    d: `M ${f(p0.x)} ${f(p0.y)} A ${R} ${R} 0 0 1 ${f(p1.x)} ${f(p1.y)}`,
    head: `${f(tip.x)},${f(tip.y)} ${f(l.x)},${f(l.y)} ${f(r.x)},${f(r.y)}`,
  };
});

export default function PdcaDiagram({ focus }: DiagramProps) {
  return (
    <DiagramFrame title="PDCA-Zyklus" className="@container">
      {focus ? <FocusCycle /> : <ExploreCycle />}
      <KvpNote />
    </DiagramFrame>
  );
}

/* ---------------- Erkunden ---------------- */

function ExploreCycle() {
  const [active, setActive] = useState<number | null>(null);
  const { seen, mark } = useExplored();
  const go = (i: number) => {
    setActive(i);
    mark(PHASES[i].id);
  };
  const next = active === null ? 0 : (active + 1) % PHASES.length;
  const atEnd = active === PHASES.length - 1;

  return (
    <div className="grid items-start gap-5 @xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative mx-auto aspect-square w-full max-w-[320px]">
        {/* Pfeilbögen im Uhrzeigersinn */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {ARCS.map((arc, i) => {
            const on = active === i;
            const color = on ? 'var(--part)' : 'var(--border-strong)';
            return (
              <g key={PHASES[i].id}>
                <path d={arc.d} fill="none" stroke={color} strokeWidth={on ? 1.6 : 1} strokeLinecap="round" />
                <polygon points={arc.head} fill={color} />
              </g>
            );
          })}
        </svg>
        {/* Mitte */}
        <div className="absolute inset-[31%] flex flex-col items-center justify-center rounded-full border border-border bg-surface-2 text-center">
          <span className="text-lg leading-none font-bold tracking-wide">PDCA</span>
          <span className="mt-1 text-[10px] font-medium tracking-wide text-fg-subtle uppercase">Deming-Kreis</span>
        </div>
        {/* Phasen */}
        {PHASES.map((p, i) => {
          const isActive = active === i;
          const wasSeen = seen.has(p.id);
          const pos = pt(ANGLE[i]);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => go(i)}
              aria-pressed={isActive}
              aria-label={`Phase ${i + 1}: ${p.en} – ${p.de}`}
              className={cn(
                'absolute flex size-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border text-center transition-all duration-200',
                isActive
                  ? 'scale-110 border-transparent bg-part text-white shadow-pop dark:text-[#0c0e13]'
                  : wasSeen
                    ? 'border-part/40 bg-part-soft text-part-ink hover:scale-105'
                    : 'border-border bg-surface text-fg shadow-card hover:scale-105 hover:border-part/50',
              )}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              <span className="text-2xl leading-none font-bold">{p.letter}</span>
              <span className="mt-1 text-[11px] leading-none font-medium opacity-80">{p.en}</span>
              {wasSeen && !isActive && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-success text-white">
                  <Check className="size-2.5" strokeWidth={4} aria-hidden />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div>
        <div aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {active !== null ? (
              <motion.div
                key={PHASES[active].id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <PhaseHead i={active} strong />
                <PhaseBody i={active} />
              </motion.div>
            ) : (
              <motion.div
                key="leer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed border-border-strong p-5 text-center text-sm text-fg-muted @xl:min-h-[260px]"
              >
                <span className="mb-1 font-medium text-fg">Vier Phasen, ein Kreis</span>
                Tippe auf eine Phase – oder starte mit Plan. Ein Beispiel läuft durch alle Phasen: ein neues
                Ticketsystem für den Support.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <ExploreCounter seen={seen.size} total={PHASES.length} />
          <Button
            variant="part"
            size="sm"
            icon={atEnd ? RotateCw : undefined}
            iconRight={atEnd ? undefined : ArrowRight}
            onClick={() => go(next)}
            aria-label={
              active === null
                ? undefined
                : atEnd
                  ? 'Neue Runde: zurück zu Plan'
                  : `Nächste Phase: ${PHASES[next].en} – ${PHASES[next].de}`
            }
          >
            {active === null ? 'Mit Plan starten' : atEnd ? 'Neue Runde' : 'Nächste Phase'}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Kopf einer Phase: Buchstabe, Name, Position im Kreis */
function PhaseHead({ i, strong = false }: { i: number; strong?: boolean }) {
  const p = PHASES[i];
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          'flex shrink-0 items-center justify-center font-bold',
          strong
            ? 'size-10 rounded-xl bg-part text-lg text-white dark:text-[#0c0e13]'
            : 'size-8 rounded-lg bg-part-soft text-part-ink',
        )}
      >
        {p.letter}
      </span>
      <div className="min-w-0 leading-tight">
        <div className={cn('font-semibold', !strong && 'text-sm')}>
          {p.en} <span className="font-normal text-fg-muted">· {p.de}</span>
        </div>
        <div className={cn('text-fg-muted', strong ? 'mt-0.5 text-sm' : 'text-xs')}>Phase {i + 1} von 4</div>
      </div>
    </div>
  );
}

/** Leitfrage, Aufgaben und das laufende Beispiel – gleich im Panel und in den Fokus-Karten */
function PhaseBody({ i }: { i: number }) {
  const p = PHASES[i];
  return (
    <>
      <p className="mt-3 text-sm text-fg-muted italic">„{p.question}“</p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {p.tasks.map((t) => (
          <li key={t} className="flex gap-2">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-part" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-3 rounded-lg bg-surface-2 px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-fg-muted">Beispiel: Ticketsystem</span>
          <span className="flex shrink-0 gap-1" aria-hidden>
            {PHASES.map((q, k) => (
              <span
                key={q.id}
                className={cn(
                  'flex size-4 items-center justify-center rounded text-[9px] font-bold',
                  k === i
                    ? 'bg-part text-white dark:text-[#0c0e13]'
                    : k < i
                      ? 'bg-part-soft text-part-ink'
                      : 'bg-surface-3 text-fg-subtle',
                )}
              >
                {q.letter}
              </span>
            ))}
          </span>
        </div>
        <p className="mt-1 text-sm">{p.example}</p>
      </div>
    </>
  );
}

/* ---------------- Fokus: vier Karten im Kreis ---------------- */

type Dir = 'down' | 'right' | 'left' | 'up';

/** Pfeil in der Lücke zwischen zwei Karten (Grid-Abstand 28 px) */
function Arrow({ dir, className }: { dir: Dir; className: string }) {
  const pos: Record<Dir, string> = {
    down: 'top-full left-1/2 mt-0.5 -translate-x-1/2 rotate-90',
    up: 'bottom-full left-1/2 mb-0.5 -translate-x-1/2 -rotate-90',
    right: 'top-1/2 left-full ml-0.5 -translate-y-1/2',
    left: 'top-1/2 right-full mr-0.5 -translate-y-1/2 rotate-180',
  };
  return (
    <span
      className={cn(
        'absolute z-10 size-6 items-center justify-center rounded-full border border-border bg-surface text-part-ink shadow-card',
        pos[dir],
        className,
      )}
      aria-hidden
    >
      <ArrowRight className="size-3.5" />
    </span>
  );
}

/**
 * Schmal: eine Spalte P ↓ D ↓ C ↓ A.
 * Breit: 2 × 2 im Uhrzeigersinn – P → D, D ↓ C, C ← A, A ↑ P.
 */
const FOCUS_LAYOUT: { order: string; arrows: { dir: Dir; className: string }[] }[] = [
  {
    order: '',
    arrows: [
      { dir: 'down', className: 'flex @xl:hidden' },
      { dir: 'right', className: 'hidden @xl:flex' },
    ],
  },
  { order: '', arrows: [{ dir: 'down', className: 'flex' }] },
  {
    order: '@xl:order-4',
    arrows: [
      { dir: 'down', className: 'flex @xl:hidden' },
      { dir: 'left', className: 'hidden @xl:flex' },
    ],
  },
  { order: '@xl:order-3', arrows: [{ dir: 'up', className: 'hidden @xl:flex' }] },
];

function FocusCycle() {
  return (
    <div>
      <p className="mb-4 text-sm text-fg-muted">
        Die vier Phasen laufen im Kreis: <strong className="text-fg">Plan → Do → Check → Act</strong> – und dann wieder
        von vorn.
      </p>
      <div className="grid gap-7 @xl:grid-cols-2">
        {PHASES.map((p, i) => (
          <div
            key={p.id}
            className={cn('relative rounded-xl border border-border bg-surface-2/60 p-3.5', FOCUS_LAYOUT[i].order)}
          >
            <PhaseHead i={i} />
            <PhaseBody i={i} />
            {FOCUS_LAYOUT[i].arrows.map((a) => (
              <Arrow key={a.dir} dir={a.dir} className={a.className} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-part-ink @xl:hidden">
        <RotateCcw className="size-3.5" aria-hidden />
        Danach wieder von vorn: Plan
      </div>
    </div>
  );
}

/* ---------------- KVP: Rad am Hang mit Keil ---------------- */

/** Geometrie der kleinen Illustration (viewBox 220 × 112) */
const KVP = (() => {
  const a = { x: 8, y: 104 };
  const b = { x: 212, y: 30 };
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const u = { x: (b.x - a.x) / len, y: (b.y - a.y) / len }; // bergauf
  const n = { x: u.y, y: -u.x }; // senkrecht zum Hang, nach oben
  const r = 27;
  const contact = { x: a.x + u.x * len * 0.55, y: a.y + u.y * len * 0.55 };
  /** Punkt in Hang-Koordinaten: s entlang des Hangs, h senkrecht darüber */
  const at = (s: number, h: number) => ({ x: contact.x + u.x * s + n.x * h, y: contact.y + u.y * s + n.y * h });
  const c = at(0, r);
  const pts = (...p: { x: number; y: number }[]) => p.map((q) => `${f(q.x)},${f(q.y)}`).join(' ');
  const arrowEnd = at(82, 14);
  const arrowAngle = (Math.atan2(u.y, u.x) * 180) / Math.PI;
  const label = at(62, 23);
  return {
    hill: pts(a, b, { x: b.x, y: a.y }),
    slope: { a, b },
    wheel: { c, r },
    // Keil auf der Talseite: dünnes Ende am Rad, hohe Seite talwärts
    wedge: pts(at(-8, 0), at(-30, 0), at(-30, 14)),
    wedgeLabel: at(-19, -17),
    arrow: { from: at(42, 14), to: arrowEnd, head: pts(at(88, 14), at(81, 17.5), at(81, 10.5)) },
    label: { ...label, angle: arrowAngle },
  };
})();

function KvpWheel({ className }: { className?: string }) {
  const { c, r } = KVP.wheel;
  const d = r * Math.SQRT1_2;
  const letters = [
    { l: 'P', x: c.x, y: c.y - 15 },
    { l: 'D', x: c.x + 15, y: c.y },
    { l: 'C', x: c.x, y: c.y + 15 },
    { l: 'A', x: c.x - 15, y: c.y },
  ];
  return (
    <svg
      viewBox="0 0 220 112"
      className={className}
      role="img"
      aria-label="Das PDCA-Rad rollt einen Hang hinauf. Ein Keil mit der Aufschrift Standard verhindert, dass es zurückrollt."
    >
      <polygon points={KVP.hill} fill="var(--surface-3)" />
      <line
        x1={KVP.slope.a.x}
        y1={KVP.slope.a.y}
        x2={KVP.slope.b.x}
        y2={KVP.slope.b.y}
        stroke="var(--border-strong)"
        strokeWidth={1.5}
      />
      {/* Pfeil „Qualität“ parallel zum Hang */}
      <line
        x1={f(KVP.arrow.from.x)}
        y1={f(KVP.arrow.from.y)}
        x2={f(KVP.arrow.to.x)}
        y2={f(KVP.arrow.to.y)}
        stroke="var(--part)"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <polygon points={KVP.arrow.head} fill="var(--part)" />
      <text
        x={f(KVP.label.x)}
        y={f(KVP.label.y)}
        transform={`rotate(${f(KVP.label.angle)} ${f(KVP.label.x)} ${f(KVP.label.y)})`}
        textAnchor="middle"
        fontSize={10}
        fontWeight={600}
        fill="var(--part-ink)"
      >
        Qualität
      </text>
      {/* Keil */}
      <polygon points={KVP.wedge} fill="var(--fg-subtle)" />
      <text
        x={f(KVP.wedgeLabel.x)}
        y={f(KVP.wedgeLabel.y)}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={10}
        fontWeight={600}
        fill="var(--fg-muted)"
      >
        Standard
      </text>
      {/* Rad */}
      <circle cx={f(c.x)} cy={f(c.y)} r={r} fill="var(--surface)" stroke="var(--part)" strokeWidth={2} />
      <g stroke="var(--part)" strokeWidth={1} opacity={0.45}>
        <line x1={f(c.x - d)} y1={f(c.y - d)} x2={f(c.x + d)} y2={f(c.y + d)} />
        <line x1={f(c.x + d)} y1={f(c.y - d)} x2={f(c.x - d)} y2={f(c.y + d)} />
      </g>
      {letters.map((q) => (
        <text
          key={q.l}
          x={f(q.x)}
          y={f(q.y)}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={11}
          fontWeight={700}
          fill="var(--part-ink)"
        >
          {q.l}
        </text>
      ))}
    </svg>
  );
}

function KvpNote() {
  return (
    <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-border p-3.5 @md:flex-row @md:gap-5">
      <KvpWheel className="h-auto w-full max-w-[250px] shrink-0" />
      <div className="text-sm">
        <div className="font-semibold">KVP – kontinuierlicher Verbesserungsprozess</div>
        <p className="mt-1 text-fg-muted">
          Nach „Act“ beginnt der Kreis von vorn. So wird es Runde für Runde ein Stück besser. Der neue{' '}
          <strong className="text-fg">Standard</strong> wirkt wie ein Keil: Das Erreichte rollt nicht wieder zurück.
        </p>
      </div>
    </div>
  );
}
