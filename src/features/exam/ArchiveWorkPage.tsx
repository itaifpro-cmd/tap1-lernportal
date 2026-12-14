import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ArrowLeft, ArrowRight, BookOpenCheck, FileQuestion, Send } from 'lucide-react';
import { Button, ButtonLink, EmptyState } from '@/components/ui';
import { FocusTopBar } from '@/components/FocusTopBar';
import { ConfirmDialog } from '@/components/Dialog';
import { EXAM, gradeFor } from '@/config/exam';
import { useProgress } from '@/stores/progress';
import { toast } from '@/stores/toast';
import { cn } from '@/lib/cn';
import { findSolution, useArchive, type ArchiveFile } from './archive';
import { fallbackStructure, loadStructure, type ExamAufgabe, type ExamStructure, type ExamTeil } from './bundled';
import { PageImages, useObjectUrl } from './examPages';
import { TimerControl, useTimer } from './timer';

/**
 * Alte Prüfung am Bildschirm schreiben: links der Scan der aktuellen Teilaufgabe, rechts ein Antwortfeld.
 * Nach dem Abgeben vergleichst du jede Antwort mit der Lösungsseite und vergibst selbst Punkte.
 * Der Entwurf liegt unter `ap1:exam-draft:archiv-<gruppe>` (gleiches Schema wie bei den Probeklausuren).
 */
export function ArchiveWorkPage() {
  const [params] = useSearchParams();
  const id = params.get('id') ?? '';
  const { files, status, init } = useArchive();
  useEffect(() => {
    void init();
  }, [init]);

  const file = files.find((f) => f.id === id);
  const [structure, setStructure] = useState<ExamStructure>();
  useEffect(() => {
    if (!file) return;
    let alive = true;
    const group = file.bundled?.group;
    void (group ? loadStructure(group) : Promise.resolve(undefined)).then((s) => {
      if (alive) setStructure(s ?? fallbackStructure(EXAM.mockTaskCount, EXAM.mockTaskPoints));
    });
    return () => {
      alive = false;
    };
  }, [file]);

  if (!file) {
    if (status === 'loading' || status === 'idle') return <Shell />;
    return (
      <Shell>
        <EmptyState
          icon={FileQuestion}
          title="Prüfung nicht gefunden"
          text="Öffne die Prüfung erneut aus dem Prüfungsarchiv."
          action={<ButtonLink to="/pruefung/archiv">Zum Prüfungsarchiv</ButtonLink>}
          className="py-24"
        />
      </Shell>
    );
  }
  if (!structure) return <Shell />;
  return <Work key={file.id} file={file} solution={findSolution(files, file)} structure={structure} />;
}

function Shell({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <FocusTopBar closeTo="/pruefung/archiv" title="Prüfung bearbeiten" />
      {children}
    </div>
  );
}

/* ---------- Entwurf ---------- */

interface Draft {
  phase: 'running' | 'review';
  answers: Record<string, string>;
  scores: Record<string, number>;
  current: number;
}

const draftKey = (f: ArchiveFile) => `ap1:exam-draft:archiv-${f.bundled?.group ?? f.meta.groupKey ?? f.id}`;

function loadDraft(key: string): Draft | null {
  try {
    const raw = localStorage.getItem(key);
    const d = raw ? (JSON.parse(raw) as Draft) : null;
    return d && typeof d.answers === 'object' && typeof d.scores === 'object' ? d : null;
  } catch {
    return null;
  }
}

function storeDraft(key: string, d: Draft | null) {
  try {
    if (d) localStorage.setItem(key, JSON.stringify(d));
    else localStorage.removeItem(key);
  } catch {
    /* ohne Speicher geht nur der Entwurf verloren */
  }
}

/* ---------- Teilaufgaben ---------- */

interface Part {
  key: string;
  aufgabe: ExamAufgabe;
  teil: ExamTeil;
  label: string;
}

