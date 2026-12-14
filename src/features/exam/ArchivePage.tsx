import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  FileCheck,
  FileText,
  FolderOpen,
  FolderSync,
  HardDrive,
  Image as ImageIcon,
  KeyRound,
  LinkOff,
  PenLine,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Trash,
  Upload,
} from 'lucide-react';
import { Badge, Button, ButtonLink, Card, PageHeader, SectionTitle, Segmented } from '@/components/ui';
import { useProgress } from '@/stores/progress';
import { gradeFor } from '@/config/exam';
import { fmt } from '@/lib/dates';
import { cn } from '@/lib/cn';
import { Breadcrumbs } from '@/features/learn/shared';
import { KIND_LABEL, findSolution, formatBytes, supportsFolderLink, useArchive, type ArchiveFile } from './archive';
import { GradeChip, formatPoints } from './shared';
import { IS_ARTIFACT } from '@/lib/env';

type Filter = 'ap1' | 'alle';

export function ArchivePage() {
  const { status, files, folderName, error, init, linkFolder, regrant, rescan, unlink, addFiles, removeFile } =
    useArchive();
  const attempts = useProgress((s) => s.archive);
  const [filter, setFilter] = useState<Filter>('ap1');
  const [q, setQ] = useState('');
  const [keep, setKeep] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const canLink = supportsFolderLink();

  useEffect(() => {
    void init();
  }, [init]);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return files.filter(
      (f) =>
        (filter === 'alle' || f.meta.exam !== 'AP2') &&
        (!needle || f.name.toLowerCase().includes(needle) || f.meta.title.toLowerCase().includes(needle)),
    );
  }, [files, filter, q]);

  const groups = useMemo(() => {
    const m = new Map<string, ArchiveFile[]>();
    for (const f of visible) {
      const k = f.meta.year ? String(f.meta.year) : 'Ohne Jahresangabe';
      m.set(k, [...(m.get(k) ?? []), f]);
    }
    return [...m.entries()];
  }, [visible]);

  const hasAnything = files.length > 0 || !!folderName;

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Prüfung', to: '/pruefung' }, { label: 'Prüfungsarchiv' }]} />
      <PageHeader
        title="Prüfungsarchiv"
        subtitle="Deine alten Prüfungen als Generalprobe – direkt aus deinem eigenen Ordner, ohne Upload."
      />

      {/* Datenschutz + Urheberrecht */}
      <div className="mb-8 grid grid-cols-1 gap-3 md:grid-cols-2">
        <Card className="flex gap-3 p-4">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success-ink" aria-hidden />
          <div className="text-sm">
            <div className="font-semibold">Bleibt auf deinem Gerät</div>
            <p className="mt-0.5 text-fg-muted">
              Nichts wird hochgeladen – auch nicht auf den Server dieses Portals. Beim verknüpften Ordner liest die App
              die Dateien direkt von deiner Festplatte, es entstehen keine Kopien.
            </p>
          </div>
        </Card>
        <Card className="flex gap-3 p-4">
          <Scale className="mt-0.5 size-5 shrink-0 text-warning-ink" aria-hidden />
          <div className="text-sm">
            <div className="font-semibold">Nur eigene, rechtmäßige Exemplare</div>
            <p className="mt-0.5 text-fg-muted">
              IHK-Prüfungen sind urheberrechtlich geschützt. Nutze Prüfungen, die du rechtmäßig hast – z. B. vom
              Ausbildungsbetrieb, der Berufsschule oder gekauft (u. a. beim U-Form Verlag) – und gib sie nicht weiter.
            </p>
          </div>
        </Card>
      </div>

      {/* Verbinden */}
      <section aria-labelledby="connect" className="mb-10">
        <SectionTitle>
          <span id="connect">Prüfungen einbinden</span>
        </SectionTitle>

        {status === 'needs-permission' && folderName && (
          <Card className="mb-4 flex flex-col gap-3 border-warning/40 bg-warning-soft p-4 sm:flex-row sm:items-center">
            <KeyRound className="size-5 shrink-0 text-warning-ink" aria-hidden />
            <p className="flex-1 text-sm">
              Dein Browser fragt aus Sicherheitsgründen erneut nach dem Zugriff auf den Ordner{' '}
              <strong>„{folderName}“</strong>.
            </p>
            <Button size="sm" onClick={() => void regrant()}>
              Zugriff erlauben
            </Button>
          </Card>
        )}
        {status === 'error' && error && (
          <Card className="mb-4 border-danger/40 bg-danger-soft p-4 text-sm text-danger-ink">
            Das hat nicht geklappt: {error}
          </Card>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card className="flex flex-col p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-primary-soft text-primary-ink">
                <FolderOpen className="size-5" aria-hidden />
              </span>
              <div>
                <div className="font-semibold">Ordner verknüpfen</div>
                <div className="text-xs text-fg-muted">Empfohlen · keine Kopien</div>
              </div>
            </div>
            {folderName ? (
              <>
                <p className="mt-4 flex-1 text-sm text-fg-muted">
                  Verknüpft mit <strong className="text-fg">„{folderName}“</strong>. Neue PDFs in diesem Ordner
                  erscheinen nach „Neu einlesen“.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" icon={RefreshCw} onClick={() => void rescan()}>
                    Neu einlesen
                  </Button>
                  {canLink && (
                    <Button size="sm" variant="ghost" icon={FolderSync} onClick={() => void linkFolder()}>
                      Anderer Ordner
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" icon={LinkOff} onClick={() => void unlink()}>
                    Verknüpfung lösen
                  </Button>
                </div>
              </>
            ) : canLink ? (
              <>
                <p className="mt-4 flex-1 text-sm text-fg-muted">
                  Wähle den Ordner, in dem deine Prüfungs-PDFs liegen. Unterordner werden mit eingelesen. Du musst den
                  Zugriff nur einmal pro Sitzung bestätigen.
                </p>
                <Button className="mt-4 self-start" icon={FolderOpen} onClick={() => void linkFolder()}>
                  Ordner auswählen
                </Button>
              </>
            ) : (
              <p className="mt-4 flex-1 text-sm text-fg-muted">
                {IS_ARTIFACT
                  ? 'In dieser Vorschau geht das Verknüpfen von Ordnern nicht. In der fertigen App klappt es in Chrome, Edge, Brave oder Opera am Computer.'
                  : 'Dein Browser unterstützt das Verknüpfen von Ordnern nicht. Das geht in Chrome, Edge, Brave oder Opera am Computer. Nutze alternativ „Dateien öffnen“.'}
              </p>
            )}
          </Card>

          <Card className="flex flex-col p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-2 text-fg-muted">
                <Upload className="size-5" aria-hidden />
              </span>
              <div>
                <div className="font-semibold">Dateien öffnen</div>
                <div className="text-xs text-fg-muted">Funktioniert in jedem Browser</div>
              </div>
            </div>
            <p className="mt-4 flex-1 text-sm text-fg-muted">
              Wähle einzelne PDFs aus. Sie bleiben nur bis zum Schließen des Tabs geöffnet – außer du lässt sie im
              Browser merken.
            </p>
            <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={keep}
                onChange={(e) => setKeep(e.target.checked)}
                className="mt-0.5 size-4 accent-[var(--primary)]"
              />
              <span>
                Im Browser merken
                <span className="block text-xs text-fg-muted">
                  Legt eine Kopie im Speicher dieses Browsers an (nicht auf dem Server).
                </span>
              </span>
            </label>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf,image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                if (e.target.files) void addFiles(e.target.files, keep);
                e.target.value = '';
              }}
            />
            <Button variant="secondary" className="mt-4 self-start" icon={Upload} onClick={() => inputRef.current?.click()}>
              Dateien auswählen
            </Button>
          </Card>
        </div>
      </section>

      {/* Liste */}
      <section aria-labelledby="files" className="mb-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 id="files" className="text-base font-semibold tracking-tight">
            Deine Prüfungen {files.length > 0 && <span className="font-normal text-fg-muted">({files.length})</span>}
          </h2>
          {files.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-subtle" aria-hidden />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Suchen …"
                  aria-label="Prüfungen durchsuchen"
                  className="h-9 w-40 rounded-xl border border-border bg-surface pr-3 pl-8 text-sm sm:w-52"
                />
              </label>
              <Segmented
                size="sm"
                label="Filter Prüfungsart"
                value={filter}
                onChange={setFilter}
                options={[
                  { value: 'ap1', label: 'AP1' },
                  { value: 'alle', label: 'Alle' },
                ]}
              />
            </div>
          )}
        </div>

        {status === 'loading' && files.length === 0 ? (
          <Card className="p-8 text-center text-sm text-fg-muted">Lese Ordner ein …</Card>
        ) : !hasAnything ? (
          <EmptyArchive />
        ) : visible.length === 0 ? (
          <Card className="p-8 text-center text-sm text-fg-muted">
            Keine passenden Dateien.{' '}
            {filter === 'ap1' && files.length > 0 && 'Tipp: Stell den Filter auf „Alle“.'}
          </Card>
        ) : (
          <div className="space-y-6">
            {groups.map(([year, list]) => (
              <div key={year}>
                <div className="mb-2 text-sm font-semibold text-fg-muted">{year}</div>
                <Card className="divide-y divide-border">
                  {list.map((f) => {
                    const sol = findSolution(files, f);
                    const Icon = f.type.startsWith('image/') && !f.bundled ? ImageIcon : f.meta.kind === 'loesung' ? FileCheck : FileText;
                    return (
                      <div key={f.id} className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <span
                            className={cn(
                              'flex size-10 shrink-0 items-center justify-center rounded-xl',
                              f.meta.kind === 'loesung' ? 'bg-success-soft text-success-ink' : 'bg-surface-2 text-fg-muted',
                            )}
                          >
                            <Icon className="size-5" aria-hidden />
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="truncate font-medium">{f.meta.title}</span>
                              <Badge tone={f.meta.kind === 'loesung' ? 'success' : 'neutral'}>{KIND_LABEL[f.meta.kind]}</Badge>
                              {f.meta.exam === 'AP2' && <Badge tone="warning">AP2</Badge>}
                              {sol && <Badge tone="primary">Lösung vorhanden</Badge>}
                            </div>
                            <div className="mt-0.5 truncate text-xs text-fg-muted">
                              {f.bundled ? `${f.bundled.pages.length} Seiten` : `${f.path} · ${formatBytes(f.size)}`}
                              {f.source === 'lokal' && ' · lokal mitgeliefert'}
                              {f.source === 'browser' && ' · im Browser gemerkt'}
                              {f.source === 'sitzung' && ' · nur diese Sitzung'}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 gap-2 sm:justify-end">
                          {f.source !== 'ordner' && f.source !== 'lokal' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              icon={Trash}
                              aria-label={`${f.name} entfernen`}
                              onClick={() => void removeFile(f.id)}
                            >
                              <span className="sr-only">Entfernen</span>
                            </Button>
                          )}
                          <ButtonLink size="sm" variant="secondary" to={`/pruefung/archiv/ansehen?id=${encodeURIComponent(f.id)}`}>
                            Öffnen
                          </ButtonLink>
                          {f.meta.kind !== 'loesung' &&
                            (f.bundled ? (
                              <ButtonLink size="sm" icon={PenLine} to={`/pruefung/archiv/bearbeiten?id=${encodeURIComponent(f.id)}`}>
                                Frage für Frage
                              </ButtonLink>
                            ) : (
                              <ButtonLink
                                size="sm"
                                to={`/pruefung/archiv/ansehen?id=${encodeURIComponent(f.id)}&modus=pruefung`}
                              >
                                Als Prüfung schreiben
                              </ButtonLink>
                            ))}
                        </div>
                      </div>
                    );
                  })}
                </Card>
              </div>
            ))}
          </div>
        )}
      </section>

      {attempts.length > 0 && (
        <section aria-labelledby="attempts" className="mb-10">
          <SectionTitle>
            <span id="attempts">Deine Durchgänge</span>
          </SectionTitle>
          <Card className="divide-y divide-border">
            {[...attempts]
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((a) => {
                const g = gradeFor(a.points, a.max);
                return (
                  <div key={a.id} className="flex items-center gap-3 px-4 py-3">
                    <GradeChip grade={g.grade} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{a.label}</div>
                      <div className="text-xs text-fg-muted">{fmt(a.date.slice(0, 10), 'd. MMM yyyy')}</div>
                    </div>
                    <div className="text-right text-sm font-semibold tabular-nums">
                      {formatPoints(a.points)} / {a.max}
                    </div>
                  </div>
                );
              })}
          </Card>
        </section>
      )}

      <p className="text-xs text-fg-subtle">
        <HardDrive className="mr-1 inline size-3.5 align-[-2px]" aria-hidden />
        Bewertungen deiner Durchgänge werden wie dein Lernfortschritt nur lokal gespeichert. Mehr dazu in den{' '}
        <Link to="/einstellungen" className="underline underline-offset-2">
          Einstellungen
        </Link>
        .
      </p>
    </div>
  );
}

function EmptyArchive() {
  return (
    <Card className="p-6 sm:p-8">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-surface-2 text-fg-muted">
          <FolderOpen className="size-6" aria-hidden />
        </div>
        <h3 className="mt-4 font-semibold">Noch keine Prüfungen eingebunden</h3>
        <p className="mt-1 text-sm text-fg-muted">So klappt es am besten:</p>
      </div>
      <ol className="mx-auto mt-5 max-w-lg space-y-3 text-sm">
        {[
          <>Lege einen Ordner an, z. B. <code className="rounded bg-surface-2 px-1">Dokumente/AP1-Prüfungen</code>.</>,
          <>
            Benenne die Dateien nach dem Muster{' '}
            <code className="rounded bg-surface-2 px-1">AP1_Fruehjahr_2025_Aufgaben.pdf</code> und{' '}
            <code className="rounded bg-surface-2 px-1">AP1_Fruehjahr_2025_Loesung.pdf</code> – dann ordnet die App
            Aufgaben und Lösung automatisch zu.
          </>,
          <>Verknüpfe den Ordner oben. Fertig – nichts wird hochgeladen.</>,
        ].map((t, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary-ink">
              {i + 1}
            </span>
            <span className="text-fg-muted">{t}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
