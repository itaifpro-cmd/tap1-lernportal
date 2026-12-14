import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ClipboardCheck, Columns2, ExternalLink, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { Button, ButtonLink, EmptyState } from '@/components/ui';
import { FocusTopBar } from '@/components/FocusTopBar';
import { Illustration } from '@/illustrations/Illustration';
import { Modal } from '@/components/Dialog';
import { EXAM, gradeFor } from '@/config/exam';
import { useProgress } from '@/stores/progress';
import { toast } from '@/stores/toast';
import { cn } from '@/lib/cn';
import { KIND_LABEL, findSolution, useArchive, type ArchiveFile } from './archive';
import { IS_ARTIFACT } from '@/lib/env';

/** Zeigt eine Prüfung aus dem lokalen Archiv – optional mit Prüfungs-Uhr, Lösung daneben und Punktevergabe. */
export function ArchiveViewer() {
  const [params] = useSearchParams();
  const id = params.get('id') ?? '';
  const examMode = params.get('modus') === 'pruefung';
  const { files, status, init, regrant, folderName } = useArchive();

  useEffect(() => {
    void init();
  }, [init]);

  const file = files.find((f) => f.id === id);

  if (!file) {
    if (status === 'needs-permission')
      return (
        <Shell title="Prüfungsarchiv">
          <EmptyState
            art={<Illustration name="archiv" backdrop className="size-36" />}
            title="Zugriff erneut erlauben"
            text={`Dein Browser möchte den Zugriff auf „${folderName ?? 'deinen Ordner'}“ bestätigt haben.`}
            action={<Button onClick={() => void regrant()}>Zugriff erlauben</Button>}
            className="py-24"
          />
        </Shell>
      );
    if (status === 'loading' || status === 'idle') return <Shell title="Prüfungsarchiv">{null}</Shell>;
    return (
      <Shell title="Prüfungsarchiv">
        <EmptyState
          art={<Illustration name="nicht-gefunden" backdrop className="size-36" />}
          title="Datei nicht gefunden"
          text="Einzeln geöffnete Dateien sind nach dem Neuladen nicht mehr verfügbar – öffne sie einfach erneut."
          action={<ButtonLink to="/pruefung/archiv">Zum Prüfungsarchiv</ButtonLink>}
          className="py-24"
        />
      </Shell>
    );
  }
  return <Viewer key={file.id} file={file} solution={findSolution(files, file)} examMode={examMode} />;
}

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <FocusTopBar closeTo="/pruefung/archiv" title={title} />
      {children}
    </div>
  );
}

function useObjectUrl(file: ArchiveFile | undefined, enabled = true) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!file || !enabled) return;
    let revoked = false;
    let u: string | undefined;
    file
      .getFile()
      .then((f) => {
        if (revoked) return;
        u = URL.createObjectURL(f);
        setUrl(u);
      })
      .catch(() => setUrl(undefined));
    return () => {
      revoked = true;
      if (u) URL.revokeObjectURL(u);
    };
  }, [file, enabled]);
  return url;
}

function Viewer({ file, solution, examMode }: { file: ArchiveFile; solution?: ArchiveFile; examMode: boolean }) {
  const [showSolution, setShowSolution] = useState(false);
  const [mobilePane, setMobilePane] = useState<'aufgaben' | 'loesung'>('aufgaben');
  const [scoring, setScoring] = useState(false);
  const url = useObjectUrl(file);
  const solUrl = useObjectUrl(solution, showSolution);
  const timer = useTimer(EXAM.durationMin * 60, examMode);

  return (
    <div className="flex h-dvh flex-col">
      <FocusTopBar
        closeTo="/pruefung/archiv"
        title={file.meta.title}
        subtitle={`${KIND_LABEL[file.meta.kind]} · ${file.name}`}
        right={
          <div className="flex items-center gap-1.5">
            <TimerControl timer={timer} />
            {solution && (
              <Button
                size="sm"
                variant={showSolution ? 'primary' : 'secondary'}
                icon={Columns2}
                onClick={() => {
                  setShowSolution((s) => !s);
                  setMobilePane('loesung');
                }}
                aria-pressed={showSolution}
              >
                <span className="max-sm:hidden">Lösung</span>
              </Button>
            )}
            {url && !IS_ARTIFACT && (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-8 items-center justify-center rounded-lg text-fg-muted hover:bg-surface-2 hover:text-fg"
                title="In neuem Tab öffnen"
                aria-label="In neuem Tab öffnen"
              >
                <ExternalLink className="size-4" aria-hidden />
              </a>
            )}
            <Button size="sm" icon={ClipboardCheck} onClick={() => setScoring(true)}>
              <span className="max-sm:hidden">Bewerten</span>
            </Button>
          </div>
        }
      />

      {showSolution && (
        <div className="flex border-b border-border bg-surface lg:hidden" role="tablist">
          {(['aufgaben', 'loesung'] as const).map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={mobilePane === p}
              onClick={() => setMobilePane(p)}
              className={cn(
                'flex-1 py-2 text-sm font-medium',
                mobilePane === p ? 'border-b-2 border-primary text-fg' : 'text-fg-muted',
              )}
            >
              {p === 'aufgaben' ? 'Aufgaben' : 'Lösung'}
            </button>
          ))}
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        <Pane
          url={url}
          file={file}
          className={cn(showSolution && mobilePane !== 'aufgaben' && 'max-lg:hidden', showSolution && 'lg:border-r lg:border-border')}
        />
        {showSolution && solution && (
          <Pane url={solUrl} file={solution} className={cn(mobilePane !== 'loesung' && 'max-lg:hidden')} />
        )}
      </div>

      <ScoreModal open={scoring} onClose={() => setScoring(false)} label={file.meta.title} />
    </div>
  );
}

