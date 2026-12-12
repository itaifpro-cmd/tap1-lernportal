import { cn } from '@/lib/cn';

export function GradeChip({ grade, small }: { grade: number; small?: boolean }) {
  const tone =
    grade <= 2
      ? 'bg-success-soft text-success-ink'
      : grade <= 4
        ? 'bg-warning-soft text-warning-ink'
        : 'bg-danger-soft text-danger-ink';
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-lg font-bold tabular-nums',
        small ? 'size-6 text-xs' : 'size-9 text-base',
        tone,
      )}
      title={`Note ${grade}`}
    >
      {grade}
    </span>
  );
}

export function formatPoints(p: number) {
  return p.toLocaleString('de-DE', { maximumFractionDigits: 1 });
}

