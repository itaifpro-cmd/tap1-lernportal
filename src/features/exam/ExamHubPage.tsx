import { Link } from 'react-router';
import {
  ArrowRight,
  CalendarDays,
  Calculator,
  ChevronRight,
  Clock,
  FileText,
  FolderOpen,
  GraduationCap,
  ListChecks,
  Percent,
  PenLine,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { MOCK_EXAMS } from '@/content';
import { EXAM, GRADE_SCALE, gradeFor } from '@/config/exam';
import { EXAM_INFO_STATUS, EXAM_TIPS, OPERATORS } from '@/content/exam-info';
import { ButtonLink, Card, PageHeader, SectionTitle, StatusBadge } from '@/components/ui';
import { Inline } from '@/components/RichText';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { useCountdown } from '@/layout/useCountdown';
import { fmt } from '@/lib/dates';
import type { LucideIcon } from 'lucide-react';
import { GradeChip, formatPoints } from './shared';

export function ExamHubPage() {
  const examDate = useSettings((s) => s.examDate);
  const attempts = useProgress((s) => s.exams);
  const archive = useProgress((s) => s.archive);
  const countdown = useCountdown();

  const facts: { icon: LucideIcon; label: string; value: string; note?: string }[] = [
    { icon: CalendarDays, label: 'Termin', value: fmt(examDate, 'EEEE, d. MMMM yyyy'), note: countdown.label },
    { icon: Clock, label: 'Dauer', value: `${EXAM.durationMin} Minuten`, note: 'schriftlich' },
    { icon: PenLine, label: 'Form', value: 'Offene Aufgaben', note: 'zu einer betrieblichen Situation' },
    { icon: Percent, label: 'Gewicht', value: `${EXAM.weightPercent} %`, note: 'der gesamten Abschlussprüfung' },
    { icon: Calculator, label: 'Hilfsmittel', value: 'Taschenrechner', note: 'nicht programmierbar' },
    { icon: GraduationCap, label: 'Thema', value: 'IT-Arbeitsplatz', note: EXAM.area },
  ];

  return (
    <div>
      <PageHeader
        kicker={`${EXAM.short} · ${EXAM.name}`}
        title="Prüfung"
        subtitle="Alles für den Prüfungstag: Ablauf, Probeklausuren unter Echtbedingungen und deine eigenen alten Prüfungen."
      />

      {/* Auf einen Blick */}
      <section aria-labelledby="facts" className="mb-10">
        <SectionTitle>
          <span id="facts">Die AP1 auf einen Blick</span>
        </SectionTitle>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {facts.map((f) => (
            <Card key={f.label} className="p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-fg-subtle">
                <f.icon className="size-4" aria-hidden />
                {f.label}
              </div>
              <div className="mt-1.5 font-semibold">{f.value}</div>
              {f.note && <div className="mt-0.5 text-sm text-fg-muted">{f.note}</div>}
            </Card>
          ))}
        </div>
        <p className="mt-3 text-sm text-fg-muted">
          Die Prüfung ist für alle IT-Berufe gleich. Die drei Lernbereiche in diesem Portal sind eine Lernstruktur – die
          echte Prüfung besteht aus einer schriftlichen Arbeit mit mehreren Aufgaben. Termin und Hilfsmittel bitte immer
          mit der Einladung deiner IHK abgleichen; das Datum kannst du in den{' '}
          <Link to="/einstellungen" className="font-medium text-primary-ink underline underline-offset-2">
            Einstellungen
          </Link>{' '}
          ändern.
        </p>
      </section>

      {/* Probeklausuren */}
      <section aria-labelledby="mocks" className="mb-10">
        <SectionTitle>
          <span id="mocks">Probeklausuren</span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MOCK_EXAMS.map((exam) => {
            const mine = attempts.filter((a) => a.examId === exam.id);
            const best = mine.reduce<(typeof mine)[number] | undefined>(
              (b, a) => (!b || a.points / a.max > b.points / b.max ? a : b),
              undefined,
            );
            const g = best ? gradeFor(best.points, best.max) : undefined;
            const max = exam.tasks.reduce((s, t) => s + t.subtasks.reduce((x, st) => x + st.points, 0), 0);
            return (
              <Card key={exam.id} className="flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary-soft text-primary-ink">
                    <FileText className="size-5" aria-hidden />
                  </span>
                  <StatusBadge status={exam.status} />
                </div>
                <h3 className="mt-4 font-semibold">{exam.title}</h3>
                <p className="mt-1 text-sm text-fg-muted">
                  {exam.tasks.length} Aufgaben · {max} Punkte · {exam.durationMin} Min.
                </p>
                <div className="mt-4 flex-1">
                  {best && g ? (
                    <div className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2.5 text-sm">
                      <GradeChip grade={g.grade} />
                      <div>
                        <div className="font-medium">
                          Bestes Ergebnis: {formatPoints(best.points)} von {best.max} Punkten
                        </div>
                        <div className="text-xs text-fg-muted">
                          {mine.length} {mine.length === 1 ? 'Versuch' : 'Versuche'} · Note {g.grade} ({g.label})
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-fg-muted">
                      Noch nicht geschrieben. Plane 90 Minuten ohne Störung ein – wie in der echten Prüfung.
                    </p>
                  )}
                </div>
                <ButtonLink
                  to={`/pruefung/probeklausur/${exam.id}`}
                  className="mt-5 self-start"
                  icon={Play}
                  variant={best ? 'secondary' : 'primary'}
                >
                  {best ? 'Nochmal schreiben' : 'Probeklausur starten'}
                </ButtonLink>
              </Card>
            );
          })}
          <Link
            to="/pruefung/archiv"
            className="card group flex flex-col p-5 transition-colors hover:border-border-strong"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-2 text-fg-muted">
              <FolderOpen className="size-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-semibold">Alte Prüfungen (lokal)</h3>
            <p className="mt-1 flex-1 text-sm text-fg-muted">
              Verknüpfe einen Ordner mit deinen Prüfungs-PDFs. Die Dateien bleiben auf deinem Gerät – nichts wird
              hochgeladen.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <ShieldCheck className="size-4 text-success-ink" aria-hidden />
              <span className="text-fg-muted">
                {archive.length > 0 ? `${archive.length} bewertete Durchgänge` : 'Bleibt privat auf deinem Gerät'}
              </span>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-ink">
              Zum Prüfungsarchiv
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </div>
      </section>

      {/* Verlauf */}
      {(attempts.length > 0 || archive.length > 0) && (
        <section aria-labelledby="history" className="mb-10">
          <SectionTitle>
            <span id="history">Deine Ergebnisse</span>
          </SectionTitle>
          <Card className="divide-y divide-border">
            {[
              ...attempts.map((a) => ({
                id: a.id,
                date: a.date,
                label: MOCK_EXAMS.find((e) => e.id === a.examId)?.title ?? a.examId,
                points: a.points,
                max: a.max,
              })),
              ...archive.map((a) => ({ id: a.id, date: a.date, label: a.label, points: a.points, max: a.max })),
            ]
              .sort((x, y) => (x.date < y.date ? 1 : -1))
              .slice(0, 8)
              .map((r) => {
                const g = gradeFor(r.points, r.max);
                return (
                  <div key={r.id} className="flex items-center gap-3 px-4 py-3">
                    <GradeChip grade={g.grade} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{r.label}</div>
                      <div className="text-xs text-fg-muted">{fmt(r.date.slice(0, 10), 'd. MMM yyyy')}</div>
                    </div>
                    <div className="text-right text-sm">
                      <div className="font-semibold tabular-nums">
                        {formatPoints(r.points)} / {r.max}
                      </div>
                      <div className="text-xs text-fg-muted">{g.percent} %</div>
                    </div>
                  </div>
                );
              })}
          </Card>
        </section>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Operatoren */}
        <section aria-labelledby="ops">
          <SectionTitle action={<StatusBadge status={EXAM_INFO_STATUS} />}>
            <span id="ops" className="inline-flex items-center gap-2">
              <ListChecks className="size-4 text-fg-muted" aria-hidden />
              Operatoren: Was will die Aufgabe?
            </span>
          </SectionTitle>
          <Card className="divide-y divide-border">
            {OPERATORS.map((o) => (
              <details key={o.verb} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="w-40 shrink-0 font-semibold sm:w-48">{o.verb}</span>
                  <span className="min-w-0 flex-1 text-sm text-fg-muted">{o.meaning}</span>
                  <ChevronRight
                    className="size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-90"
                    aria-hidden
                  />
                </summary>
                <div className="px-4 pb-3 text-sm">
                  <span className="text-fg-subtle">Beispiel:</span> „{o.example}“
                </div>
              </details>
            ))}
          </Card>
        </section>

        <div className="space-y-6">
          {/* Notenschlüssel */}
          <section aria-labelledby="grades">
            <SectionTitle>
              <span id="grades">IHK-Notenschlüssel</span>
            </SectionTitle>
            <Card className="overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-surface-2 text-left text-xs text-fg-muted">
                  <tr>
                    <th className="px-4 py-2 font-medium">Punkte</th>
                    <th className="px-4 py-2 font-medium">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {GRADE_SCALE.map((g, i) => {
                    const upper = i === 0 ? 100 : GRADE_SCALE[i - 1].min - 1;
                    return (
                      <tr key={g.grade} className="border-t border-border">
                        <td className="px-4 py-2 tabular-nums">
                          {upper} – {g.min}
                        </td>
                        <td className="px-4 py-2">
                          <span className="inline-flex items-center gap-2">
                            <GradeChip grade={g.grade} small />
                            {g.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>
          </section>

          {/* Tipps */}
          <section aria-labelledby="tips">
            <SectionTitle action={<StatusBadge status={EXAM_INFO_STATUS} />}>
              <span id="tips">Tipps für die Prüfung</span>
            </SectionTitle>
            <Card className="p-4">
              <ul className="space-y-2.5 text-sm">
                {EXAM_TIPS.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span>
                      <Inline text={t} />
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