/** Kann der Browser PDFs eingebettet anzeigen? (Android-Chrome z. B. nicht) */
const pdfInline = typeof navigator === 'undefined' || (navigator as Navigator & { pdfViewerEnabled?: boolean }).pdfViewerEnabled !== false;

function Pane({ url, file, className }: { url?: string; file: ArchiveFile; className?: string }) {
  return (
    <div className={cn('min-w-0 flex-1 bg-surface-2', className)}>
      {!url ? (
        <div className="flex h-full items-center justify-center text-sm text-fg-muted">Lade Datei …</div>
      ) : file.type.startsWith('image/') ? (
        <div className="h-full overflow-auto p-4">
          <img src={url} alt={file.name} className="mx-auto max-w-full rounded-lg shadow-card" />
        </div>
      ) : IS_ARTIFACT ? (
        <div className="flex h-full items-center justify-center p-6 text-center">
          <p className="max-w-xs text-sm text-fg-muted">
            In dieser Vorschau lassen sich PDFs nicht anzeigen. In der fertigen App öffnet sich die Prüfung hier direkt.
            Bilder (JPG, PNG) gehen schon jetzt.
          </p>
        </div>
      ) : pdfInline ? (
        <iframe src={url} title={file.name} className="size-full border-0" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          <p className="max-w-xs text-sm text-fg-muted">
            Dein Browser zeigt PDFs nicht direkt in der Seite an. Öffne die Datei in einem neuen Tab – Uhr und
            Bewertung laufen hier weiter.
          </p>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-fg"
          >
            <ExternalLink className="size-4" aria-hidden />
            PDF öffnen
          </a>
        </div>
      )}
    </div>
  );
}

/* ---------- Prüfungs-Uhr ---------- */

function useTimer(total: number, autoStart: boolean) {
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

function TimerControl({ timer }: { timer: ReturnType<typeof useTimer> }) {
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

/* ---------- Punkte eintragen ---------- */

function ScoreModal({ open, onClose, label }: { open: boolean; onClose: () => void; label: string }) {
  const navigate = useNavigate();
  const addArchiveAttempt = useProgress((s) => s.addArchiveAttempt);
  const [count, setCount] = useState<number>(EXAM.mockTaskCount);
  const [maxes, setMaxes] = useState<number[]>(() => Array(EXAM.mockTaskCount).fill(EXAM.mockTaskPoints));
  const [points, setPoints] = useState<string[]>(() => Array(EXAM.mockTaskCount).fill(''));
  const [name, setName] = useState(label);

  const resize = (n: number) => {
    const c = Math.max(1, Math.min(8, n));
    setCount(c);
    setMaxes((m) => Array.from({ length: c }, (_, i) => m[i] ?? Math.round(100 / c)));
    setPoints((p) => Array.from({ length: c }, (_, i) => p[i] ?? ''));
  };

  const values = points.map((p) => Number(p.replace(',', '.')) || 0);
  const sum = values.reduce((a, b) => a + b, 0);
  const max = maxes.reduce((a, b) => a + b, 0);
  const valid = values.every((v, i) => v >= 0 && v <= maxes[i]) && max > 0;
  const g = useMemo(() => gradeFor(sum, max), [sum, max]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Punkte eintragen"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Abbrechen
          </Button>
          <Button
            disabled={!valid}
            onClick={() => {
              addArchiveAttempt({ label: name.trim() || label, points: sum, max, perTask: values });
              toast({
                title: `Gespeichert: Note ${g.grade} (${g.label})`,
                text: `${sum.toLocaleString('de-DE')} von ${max} Punkten`,
                tone: 'success',
              });
              onClose();
              navigate('/pruefung/archiv');
            }}
          >
            Speichern
          </Button>
        </>
      }
    >
      <p className="text-sm text-fg-muted">
        Bewerte deine Lösung mit dem Lösungsteil der Prüfung. Die Note berechnen wir nach dem IHK-Schlüssel.
      </p>
      <label className="mt-4 block">
        <span className="mb-1 block text-xs font-medium text-fg-muted">Bezeichnung</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-10 w-full rounded-lg border border-border-strong bg-surface px-3 text-sm"
        />
      </label>
      <label className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm font-medium">Anzahl Aufgaben</span>
        <input
          type="number"
          min={1}
          max={8}
          value={count}
          onChange={(e) => resize(Number(e.target.value))}
          className="h-9 w-20 rounded-lg border border-border-strong bg-surface px-3 text-right tabular-nums"
        />
      </label>
      <div className="mt-4 space-y-2">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-sm">Aufgabe {i + 1}</span>
            <input
              inputMode="decimal"
              value={points[i]}
              onChange={(e) => setPoints((p) => p.map((x, j) => (j === i ? e.target.value : x)))}
              placeholder="0"
              aria-label={`Punkte Aufgabe ${i + 1}`}
              className={cn(
                'h-9 w-20 rounded-lg border bg-surface px-3 text-right tabular-nums',
                values[i] > maxes[i] ? 'border-danger' : 'border-border-strong',
              )}
            />
            <span className="text-sm text-fg-muted">von</span>
            <input
              type="number"
              min={1}
              value={maxes[i]}
              onChange={(e) => setMaxes((m) => m.map((x, j) => (j === i ? Math.max(1, Number(e.target.value)) : x)))}
              aria-label={`Maximalpunkte Aufgabe ${i + 1}`}
              className="h-9 w-20 rounded-lg border border-border-strong bg-surface px-3 text-right tabular-nums"
            />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 text-sm">
        <span>
          Summe: <strong className="tabular-nums">{sum.toLocaleString('de-DE')}</strong> von {max} Punkten
        </span>
        <span className="font-semibold">
          Note {g.grade} · {g.label}
        </span>
      </div>
    </Modal>
  );
}
