import { useMemo, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  BookOpenCheck,
  Brain,
  CalendarDays,
  ChevronRight,
  Database,
  Download,
  Eye,
  FileText,
  Focus,
  Monitor,
  Moon,
  Palette,
  Shapes,
  Sparkles,
  Sun,
  Trash,
  Upload,
  type LucideIcon,
} from 'lucide-react';
import { ALL_SUBTOPICS, CONTENT_SIGNATURE, MOCK_EXAMS } from '@/content';
import { hasAnyContent } from '@/content/units';
import { EXAM } from '@/config/exam';
import { Button, Card, Field, PageHeader, Segmented, Switch, inputCls } from '@/components/ui';
import { ConfirmDialog } from '@/components/Dialog';
import { useSettings, type LearnMode, type ThemePref } from '@/stores/settings';
import { useProgress } from '@/stores/progress';
import { usePlanStore } from '@/stores/plan';
import { toast } from '@/stores/toast';
import { addDaysISO, fmt, todayISO } from '@/lib/dates';
import { cn } from '@/lib/cn';
import { SAVE_FAILED, saveFile } from '@/lib/download';
import { buildBackup, parseBackup, summarizeBackup, type Backup } from '@/lib/backup';

export function SettingsPage() {
  const s = useSettings();
  const [examDraft, setExamDraft] = useState(s.examDate);
  const today = todayISO();
  const examError = examDraft && examDraft <= today ? 'Das Datum muss in der Zukunft liegen.' : undefined;

  const stats = useMemo(() => {
    const withContent = ALL_SUBTOPICS.filter((e) => hasAnyContent(e.subtopic));
    const placeholder = withContent.filter((e) => e.subtopic.status === 'platzhalter').length;
    return {
      total: ALL_SUBTOPICS.length,
      withContent: withContent.length,
      placeholder,
      exams: MOCK_EXAMS.length,
    };
  }, []);

  return (
    <div>
      <PageHeader title="Einstellungen" subtitle="Alles wird nur auf diesem Gerät gespeichert – ohne Konto, ohne Server." />
      <div className="max-w-3xl space-y-6">
        <Section icon={Palette} title="Darstellung">
          <Row label="Farbschema" description="„Auto“ folgt der Einstellung deines Geräts.">
            <Segmented<ThemePref>
              label="Farbschema"
              value={s.theme}
              onChange={s.setTheme}
              options={[
                { value: 'light', label: 'Hell', icon: Sun },
                { value: 'system', label: 'Auto', icon: Monitor },
                { value: 'dark', label: 'Dunkel', icon: Moon },
              ]}
            />
          </Row>
          <Switch
            checked={s.motion === 'reduziert'}
            onChange={(v) => s.setMotion(v ? 'reduziert' : 'auto')}
            label="Bewegung reduzieren"
            description="Weniger Animationen und Übergänge. Ist die Option in deinem Betriebssystem aktiv, gilt sie hier automatisch."
          />
        </Section>

        <Section icon={Brain} title="Lernmodus">
          <p className="text-sm text-fg-muted">
            Menschen lernen unterschiedlich. Wähle, was dir hilft, bei der Sache zu bleiben – du kannst jederzeit wechseln.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Lernmodus">
            <ModeCard
              mode="interaktiv"
              active={s.learnMode === 'interaktiv'}
              onSelect={s.setLearnMode}
              icon={Sparkles}
              title="Interaktiv"
              text="Diagramme erkunden, Schritte aufdecken, bewegte Bilder und sanfte Animationen."
              good="Gut, wenn du durch Ausprobieren lernst und Abwechslung brauchst."
            />
            <ModeCard
              mode="fokus"
              active={s.learnMode === 'fokus'}
              onSelect={s.setLearnMode}
              icon={Focus}
              title="Fokus"
              text="Alles sofort sichtbar, ruhige Darstellung, Bilder stehen still, keine Klick-Erkundung."
              good="Gut, wenn dich Interaktionen ablenken oder du schnell wiederholen willst."
            />
          </div>
          <Link to="/so-lernst-du" className="inline-flex items-center gap-1 text-sm font-medium text-primary-ink hover:underline">
            Warum es zwei Modi gibt
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </Section>

        <Section icon={CalendarDays} title="Prüfung">
          <Field
            label="Prüfungstermin"
            error={examError}
            hint={
              s.examDate === EXAM.defaultDate
                ? `Voreingestellt: bundesweiter AP1-Termin ${fmt(EXAM.defaultDate, 'd. MMMM yyyy')}. Bitte mit deiner IHK-Einladung abgleichen.`
                : 'Wird für Countdown, Lernplan und Wiederholungen verwendet.'
            }
          >
            <input
              type="date"
              className={cn(inputCls, 'sm:max-w-56')}
              value={examDraft}
              min={addDaysISO(today, 1)}
              onChange={(e) => {
                setExamDraft(e.target.value);
                if (e.target.value && e.target.value > today) s.setExamDate(e.target.value);
              }}
            />
          </Field>
          {s.examDate !== EXAM.defaultDate && (
            <button
              type="button"
              className="text-sm font-medium text-primary-ink hover:underline"
              onClick={() => {
                setExamDraft(EXAM.defaultDate);
                s.setExamDate(EXAM.defaultDate);
              }}
            >
              Zurück auf den bundesweiten Termin ({fmt(EXAM.defaultDate, 'd. MMMM yyyy')})
            </button>
          )}
        </Section>

        <Section icon={FileText} title="Inhalte">
          <Switch
            checked={s.showPlaceholderHints}
            onChange={s.setShowPlaceholderHints}
            label="Platzhalter kennzeichnen"
            description="Markiert recherchierte Beispielinhalte, die noch durch geprüfte Unterlagen ersetzt werden."
          />
          <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <Stat label="Unterthemen" value={stats.total} />
            <Stat label="mit Inhalt" value={stats.withContent} />
            <Stat label="davon Platzhalter" value={stats.placeholder} />
            <Stat label="Probeklausuren" value={stats.exams} />
          </dl>
        </Section>

        <DataSection />

        <Section icon={Shapes} title="Mehr">
          <ul className="-mx-2 divide-y divide-border">
            <LinkRow to="/so-lernst-du" icon={BookOpenCheck} title="So lernst du hier" text="Die Lernmethoden hinter dem Portal – kurz erklärt." />
            <LinkRow to="/ueben#modelle" icon={Sparkles} title="Interaktive Modelle" text="Alle Diagramme zum freien Ausprobieren." />
            <LinkRow to="/diagramme" icon={Eye} title="Diagramm-Galerie" text="Für Inhalte-Autor:innen: alle Diagramme mit ihren Optionen." />
            <LinkRow to="/illustrationen" icon={Palette} title="Illustrationen" text="Alle animierten Illustrationen für Teile, Themen und Bereiche." />
          </ul>
          <p className="text-xs text-fg-subtle">Inhaltsstand {CONTENT_SIGNATURE}</p>
        </Section>
      </div>
    </div>
  );
}

