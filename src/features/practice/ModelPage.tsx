import { useParams } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { getSubtopic, topicHref } from '@/content';
import { Diagram } from '@/diagrams/registry';
import { ButtonLink, Card, PageHeader } from '@/components/ui';
import { NotFound } from '@/features/info/NotFound';
import { Breadcrumbs } from '@/features/learn/shared';
import { MODELS, getModel } from './models';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';

/** Ein interaktives Modell zum freien Ausprobieren */
export function ModelPage() {
  const { diagramId } = useParams();
  const model = getModel(diagramId);
  if (!model) return <NotFound />;
  const entry = getSubtopic(model.subtopicId);
  const others = MODELS.filter((m) => m.id !== model.id);
  return (
    <div className={`part-${model.part}`}>
      <Breadcrumbs items={[{ label: 'Üben', to: '/ueben' }, { label: 'Interaktive Modelle', to: '/ueben#modelle' }, { label: model.title }]} />
      <PageHeader
        kicker={`Teil ${model.part} · Interaktives Modell`}
        title={model.title}
        subtitle={model.text}
        actions={
          entry && (
            <ButtonLink to={topicHref(entry)} variant="secondary" iconRight={ArrowRight}>
              Zum Thema
            </ButtonLink>
          )
        }
      />
      <div className="mx-auto max-w-3xl">
        <Diagram id={model.id} />
      </div>
      <section aria-labelledby="weitere" className="mt-12">
        <h2 id="weitere" className="mb-3 text-base font-semibold">
          Weitere Modelle
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((m) => (
            <Link key={m.id} to={`/ueben/modell/${m.id}`} className={cn('group', `part-${m.part}`)}>
              <Card className="h-full p-4 transition-colors group-hover:border-border-strong">
                <div className="text-xs font-medium text-part-ink">Teil {m.part}</div>
                <div className="mt-0.5 font-medium">{m.title}</div>
                <div className="mt-1 text-sm text-fg-muted">{m.text}</div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
