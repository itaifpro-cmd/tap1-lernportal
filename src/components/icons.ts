import { CircleCheck, Layers, Presentation, type LucideIcon } from 'lucide-react';
import type { UnitKind } from '@/content/types';

/**
 * Kleine Symbole für die drei Lerneinheiten, z. B. in Zeilen des Lernplans.
 * Teile, Themen und Bereiche haben Illustrationen: src/illustrations/registry.ts
 */
export const UNIT_ICON: Record<UnitKind, LucideIcon> = { lektion: Presentation, karten: Layers, quiz: CircleCheck };