/* ---------- Daten ---------- */

const IMPORT_ERROR: Record<'json' | 'format' | 'neuer', string> = {
  json: 'Die Datei ist keine gültige Sicherung (kein JSON).',
  format: 'Bitte eine Sicherung wählen, die hier über „Sicherung herunterladen“ erstellt wurde.',
  neuer: 'Diese Sicherung stammt aus einer neueren Version des Portals. Bitte lade die Seite neu und versuche es nochmal.',
};

function backupDate(b: Backup) {
  return b.exportedAt ? fmt(todayISOFrom(b.exportedAt), 'd. MMMM yyyy') : 'unbekanntem Datum';
}

/** Lokales Datum eines ISO-Zeitstempels (nicht UTC), damit kurz vor Mitternacht nicht der Vortag erscheint. */
function todayISOFrom(stamp: string) {
  return todayISO(new Date(stamp));
}

function DataSection() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Backup | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const activityDays = useProgress((s) => Object.keys(s.activity).length);

  const exportData = () => {
    const p = useProgress.getState();
    const st = useSettings.getState();
    const backup = buildBackup(
      {
        lessons: p.lessons,
        decks: p.decks,
        cards: p.cards,
        quizzes: p.quizzes,
        mistakes: p.mistakes,
        activity: p.activity,
        exams: p.exams,
        archive: p.archive,
        trainers: p.trainers,
        kann: p.kann,
        last: p.last,
      },
      { theme: st.theme, learnMode: st.learnMode, motion: st.motion, showPlaceholderHints: st.showPlaceholderHints, examDate: st.examDate },
      usePlanStore.getState().config,
    );
    void saveFile(`ap1-lernstand-${todayISO()}.json`, JSON.stringify(backup, null, 2), 'application/json').then((r) =>
      r === 'saved'
        ? toast({ title: 'Sicherung heruntergeladen', text: 'Bewahre die Datei gut auf – sie enthält deinen ganzen Lernstand.', tone: 'success' })
        : toast({ ...SAVE_FAILED[r], tone: 'warning' }),
    );
  };

  const onFile = async (f: File | undefined) => {
    if (fileRef.current) fileRef.current.value = '';
    if (!f) return;
    const r = parseBackup(await f.text().catch(() => ''));
    if (r.ok) setPending(r.backup);
    else toast({ title: 'Datei passt nicht', text: IMPORT_ERROR[r.reason], tone: 'warning' });
  };

  const applyBackup = (b: Backup) => {
    useProgress.getState().importData(b.progress);
    const st = useSettings.getState();
    const { theme, learnMode, motion, showPlaceholderHints, examDate } = b.settings;
    if (theme) st.setTheme(theme);
    if (learnMode) st.setLearnMode(learnMode);
    if (motion) st.setMotion(motion);
    if (showPlaceholderHints !== undefined) st.setShowPlaceholderHints(showPlaceholderHints);
    if (examDate) st.setExamDate(examDate);
    if (b.plan) usePlanStore.getState().setConfig(b.plan);
    else usePlanStore.getState().clear();
    setPending(null);
    toast({ title: 'Sicherung eingespielt', text: `Dein Lernstand vom ${backupDate(b)} ist wieder da.`, tone: 'success' });
  };

  const summary = pending ? summarizeBackup(pending) : null;

  return (
    <Section icon={Database} title="Deine Daten">
      <p className="text-sm text-fg-muted">
        Fortschritt, Lernplan und Einstellungen liegen nur in diesem Browser. Deine alten Prüfungen bleiben in deinem eigenen
        Ordner. Nichts davon wird hochgeladen. Wechselst du Gerät oder Browser, nimm deinen Stand per Sicherung mit.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" icon={Download} onClick={exportData}>
          Sicherung herunterladen
        </Button>
        <Button variant="secondary" icon={Upload} onClick={() => fileRef.current?.click()}>
          Sicherung einspielen
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => void onFile(e.target.files?.[0])}
        />
      </div>
      <p className="text-xs text-fg-subtle">
        Nicht in der Sicherung: die Dateien deiner alten Prüfungen – die liegen ja schon in deinem Ordner. Nach einem Gerätewechsel
        verknüpfst du ihn einfach neu.
      </p>
      <div className="flex flex-col gap-3 rounded-xl border border-danger/30 p-4 sm:flex-row sm:items-center">
        <div className="flex-1 text-sm">
          <div className="font-medium">Lernstand zurücksetzen</div>
          <div className="text-fg-muted">Löscht Fortschritt, Lernkarten-Stand, Fehlerheft und Ergebnisse auf diesem Gerät.</div>
        </div>
        <Button
          variant="outline"
          icon={Trash}
          className="self-start border-danger/40 text-danger-ink hover:bg-danger-soft sm:self-auto"
          onClick={() => setConfirmReset(true)}
        >
          Zurücksetzen
        </Button>
      </div>

      <ConfirmDialog
        open={!!pending}
        title="Sicherung einspielen?"
        confirmLabel="Einspielen"
        onConfirm={() => pending && applyBackup(pending)}
        onCancel={() => setPending(null)}
      >
        {pending && summary && (
          <>
            <p>
              Stand vom <strong>{backupDate(pending)}</strong>. Dein aktueller Lernstand auf diesem Gerät wird dabei ersetzt.
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <SummaryItem n={summary.lessons} one="Lektion" many="Lektionen" />
              <SummaryItem n={summary.decks} one="Kartenstapel" many="Kartenstapel" />
              <SummaryItem n={summary.quizzes} one="Quiz bestanden" many="Quizze bestanden" />
              <SummaryItem n={summary.exams} one="Prüfungsergebnis" many="Prüfungsergebnisse" />
              <SummaryItem n={summary.days} one="Lerntag" many="Lerntage" />
              <SummaryItem n={summary.kann} one="Haken in Kann-Listen" many="Haken in Kann-Listen" />
              <li className="text-fg-muted">{summary.hasPlan ? 'mit Lernplan' : 'ohne Lernplan'}</li>
            </ul>
          </>
        )}
      </ConfirmDialog>
      <ConfirmDialog
        open={confirmReset}
        title="Lernstand wirklich löschen?"
        confirmLabel="Alles löschen"
        tone="danger"
        onConfirm={() => {
          useProgress.getState().reset();
          setConfirmReset(false);
          toast({ title: 'Lernstand gelöscht', text: 'Du startest wieder bei null. Lernplan und Einstellungen bleiben.' });
        }}
        onCancel={() => setConfirmReset(false)}
      >
        {activityDays > 0
          ? `Du hast an ${activityDays} ${activityDays === 1 ? 'Tag' : 'Tagen'} gelernt. Lade vorher eine Sicherung herunter, wenn du den Stand behalten willst.`
          : 'Das lässt sich nicht rückgängig machen.'}
      </ConfirmDialog>
    </Section>
  );
}