const ART_HINT: Record<string, string> = {
  text: 'Antwort in Stichpunkten oder ganzen Sätzen',
  tabelle: 'Tabelle: eine Zeile pro Eintrag, Spalten mit | trennen',
  rechnung: 'Rechenweg mit angeben – Einheiten nicht vergessen',
  zeichnung: 'Zeichnung: hier beschreiben oder auf Papier skizzieren und Stichworte notieren',
  auswahl: 'Auswahl: Buchstaben oder Nummern der richtigen Antworten',
  code: 'Pseudocode, SQL oder Programmcode',
};

function flatten(s: ExamStructure): Part[] {
  return s.aufgaben.flatMap((a) =>
    a.teile.map((t) => ({
      key: `${a.nr}${t.id}`,
      aufgabe: a,
      teil: t,
      label: t.id ? `${a.nr} ${t.id}` : `Aufgabe ${a.nr}`,
    })),
  );
}

const fmt = (n: number) => n.toLocaleString('de-DE');
const parseScore = (v: string) => Number(v.replace(',', '.'));

function Work({ file, solution, structure }: { file: ArchiveFile; solution?: ArchiveFile; structure: ExamStructure }) {
  const navigate = useNavigate();
  const addArchiveAttempt = useProgress((s) => s.addArchiveAttempt);
  const parts = useMemo(() => flatten(structure), [structure]);
  const key = draftKey(file);
  const [draft, setDraft] = useState<Draft>(
    () => loadDraft(key) ?? { phase: 'running', answers: {}, scores: {}, current: 0 },
  );
  const [confirm, setConfirm] = useState<'abgeben' | 'speichern' | null>(null);
  const [mobilePane, setMobilePane] = useState<'scan' | 'antwort'>('antwort');
  const [scanSide, setScanSide] = useState<'aufgabe' | 'loesung'>('aufgabe');
  const timer = useTimer(EXAM.durationMin * 60, draft.phase === 'running');
  const review = draft.phase === 'review';

  useEffect(() => storeDraft(key, draft), [key, draft]);
  useEffect(() => setScanSide(review && solution ? 'loesung' : 'aufgabe'), [review, solution]);

  const idx = Math.min(Math.max(0, draft.current), parts.length - 1);
  const part = parts[idx];
  const go = (i: number) => setDraft((d) => ({ ...d, current: Math.min(Math.max(0, i), parts.length - 1) }));

  const max = parts.reduce((s, p) => s + p.teil.punkte, 0);
  const sum = parts.reduce((s, p) => s + (draft.scores[p.key] ?? 0), 0);
  const scored = parts.filter((p) => draft.scores[p.key] !== undefined).length;
  const answered = parts.filter((p) => (draft.answers[p.key] ?? '').trim()).length;
  const g = gradeFor(sum, max);

  const save = () => {
    const perTask = structure.aufgaben.map((a) =>
      parts.filter((p) => p.aufgabe === a).reduce((s, p) => s + (draft.scores[p.key] ?? 0), 0),
    );
    addArchiveAttempt({ label: file.meta.title, points: sum, max, perTask });
    storeDraft(key, null);
    toast({ title: `Gespeichert: Note ${g.grade} (${g.label})`, text: `${fmt(sum)} von ${max} Punkten`, tone: 'success' });
    navigate('/pruefung/archiv');
  };

  // Scan-Seiten für die aktuelle Teilaufgabe
  const pages = scanSide === 'loesung' ? solution?.bundled?.pages : file.bundled?.pages;
  const focus =
    scanSide === 'loesung'
      ? (part.teil.loesungSeite ?? part.aufgabe.loesungSeiten?.[0])
      : (part.teil.seite ?? part.aufgabe.seiten[0]);
  const only = scanSide === 'loesung' ? part.aufgabe.loesungSeiten : part.aufgabe.seiten;
  const fileUrl = useObjectUrl(scanSide === 'loesung' ? solution : file);

  return (
    <div className="flex h-dvh flex-col">
      <FocusTopBar
        closeTo="/pruefung/archiv"
        title={file.meta.title}
        subtitle={review ? `Korrektur · ${scored} von ${parts.length} bewertet` : `${answered} von ${parts.length} beantwortet`}
        right={
          <div className="flex items-center gap-1.5">
            {!review && <TimerControl timer={timer} />}
            {review ? (
              <Button size="sm" icon={BookOpenCheck} onClick={() => setConfirm('speichern')}>
                <span className="max-sm:hidden">Ergebnis speichern</span>
              </Button>
            ) : (
              <Button size="sm" icon={Send} onClick={() => setConfirm('abgeben')}>
                <span className="max-sm:hidden">Abgeben</span>
              </Button>
            )}
          </div>
        }
      />

      <div className="flex border-b border-border bg-surface lg:hidden" role="tablist">
        {(['scan', 'antwort'] as const).map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={mobilePane === p}
            onClick={() => setMobilePane(p)}
            className={cn('flex-1 py-2 text-sm font-medium', mobilePane === p ? 'border-b-2 border-primary text-fg' : 'text-fg-muted')}
          >
            {p === 'scan' ? (review && solution ? 'Aufgabe / Lösung' : 'Aufgabe') : review ? 'Bewerten' : 'Antwort'}
          </button>
        ))}
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Scan */}
        <div className={cn('flex min-w-0 flex-1 flex-col lg:border-r lg:border-border', mobilePane !== 'scan' && 'max-lg:hidden')}>
          {review && solution && (
            <div className="flex gap-1 border-b border-border bg-surface p-1.5">
              {(['aufgabe', 'loesung'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScanSide(s)}
                  aria-pressed={scanSide === s}
                  className={cn(
                    'h-8 flex-1 rounded-lg text-sm font-medium',
                    scanSide === s ? 'bg-primary-soft text-primary-ink' : 'text-fg-muted hover:bg-surface-2',
                  )}
                >
                  {s === 'aufgabe' ? 'Aufgabe' : 'Lösung'}
                </button>
              ))}
            </div>
          )}
          <div className="min-h-0 flex-1">
            {pages ? (
              <PageImages pages={pages} focus={focus} only={only} label={file.meta.title} />
            ) : fileUrl ? (
              <iframe src={fileUrl} title={file.name} className="size-full border-0" />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-fg-muted">Lade Datei …</div>
            )}
          </div>
        </div>

        {/* Antwortbogen */}
        <div className={cn('flex w-full min-w-0 flex-col bg-surface lg:w-[440px] lg:shrink-0', mobilePane !== 'antwort' && 'max-lg:hidden')}>
          <nav className="space-y-2 border-b border-border p-3" aria-label="Teilaufgaben">
            {structure.aufgaben.map((a) => (
              <div key={a.nr} className="flex flex-wrap items-center gap-1">
                <span className="w-16 shrink-0 text-xs font-semibold text-fg-muted">Aufg. {a.nr}</span>
                {parts
                  .map((p, i) => ({ p, i }))
                  .filter(({ p }) => p.aufgabe === a)
                  .map(({ p, i }) => {
                    const done = review ? draft.scores[p.key] !== undefined : !!(draft.answers[p.key] ?? '').trim();
                    return (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => go(i)}
                        aria-current={i === idx ? 'step' : undefined}
                        title={`${p.label} · ${p.teil.punkte} P.`}
                        className={cn(
                          'h-7 min-w-8 rounded-md px-1.5 text-xs font-medium tabular-nums transition-colors',
                          i === idx
                            ? 'bg-primary text-primary-fg'
                            : done
                              ? 'bg-success-soft text-success-ink'
                              : 'bg-surface-2 text-fg-muted hover:bg-surface-3',
                        )}
                      >
                        {p.teil.id || a.nr}
                      </button>
                    );
                  })}
              </div>
            ))}
          </nav>

          <div className="min-h-0 flex-1 overflow-auto p-4">
            <div className="text-xs font-medium text-fg-muted">
              Aufgabe {part.aufgabe.nr}
              {part.aufgabe.thema && ` · ${part.aufgabe.thema}`}
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold">{part.teil.id ? `Teilaufgabe ${part.label}` : part.label}</h2>
              <span className="shrink-0 text-sm text-fg-muted tabular-nums">{fmt(part.teil.punkte)} Punkte</span>
            </div>
            {part.teil.seite && (
              <p className="mt-1 text-xs text-fg-subtle">
                Aufgabentext auf Seite {part.teil.seite}
                {review && part.teil.loesungSeite && ` · Lösung auf Seite ${part.teil.loesungSeite}`}
              </p>
            )}

            {review ? (
              <>
                <div className="mt-4 text-xs font-medium text-fg-muted">Deine Antwort</div>
                <div className="mt-1 min-h-20 rounded-xl border border-border bg-surface-2 p-3 text-sm whitespace-pre-wrap">
                  {(draft.answers[part.key] ?? '').trim() || <span className="text-fg-subtle">Keine Antwort</span>}
                </div>
                <div className="mt-4 text-xs font-medium text-fg-muted">
                  Punkte nach Lösung{!solution && ' (zu dieser Prüfung gibt es keine Lösung im Archiv)'}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <input
                    inputMode="decimal"
                    value={draft.scores[part.key] === undefined ? '' : String(draft.scores[part.key]).replace('.', ',')}
                    onChange={(e) => {
                      const raw = e.target.value.trim();
                      const v = parseScore(raw);
                      setDraft((d) => {
                        const scores = { ...d.scores };
                        if (raw === '' || !Number.isFinite(v)) delete scores[part.key];
                        else scores[part.key] = Math.min(Math.max(0, v), part.teil.punkte);
                        return { ...d, scores };
                      });
                    }}
                    placeholder="–"
                    aria-label={`Punkte für ${part.label}`}
                    className="h-10 w-20 rounded-lg border border-border-strong bg-surface px-3 text-right tabular-nums"
                  />
                  <span className="text-sm text-fg-muted">von {fmt(part.teil.punkte)}</span>
                  <div className="ml-auto flex gap-1">
                    {[0, part.teil.punkte / 2, part.teil.punkte].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, scores: { ...d.scores, [part.key]: v } }))}
                        className="h-8 rounded-lg bg-surface-2 px-2.5 text-xs font-medium tabular-nums hover:bg-surface-3"
                      >
                        {v === 0 ? '0' : v === part.teil.punkte ? 'voll' : fmt(v)}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <textarea
                  value={draft.answers[part.key] ?? ''}
                  onChange={(e) => {
                    const v = e.target.value;
                    setDraft((d) => ({ ...d, answers: { ...d.answers, [part.key]: v } }));
                  }}
                  placeholder={(part.teil.art && ART_HINT[part.teil.art]) || 'Deine Antwort'}
                  aria-label={`Antwort für ${part.label}`}
                  className={cn(
                    'mt-4 min-h-64 w-full resize-y rounded-xl border border-border bg-surface p-3 text-sm leading-relaxed text-fg placeholder:text-fg-subtle focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none',
                    (part.teil.art === 'code' || part.teil.art === 'tabelle' || part.teil.art === 'rechnung') && 'font-mono',
                  )}
                />
              </>
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-border p-3">
            <Button variant="secondary" size="sm" icon={ArrowLeft} disabled={idx === 0} onClick={() => go(idx - 1)}>
              Zurück
            </Button>
            <span className="flex-1 text-center text-xs text-fg-muted tabular-nums">
              {review ? `${fmt(sum)} / ${max} P. · Note ${g.grade}` : `${idx + 1} / ${parts.length}`}
            </span>
            <Button size="sm" iconRight={ArrowRight} disabled={idx === parts.length - 1} onClick={() => go(idx + 1)}>
              Weiter
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirm === 'abgeben'}
        title="Prüfung abgeben?"
        confirmLabel="Abgeben und korrigieren"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null);
          setDraft((d) => ({ ...d, phase: 'review', current: 0 }));
        }}
      >
        Du hast {answered} von {parts.length} Teilaufgaben beantwortet. Danach vergleichst du jede Antwort mit der
        Lösung und vergibst selbst Punkte.
      </ConfirmDialog>
      <ConfirmDialog
        open={confirm === 'speichern'}
        title="Ergebnis speichern?"
        confirmLabel="Speichern"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null);
          save();
        }}
      >
        {fmt(sum)} von {max} Punkten, Note {g.grade} ({g.label}).
        {scored < parts.length && ` ${parts.length - scored} Teilaufgaben sind noch nicht bewertet und zählen mit 0 Punkten.`}
      </ConfirmDialog>
    </div>
  );
}
