import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Hourglass, Info } from 'lucide-react';
import { PARTS, topicHref } from '@/content';
import { getLernfeld, kannListeHref, lernfeldHref, LERNFELDER } from '@/content/lernfelder';
import { Badge, Card, EmptyState, ProgressRing, Segmented, StatusBadge } from '@/components/ui';
import { Illustration, IllustrationTile } from '@/illustrations/Illustration';
import { partIllustration } from '@/illustrations/registry';
import { useProgress } from '@/stores/progress';
import { toast } from '@/stores/toast';
import { celebrate } from '@/components/Confetti';
import { kannOfLernfeld, kannStand, type KannEintrag } from '@/lib/kann';
import { NotFound } from '@/features/info/NotFound';
import { Breadcrumbs } from './shared';
import { KannRow, KannZaehler } from './kann';

type Filter = 'alle' | 'offen';

export function KannListePage() {
  const { lfId } = useParams();
  const lf = getLernfeld(lfId);
  const kann = useProgress((s) => s.kann);
  const [filter, setFilter] = useState<Filter>('alle');
  const [lehrjahr, setLehrjahr] = useState<string>('alle');
  const data = useMemo(() => (lf ? kannOfLernfeld(lf) : undefined), [lf]);
  if (!lf || !data) return <NotFound />;

  const stand = kannStand(kann, data.keys);
  const complete = stand.total > 0 && stand.done === stand.total;
  const idx = LERNFELDER.findIndex((x) => x.id === lf.id);
  const prev = LERNFELDER[idx - 1];
  const next = LERNFELDER[idx + 1];

  const lehrjahre = [...new Set(data.listen.map((l) => l.liste.lehrjahr).filter((j): j is 1 | 2 | 3 => !!j))];
  const listen = data.listen.filter((l) => lehrjahr === 'alle' || String(l.liste.lehrjahr) === lehrjahr);

  const sichtbar = (e: KannEintrag) => filter === 'alle' || !kann[e.key];
  const zaehle = (eintraege: KannEintrag[]) =>
    kannStand(
      kann,
      eintraege.map((e) => e.key),
    );

  // Letzter Haken im Lernfeld: kurz feiern
  const onToggle = (done: boolean) => {
    if (done && stand.done + 1 === stand.total) {
      celebrate();
      toast({ tone: 'celebrate', title: 'Kann-Liste geschafft!', text: `Alles in Lernfeld ${lf.nummer} abgehakt.` });
    }
  };

  const offeneListen = listen.filter((l) => l.gruppen.some((g) => g.eintraege.some(sichtbar)));
  const offeneZiele = data.ziele.filter((z) => z.eintraege.some(sichtbar));
  const offeneFehlt = data.fehlt.filter(sichtbar);
  const nichtsOffen = filter === 'offen' && offeneListen.length + offeneZiele.length + offeneFehlt.length === 0;

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Lernen', to: '/lernen' },
          { label: `Lernfeld ${lf.nummer}`, to: lernfeldHref(lf) },
          { label: 'Kann-Liste' },
        ]}
      />

      <header className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <Illustration name="kann-liste" backdrop className="-my-3 size-24 shrink-0 sm:size-32" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-primary-ink">
              Lernfeld {lf.nummer} · Kann-Liste
              {lf.nummer <= 6 ? <Badge tone="primary">AP1-Stoff</Badge> : <Badge>Nach der AP1</Badge>}
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{lf.titel}</h1>
            <p className="mt-2 max-w-2xl text-fg-muted">
              Hak ab, was du sicher kannst. Was offen bleibt, lernst du über die Links nach. Deine Haken bleiben nur auf diesem
              Gerät.
            </p>
          </div>
        </div>
        {stand.total > 0 && (
          <div className="flex items-center gap-3 sm:flex-col sm:items-end">
            <ProgressRing
              value={stand.fraction}
              size={72}
              stroke={7}
              tone={complete ? 'success' : 'primary'}
              label="Abgehakt in der Kann-Liste"
            >
              <span className="text-sm font-semibold tabular-nums">{Math.round(stand.fraction * 100)} %</span>
            </ProgressRing>
            <span className="text-sm whitespace-nowrap text-fg-muted tabular-nums">
              {stand.done}/{stand.total} kann ich
            </span>
          </div>
        )}
      </header>

      {stand.total > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Segmented
            label="Anzeigen"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'alle', label: 'Alle' },
              { value: 'offen', label: 'Noch offen' },
            ]}
          />
          {lehrjahre.length > 1 && (
            <Segmented
              label="Lehrjahr"
              value={lehrjahr}
              onChange={setLehrjahr}
              options={[
                { value: 'alle', label: 'Alle Jahre' },
                ...lehrjahre.map((j) => ({ value: String(j), label: `${j}. Lehrjahr` })),
              ]}
            />
          )}
        </div>
      )}

      {data.listen.length === 0 && stand.total > 0 && (
        <Card className="mb-8 flex items-start gap-3 p-4 text-sm text-fg-muted">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            Die Kann-Liste aus dem Unterricht ist hier noch nicht eingetragen. Bis dahin stehen unten die Lernziele der
            Unterthemen, die zu diesem Lernfeld gehören.
          </p>
        </Card>
      )}

      {nichtsOffen && (
        <Card className="mb-8">
          <EmptyState
            art={<Illustration name="geschafft" className="size-32" />}
            title="Nichts mehr offen"
            text="Du hast alles in diesem Lernfeld abgehakt. Wiederhol trotzdem ab und zu, damit es sitzt."
          />
        </Card>
      )}

      {offeneListen.map(({ liste, gruppen }) => {
        const alle = gruppen.flatMap((g) => g.eintraege);
        const z = zaehle(alle);
        return (
          <section key={liste.id} aria-labelledby={`liste-${liste.id}`} className="mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 id={`liste-${liste.id}`} className="mr-1 text-base font-semibold">
                {liste.titel}
              </h2>
              {liste.lehrjahr && <Badge tone="primary">{liste.lehrjahr}. Lehrjahr</Badge>}
              <KannZaehler done={z.done} total={z.total} />
              {liste.stand && (
                <span className="text-xs text-fg-subtle">
                  Stand {new Date(liste.stand).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}
                </span>
              )}
            </div>
            <Card className="divide-y divide-border p-2 sm:p-3">
              {gruppen.map((g) => {
                const punkte = g.eintraege.filter(sichtbar);
                if (punkte.length === 0) return null;
                return (
                  <div key={g.id} className="py-2 first:pt-0 last:pb-0">
                    {g.titel && (
                      <h3 className="px-2 pt-1 pb-1 text-xs font-semibold tracking-wide text-fg-muted uppercase">{g.titel}</h3>
                    )}
                    <ul>
                      {punkte.map((e) => (
                        <KannRow key={e.key} eintrag={e} onToggle={onToggle} />
                      ))}
                    </ul>
                  </div>
                );
              })}
            </Card>
          </section>
        );
      })}

      {offeneZiele.length > 0 && (
        <section aria-labelledby="ziele" className="mb-8">
          <div className="mb-3">
            <h2 id="ziele" className="text-base font-semibold">
              {data.listen.length > 0 ? 'Lernziele aus dem Portal' : 'Lernziele zum Abhaken'}
            </h2>
            <p className="text-sm text-fg-muted">Dieselben Haken siehst du auch auf den Themenseiten.</p>
          </div>
          {PARTS.map((part) => {
            const inPart = offeneZiele.filter((z) => z.entry.part.id === part.id);
            if (inPart.length === 0) return null;
            return (
              <div key={part.id} className={`part-${part.number} mb-5`}>
                <h3 className="mb-2 flex items-center gap-2.5 text-sm font-semibold">
                  <IllustrationTile name={partIllustration(part)} size="xs" />
                  <span>
                    <span className="text-part-ink">Teil {part.number}</span> · {part.title}
                  </span>
                </h3>
                <ul className="grid gap-3">
                  {inPart.map(({ entry, eintraege }) => {
                    const z = zaehle(eintraege);
                    const punkte = eintraege.filter(sichtbar);
                    return (
                      <li key={entry.subtopic.id}>
                        <Card className="p-2 sm:p-3">
                          <div className="flex flex-wrap items-start justify-between gap-2 px-2 pt-1">
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-fg-muted">{entry.topic.title}</div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="mr-1 font-semibold tracking-tight">{entry.subtopic.title}</h4>
                                <StatusBadge status={entry.subtopic.status} />
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <KannZaehler done={z.done} total={z.total} />
                              <Link
                                to={topicHref(entry)}
                                aria-label={`${entry.subtopic.title} lernen`}
                                className="inline-flex min-h-8 items-center gap-1 rounded-lg px-2 text-sm font-medium text-part-ink hover:bg-surface-2"
                              >
                                Lernen
                                <ArrowRight className="size-4" aria-hidden />
                              </Link>
                            </div>
                          </div>
                          <ul className="mt-1">
                            {punkte.map((e) => (
                              <KannRow key={e.key} eintrag={e} onToggle={onToggle} />
                            ))}
                          </ul>
                        </Card>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </section>
      )}

      {offeneFehlt.length > 0 && (
        <section aria-labelledby="fehlt" className="mb-8">
          <div className="mb-3">
            <h2 id="fehlt" className="text-base font-semibold">
              Weitere Themen aus dem Unterricht
            </h2>
            <p className="text-sm text-fg-muted">Dazu gibt es im Portal noch keine Lektion. Abhaken kannst du sie trotzdem.</p>
          </div>
          <Card className="placeholder-hatch p-2 sm:p-3">
            <ul>
              {offeneFehlt.map((e) => (
                <KannRow key={e.key} eintrag={e} onToggle={onToggle} />
              ))}
            </ul>
          </Card>
        </section>
      )}

      {data.ohneZiele.length > 0 && filter === 'alle' && (
        <p className="mb-8 flex items-start gap-2 text-sm text-fg-muted">
          <Hourglass className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            Ohne Lernziele, weil der Inhalt noch folgt:{' '}
            {data.ohneZiele.map((e, i) => (
              <span key={e.subtopic.id}>
                {i > 0 && ', '}
                <Link to={topicHref(e)} className="font-medium text-fg hover:underline">
                  {e.subtopic.title}
                </Link>
              </span>
            ))}
          </span>
        </p>
      )}

      {stand.total === 0 && (
        <Card className="mb-8">
          <EmptyState
            art={<Illustration name="baustelle" className="size-32" />}
            title="Noch nichts zum Abhaken"
            text="Für dieses Lernfeld gibt es noch keine Kann-Liste und keine Lernziele. Sie kommen mit euren Unterlagen."
          />
        </Card>
      )}

      <nav
        aria-label="Kann-Listen der anderen Lernfelder"
        className="flex items-center justify-between gap-3 border-t border-border pt-5 text-sm"
      >
        {prev ? (
          <Link to={kannListeHref(prev)} className="inline-flex items-center gap-1.5 font-medium text-fg-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden />
            Lernfeld {prev.nummer}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={kannListeHref(next)} className="inline-flex items-center gap-1.5 font-medium text-fg-muted hover:text-fg">
            Lernfeld {next.nummer}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </nav>
    </div>
  );
}
