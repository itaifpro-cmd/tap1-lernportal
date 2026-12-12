import { useCallback, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { ProgressBar } from '@/components/ui';
import { cn } from '@/lib/cn';

/** Rahmen für alle Diagramme: Titelzeile mit optionaler Ansichts-Umschaltung */
export function DiagramFrame({
  title,
  toolbar,
  children,
  className,
}: {
  title?: ReactNode;
  toolbar?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5', className)}>
      {(title || toolbar) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title ? <div className="text-sm font-semibold text-fg-muted">{title}</div> : <span />}
          {toolbar}
        </div>
      )}
      {children}
    </div>
  );
}

/** Merkt sich, welche Elemente schon angeklickt wurden („3 von 6 entdeckt“) */
export function useExplored() {
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const mark = useCallback((key: string) => {
    setSeen((prev) => (prev.has(key) ? prev : new Set(prev).add(key)));
  }, []);
  return { seen, mark };
}

export function ExploreCounter({ seen, total, noun = 'entdeckt' }: { seen: number; total: number; noun?: string }) {
  const done = seen >= total;
  return (
    <div className="flex items-center gap-3 text-xs text-fg-muted" aria-live="polite">
      <div className="w-20 shrink-0">
        <ProgressBar value={seen / total} size="xs" tone={done ? 'success' : 'part'} />
      </div>
      <span className={cn('inline-flex items-center gap-1 whitespace-nowrap', done && 'font-medium text-success-ink')}>
        {done && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
        {seen} von {total} {noun}
      </span>
    </div>
  );
}

/** Kleine Taste mit Buchstabe, z. B. für PESTLE, CIA, PDCA */
export function LetterChip({
  letter,
  className,
  size = 'md',
}: {
  letter: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl font-bold',
        size === 'sm' && 'size-7 text-sm',
        size === 'md' && 'size-9 text-base',
        size === 'lg' && 'size-12 text-xl',
        className,
      )}
      aria-hidden
    >
      {letter}
    </span>
  );
}
