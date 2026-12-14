import { cn } from '@/lib/cn';
import { useSettings } from '@/stores/settings';
import { Backdrop } from './kit';
import { ILLUSTRATIONS, type IllustrationName } from './registry';

export type IllustrationAnimation = 'loop' | 'hover' | 'none';

/**
 * Animierte Vektor-Illustration (120 × 120).
 * - Farbe kommt aus der Teilfarbe des Umfelds (.part-1|2|3) oder aus `part`.
 * - `animate`: loop = läuft immer · hover = läuft, wenn die umgebende `.group` berührt wird (am Handy immer) · none = still.
 * - Im Lernmodus „Fokus“ und bei „Bewegung reduzieren“ steht alles still.
 * - Ohne `label` ist die Grafik Schmuck und für Screenreader unsichtbar.
 */
export function Illustration({
  name,
  className,
  animate = 'loop',
  label,
  backdrop = false,
  part,
}: {
  name: IllustrationName;
  className?: string;
  animate?: IllustrationAnimation;
  label?: string;
  backdrop?: boolean;
  part?: 1 | 2 | 3;
}) {
  const focus = useSettings((s) => s.learnMode === 'fokus');
  const Scene = (ILLUSTRATIONS[name] ?? ILLUSTRATIONS.thema).scene;
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn('ill', part && `part-${part}`, (animate === 'none' || focus) && 'is-still', className)}
      data-anim={animate}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {backdrop && <Backdrop />}
      <Scene />
    </svg>
  );
}

const TILE = {
  xs: 'size-9 rounded-lg',
  sm: 'size-11 rounded-xl p-0.5',
  md: 'size-14 rounded-2xl p-1',
  lg: 'size-20 rounded-2xl p-1.5',
  xl: 'size-24 rounded-3xl p-2 sm:size-28',
} as const;

/** Illustration auf einer weichen Kachel in der Teilfarbe – Ersatz für Symbol-Kacheln in Karten und Listen */
export function IllustrationTile({
  name,
  size = 'md',
  animate = 'hover',
  className,
  muted,
}: {
  name: IllustrationName;
  size?: keyof typeof TILE;
  animate?: IllustrationAnimation;
  className?: string;
  /** Grau, z. B. für Einheiten ohne Inhalt */
  muted?: boolean;
}) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center',
        TILE[size],
        muted ? 'bg-surface-2 opacity-60 grayscale' : 'bg-part-soft',
        className,
      )}
    >
      <Illustration name={name} animate={muted ? 'none' : animate} className="size-full" />
    </span>
  );
}
