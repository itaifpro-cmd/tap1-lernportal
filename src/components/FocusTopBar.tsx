import { Link } from 'react-router';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Kopfzeile für Lektion, Karten, Quiz und Prüfungen */
export function FocusTopBar({
  closeTo,
  title,
  subtitle,
  right,
  progress,
}: {
  closeTo: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  progress?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center gap-3 px-3 sm:px-6">
        <Link
          to={closeTo}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2 hover:text-fg"
          aria-label="Schließen und zurück"
          title="Schließen (Esc)"
        >
          <X className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">{title}</div>
          {subtitle && <div className="truncate text-xs text-fg-muted">{subtitle}</div>}
        </div>
        {right}
      </div>
      {progress && <div className="mx-auto max-w-4xl px-3 pb-2 sm:px-6">{progress}</div>}
    </header>
  );
}

/** Segmentierte Fortschrittsanzeige (eine Kachel pro Folie/Frage) */
export function Segments({
  total,
  current,
  states,
  onJump,
  canJump = () => true,
  label = 'Folie',
}: {
  total: number;
  current: number;
  states?: ('done' | 'right' | 'wrong' | 'open')[];
  onJump?: (i: number) => void;
  canJump?: (i: number) => boolean;
  label?: string;
}) {
  return (
    <div className="flex gap-1" role="presentation">
      {Array.from({ length: total }, (_, i) => {
        const st = states?.[i];
        const cls = cn(
          'h-1.5 flex-1 rounded-full transition-colors duration-300',
          st === 'right'
            ? 'bg-success'
            : st === 'wrong'
              ? 'bg-danger'
              : i < current || st === 'done'
                ? 'bg-part'
                : i === current
                  ? 'bg-part/45'
                  : 'bg-surface-3',
        );
        return onJump && canJump(i) ? (
          <button
            key={i}
            type="button"
            className={cn(cls, 'relative before:absolute before:-inset-y-2 before:inset-x-0 hover:opacity-75')}
            onClick={() => onJump(i)}
            aria-label={`Zu ${label} ${i + 1}`}
            aria-current={i === current ? 'step' : undefined}
          />
        ) : (
          <span key={i} className={cls} />
        );
      })}
    </div>
  );
}