function SummaryItem({ n, one, many }: { n: number; one: string; many: string }) {
  return (
    <li className="text-fg-muted">
      <span className="font-semibold text-fg tabular-nums">{n}</span> {n === 1 ? one : many}
    </li>
  );
}

/* ---------- Bausteine ---------- */

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2.5 font-semibold">
        <Icon className="size-4.5 text-fg-subtle" aria-hidden />
        {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </Card>
  );
}

function Row({ label, description, children }: { label: string; description?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="text-sm font-medium">{label}</div>
        {description && <div className="mt-0.5 text-sm text-fg-muted">{description}</div>}
      </div>
      {children}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-surface-2 p-3">
      <dt className="text-xs text-fg-subtle">{label}</dt>
      <dd className="mt-0.5 text-lg font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function ModeCard({
  mode,
  active,
  onSelect,
  icon: Icon,
  title,
  text,
  good,
}: {
  mode: LearnMode;
  active: boolean;
  onSelect: (m: LearnMode) => void;
  icon: LucideIcon;
  title: string;
  text: string;
  good: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={() => onSelect(mode)}
      className={cn(
        'flex flex-col rounded-2xl border p-4 text-left transition-[border-color,box-shadow]',
        active ? 'border-primary bg-primary-soft/40 shadow-[0_0_0_1px_var(--primary)]' : 'border-border hover:border-border-strong',
      )}
    >
      <span className="flex items-center gap-2 font-semibold">
        <Icon className={cn('size-4.5', active ? 'text-primary-ink' : 'text-fg-subtle')} aria-hidden />
        {title}
      </span>
      <span className="mt-1.5 text-sm text-fg-muted">{text}</span>
      <span className="mt-2 text-xs text-fg-subtle">{good}</span>
    </button>
  );
}

function LinkRow({ to, icon: Icon, title, text }: { to: string; icon: LucideIcon; title: string; text: string }) {
  return (
    <li>
      <Link to={to} className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-surface-2">
        <Icon className="size-4.5 shrink-0 text-fg-subtle" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium">{title}</span>
          <span className="block text-sm text-fg-muted">{text}</span>
        </span>
        <ChevronRight className="size-4 shrink-0 text-fg-subtle" aria-hidden />
      </Link>
    </li>
  );
}
