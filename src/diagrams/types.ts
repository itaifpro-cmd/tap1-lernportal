/** Gemeinsame Props aller interaktiven Diagramme (siehe registry.tsx) */
export interface DiagramProps {
  /** Optionale Einstellungen aus dem Inhalt (Block `diagramm` → `props`) */
  props?: Record<string, unknown>;
  /**
   * Fokus-Modus (Einstellung „Lernmodus“): ruhige, vollständig sichtbare Darstellung
   * ohne Klick-Erkundung. Alle Informationen müssen auch hier sichtbar sein.
   */
  focus: boolean;
}

/** Liest einen erlaubten String-Wert aus den Props (mit Fallback). */
export function pickProp<T extends string>(
  props: Record<string, unknown> | undefined,
  key: string,
  allowed: readonly T[],
  fallback: T,
): T {
  const v = props?.[key];
  return typeof v === 'string' && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
}

export function numberProp(props: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const v = props?.[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

export function stringProp(props: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const v = props?.[key];
  return typeof v === 'string' && v.trim() ? v : fallback;
}
