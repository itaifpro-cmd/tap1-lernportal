import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import type { DiagramId } from '@/content/types';
import { useSettings } from '@/stores/settings';
import type { DiagramProps } from './types';

/**
 * Alle interaktiven Diagramme. Neue Diagramme:
 * 1. Komponente in src/diagrams/ anlegen (default export, Props: DiagramProps)
 * 2. Hier registrieren und die ID in content/types.ts (DiagramId) ergänzen
 * 3. In docs/INHALTE.md (Diagramm-Tabelle) und DIAGRAM_INFO dokumentieren
 */
const REGISTRY: Record<DiagramId, LazyExoticComponent<ComponentType<DiagramProps>>> = {
  pestle: lazy(() => import('./PestleDiagram')),
  osi: lazy(() => import('./OsiDiagram')),
  'bit-schalter': lazy(() => import('./BitSchalterDiagram')),
  subnetz: lazy(() => import('./SubnetzDiagram')),
  cia: lazy(() => import('./CiaDiagram')),
  pdca: lazy(() => import('./PdcaDiagram')),
  'backup-arten': lazy(() => import('./BackupArtenDiagram')),
};

/** Beschreibung + mögliche Props – für die Diagramm-Galerie (/diagramme) */
export const DIAGRAM_INFO: Record<DiagramId, { title: string; props: { name: string; values: string }[] }> = {
  pestle: { title: 'PESTLE (Erkunden · Kette · mit SWOT)', props: [{ name: 'start', values: 'erkunden | kette | swot' }] },
  osi: { title: 'OSI-Modell', props: [{ name: 'start', values: 'schichten | eselsbruecke | kapselung' }] },
  'bit-schalter': { title: 'Bit-Schalter (Binär/Dezimal/Hex)', props: [{ name: 'ziel', values: 'Zahl 0–255 (optional)' }] },
  subnetz: { title: 'Subnetz-Rechner', props: [{ name: 'ip', values: 'z. B. "192.168.10.77"' }, { name: 'prefix', values: '8–30' }] },
  cia: { title: 'Schutzziele (CIA-Dreieck)', props: [] },
  pdca: { title: 'PDCA-Zyklus', props: [] },
  'backup-arten': { title: 'Backup-Arten im Wochenverlauf', props: [{ name: 'start', values: 'voll | inkrementell | differenziell' }] },
};

export const DIAGRAM_IDS = Object.keys(REGISTRY) as DiagramId[];

export function Diagram({
  id,
  props,
  caption,
  focus: focusOverride,
}: {
  id: DiagramId;
  props?: Record<string, unknown>;
  caption?: string;
  focus?: boolean;
}) {
  const learnMode = useSettings((s) => s.learnMode);
  const focus = focusOverride ?? learnMode === 'fokus';
  const Comp = REGISTRY[id];
  return (
    <figure className="not-prose">
      {Comp ? (
        <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-surface-2" aria-label="Diagramm lädt" />}>
          <Comp props={props} focus={focus} />
        </Suspense>
      ) : (
        <div className="rounded-2xl border border-dashed border-danger p-6 text-sm text-danger-ink">
          Unbekanntes Diagramm „{id}“ – bitte in src/diagrams/registry.tsx registrieren.
        </div>
      )}
      {caption && <figcaption className="mt-2.5 text-center text-sm text-fg-muted">{caption}</figcaption>}
    </figure>
  );
}
