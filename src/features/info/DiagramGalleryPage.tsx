import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DIAGRAM_IDS, DIAGRAM_INFO, Diagram } from '@/diagrams/registry';
import type { DiagramId } from '@/content/types';
import { Badge, PageHeader, Switch } from '@/components/ui';
import { cn } from '@/lib/cn';

const PART_OF: Record<DiagramId, string> = {
  pestle: 'part-1',
  osi: 'part-2',
  'bit-schalter': 'part-2',
  subnetz: 'part-2',
  cia: 'part-3',
  pdca: 'part-3',
  'backup-arten': 'part-3',
};

/** Galerie aller interaktiven Diagramme – Werkzeug für Inhalte-Autor:innen (nicht in der Navigation) */
export function DiagramGalleryPage() {
  const [params] = useSearchParams();
  const only = params.get('id') as DiagramId | null;
  const [focus, setFocus] = useState(params.get('fokus') === '1');
  const ids = only && DIAGRAM_IDS.includes(only) ? [only] : DIAGRAM_IDS;

  return (
    <div>
      <PageHeader
        kicker="Für Inhalte"
        title="Diagramm-Galerie"
        subtitle="Alle interaktiven Diagramme, die in Lektionen per Block „diagramm“ eingebunden werden können."
      />
      <div className="card mb-6 p-4">
        <Switch
          checked={focus}
          onChange={setFocus}
          label="Fokus-Ansicht zeigen"
          description="So sehen Lernende die Diagramme im Lernmodus „Fokus“: alles sichtbar, ohne Klick-Erkundung."
        />
      </div>
      <div className="space-y-10">
        {ids.map((id) => (
          <section key={id} className={cn(PART_OF[id])} aria-labelledby={`d-${id}`}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 id={`d-${id}`} className="text-lg font-semibold">
                {DIAGRAM_INFO[id].title}
              </h2>
              <Badge>id: {id}</Badge>
              {DIAGRAM_INFO[id].props.map((p) => (
                <Badge key={p.name} tone="primary">
                  {p.name}: {p.values}
                </Badge>
              ))}
            </div>
            <Diagram id={id} focus={focus} />
          </section>
        ))}
      </div>
    </div>
  );
}
