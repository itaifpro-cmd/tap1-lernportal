import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { toast } from '@/stores/toast';
import { cn } from '@/lib/cn';

/* ---------- Prüfungs-Uhr ---------- */

export function useTimer(total: number, autoStart: boolean) {
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(autoStart);
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setLeft((l) => l - 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  useEffect(() => {
    if (left === 0) toast({ title: 'Die 90 Minuten sind um', text: 'Zeit zum Bewerten!', tone: 'warning' });
  }, [left]);
  return { left, running, total, toggle: () => setRunning((r) => !r), reset: () => (setLeft(total), setRunning(false)) };
}

export function TimerControl({ timer }: { timer: ReturnType<typeof useTimer> }) {
  const started = timer.running || timer.left !== timer.total;
  const s = Math.abs(timer.left);
  const label = `${timer.left < 0 ? '+' : ''}${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  return (
    <div
      className={cn(
        'flex h-8 items-center gap-0.5 rounded-lg pr-0.5 pl-2',
        timer.left < 0 ? 'bg-danger-soft text-danger-ink' : timer.left < 600 && started ? 'bg-warning-soft text-warning-ink' : 'bg-surface-2',
      )}
    >
      <Timer className="size-4 shrink-0" aria-hidden />
      {started && <span className="ml-1 font-mono text-sm font-semibold tabular-nums" role="timer">{label}</span>}
      <button
        type="button"
        onClick={timer.toggle}
        className="ml-1 inline-flex h-7 items-center gap-1 rounded-md px-1.5 text-xs font-medium hover:bg-surface-3"
        aria-label={timer.running ? 'Uhr anhalten' : 'Prüfungsuhr starten'}
      >
        {timer.running ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
        {!started && <span>90 Min.</span>}
      </button>
      {started && !timer.running && (
        <button
          type="button"
          onClick={timer.reset}
          className="inline-flex size-7 items-center justify-center rounded-md hover:bg-surface-3"
          aria-label="Uhr zurücksetzen"
        >
          <RotateCcw className="size-3.5" aria-hidden />
        </button>
      )}
    </div>
  );
}
