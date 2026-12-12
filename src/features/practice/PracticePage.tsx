import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, Binary, HardDrive, Layers, Network, NotebookPen, Play, Shuffle, Sparkles, type LucideIcon } from 'lucide-react';
import { ALL_QUESTIONS, PARTS, getSubtopic } from '@/content';
import { Button, ButtonLink, Card, PageHeader, ProgressBar, Segmented, SectionTitle } from '@/components/ui';
import { useProgress } from '@/stores/progress';
import { dueCardKeys, openMistakeKeys } from '@/lib/progress';
import { TRAINERS, type TrainerId } from '@/lib/trainers';
import { fmt, todayISO } from '@/lib/dates';
import { cn } from '@/lib/cn';
import { MODELS } from './models';

const TRAINER_ICON: Record<TrainerId, LucideIcon> = { zahlensysteme: Binary, subnetting: Network, speicher: HardDrive };

export function PracticePage() {
  const progress = useProgress();
  const today = todayISO();
  const due = dueCardKeys(progress, today).length;
  const mistakes = openMistakeKeys(progress).length;
  const learnedCards = Object.values(progress.cards).filter((c) => c.box > 0).length;
  const nextDue = useMemo(() => {
    const future = Object.values(progress.cards)
      .map((c) => c.due)
      .filter((d) => d > today)
      .sort();
    return future[0];
  }, [progress.cards, today]);

  return (
    <div>
      <PageHeader
        kicker="Üben"
        title="Üben & Wiederholen"
        subtitle="Kurz und oft schlägt lang und selten: Ein paar Minuten am Tag reichen, damit Gelerntes bis zur Prüfung bleibt."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Wiederholen */}
        <Card className="flex flex-col p-5">
          <CardHead icon={Layers} title="Lernkarten wiederholen" tone="primary" />
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tabular-nums">{due}</span>
            <span className="text-sm text-fg-muted">{due === 1 ? 'Karte fällig' : 'Karten fällig'}</span>
          </div>
          <p className="mt-1 flex-1 text-sm text-fg-muted">
            {due > 0
              ? 'Genau jetzt wiederholen ist am wirksamsten – kurz bevor du es vergessen würdest.'
              : learnedCards > 0
                ? `Alles erledigt. ${nextDue ? `Nächste Karten am ${fmt(nextDue, 'EEEE, d. MMM')}.` : ''}`
                : 'Lerne zuerst ein paar Kartenstapel – dann tauchen sie hier zur Wiederholung auf.'}
          </p>
          {due > 0 ? (
            <ButtonLink to="/ueben/wiederholen" variant="primary" icon={Play} className="mt-4">
              Jetzt wiederholen
            </ButtonLink>
          ) : (
            <ButtonLink to="/lernen" variant="secondary" className="mt-4">
              Zu den Themen
            </ButtonLink>
          )}
        </Card>

        {/* Fehlerheft */}
        <Card className="flex flex-col p-5">
          <CardHead icon={NotebookPen} title="Fehlerheft" tone="warning" />
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tabular-nums">{mistakes}</span>
            <span className="text-sm text-fg-muted">{mistakes === 1 ? 'offene Frage' : 'offene Fragen'}</span>
          </div>
          <p className="mt-1 flex-1 text-sm text-fg-muted">
            {mistakes > 0
              ? 'Falsch beantwortete Fragen sammeln sich hier. Zweimal hintereinander richtig – dann sind sie raus.'
              : 'Leer – entweder alles richtig oder noch keine Quizze gemacht. Beides ist okay.'}
          </p>
          {mistakes > 0 ? (
            <ButtonLink to="/ueben/quiz/fehler" variant="primary" icon={Play} className="mt-4">
              Fehler ausbügeln
            </ButtonLink>
          ) : (
            <Button variant="secondary" disabled className="mt-4">
              Nichts zu tun
            </Button>
          )}
        </Card>

        {/* Gemischtes Quiz */}
        <MixCard />
      </div>

      {/* Rechentrainer */}
      <section aria-labelledby="rechnen" className="mt-10">
        <SectionTitle>
          <span id="rechnen">Rechentrainer</span>
        </SectionTitle>
        <p className="-mt-1 mb-4 max-w-2xl text-sm text-fg-muted">
          Rechenaufgaben bringen in der AP1 sichere Punkte. Jede Runde hat 10 neue Aufgaben – mit Rechenweg, wenn es mal
          nicht klappt.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {TRAINERS.map((t) => {
            const stat = progress.trainers[t.id];
            const Icon = TRAINER_ICON[t.id];
            return (
              <Link key={t.id} to={`/ueben/rechnen/${t.id}`} className="group">
                <Card className="flex h-full flex-col p-5 transition-colors group-hover:border-border-strong">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-p2-soft text-p2-ink">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-semibold">{t.title}</span>
                  </div>
                  <p className="mt-3 flex-1 text-sm text-fg-muted">{t.description}</p>
                  <div className="mt-4 flex items-center gap-3">
                    {stat ? (
                      <>
                        <ProgressBar value={stat.best / 100} tone={stat.best >= 80 ? 'success' : 'primary'} size="sm" label="Bestwert" />
                        <span className="shrink-0 text-xs text-fg-muted tabular-nums">
                          Best {stat.best} % · {stat.sessions}×
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-fg-subtle">Noch nicht geübt</span>
                    )}
                    <ArrowRight className="ml-auto size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Modelle */}
      <section aria-labelledby="modelle-titel" id="modelle" className="mt-10 scroll-mt-20">
        <SectionTitle>
          <span id="modelle-titel">Interaktive Modelle</span>
        </SectionTitle>
        <p className="-mt-1 mb-4 max-w-2xl text-sm text-fg-muted">
          Zum Ausprobieren und Begreifen: Klick dich durch die wichtigsten Modelle der Prüfung – so oft du willst.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MODELS.map((m) => (
            <Link key={m.id} to={`/ueben/modell/${m.id}`} className={cn('group', `part-${m.part}`)}>
              <Card className="flex h-full flex-col p-4 transition-colors group-hover:border-border-strong">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-part-ink">
                  <Sparkles className="size-3.5" aria-hidden />
                  Teil {m.part}
                </span>
                <span className="mt-1 font-medium">{m.title}</span>
                <span className="mt-1 text-sm text-fg-muted">{m.text}</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function CardHead({ icon: Icon, title, tone }: { icon: LucideIcon; title: string; tone: 'primary' | 'warning' | 'part' }) {
  const t = {
    primary: 'bg-primary-soft text-primary-ink',
    warning: 'bg-warning-soft text-warning-ink',
    part: 'bg-p3-soft text-p3-ink',
  }[tone];
  return (
    <div className="flex items-center gap-3">
      <span className={cn('flex size-10 items-center justify-center rounded-xl', t)}>
        <Icon className="size-5" aria-hidden />
      </span>
      <h2 className="font-semibold">{title}</h2>
    </div>
  );
}

function MixCard() {
  const navigate = useNavigate();
  const [parts, setParts] = useState<number[]>([1, 2, 3]);
  const [count, setCount] = useState<'10' | '20'>('10');
  const available = useMemo(
    () => ALL_QUESTIONS.filter((q) => parts.includes(getSubtopic(q.subtopicId)?.part.number ?? 0)).length,
    [parts],
  );
  const toggle = (n: number) => setParts((p) => (p.includes(n) ? (p.length > 1 ? p.filter((x) => x !== n) : p) : [...p, n].sort()));
  return (
    <Card className="flex flex-col p-5">
      <CardHead icon={Shuffle} title="Gemischtes Quiz" tone="part" />
      <p className="mt-4 text-sm text-fg-muted">
        Fragen aus verschiedenen Themen durcheinander – wie in der Prüfung. Anstrengender, aber es bleibt mehr hängen.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Teile auswählen">
        {PARTS.map((p) => {
          const on = parts.includes(p.number);
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(p.number)}
              className={cn(
                `part-${p.number}`,
                'h-8 rounded-full border px-3 text-sm font-medium transition-colors',
                on ? 'border-transparent bg-part-soft text-part-ink' : 'border-border text-fg-subtle hover:text-fg',
              )}
            >
              Teil {p.number}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-1 items-start justify-between gap-3">
        <Segmented
          label="Anzahl Fragen"
          size="sm"
          value={count}
          onChange={setCount}
          options={[
            { value: '10', label: '10 Fragen' },
            { value: '20', label: '20 Fragen' },
          ]}
        />
        <span className="pt-1.5 text-xs text-fg-subtle tabular-nums">{available} verfügbar</span>
      </div>
      <Button
        variant="primary"
        icon={Play}
        className="mt-4"
        disabled={available === 0}
        onClick={() => navigate(`/ueben/quiz/mix?teile=${parts.join(',')}&n=${count}`)}
      >
        Mischung starten
      </Button>
    </Card>
  );
}
