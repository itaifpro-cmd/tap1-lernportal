import {
  AppWindow,
  CircleCheck,
  Layers,
  Presentation,
  BadgeCheck,
  Binary,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardList,
  Cloud,
  Code,
  Cpu,
  DatabaseBackup,
  FileLock,
  Gauge,
  Handshake,
  HardDrive,
  Kanban,
  KeyRound,
  Lightbulb,
  Lock,
  MessagesSquare,
  Monitor,
  Network,
  Recycle,
  Router,
  Scale,
  Server,
  Shield,
  ShieldCheck,
  Target,
  Users,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import type { UnitKind } from '@/content/types';

/** Einheitliche Symbole für die drei Lerneinheiten */
export const UNIT_ICON: Record<UnitKind, LucideIcon> = { lektion: Presentation, karten: Layers, quiz: CircleCheck };

/**
 * Icons, die in Inhaltsdateien per Namen referenziert werden dürfen.
 * Neue Icons hier ergänzen (Namen siehe lucide.dev).
 */
export const CONTENT_ICONS: Record<string, LucideIcon> = {
  'app-window': AppWindow,
  'badge-check': BadgeCheck,
  binary: Binary,
  'book-open': BookOpen,
  briefcase: Briefcase,
  calculator: Calculator,
  'clipboard-list': ClipboardList,
  cloud: Cloud,
  code: Code,
  cpu: Cpu,
  'database-backup': DatabaseBackup,
  'file-lock': FileLock,
  gauge: Gauge,
  handshake: Handshake,
  'hard-drive': HardDrive,
  kanban: Kanban,
  'key-round': KeyRound,
  lightbulb: Lightbulb,
  lock: Lock,
  messages: MessagesSquare,
  monitor: Monitor,
  network: Network,
  recycle: Recycle,
  router: Router,
  scale: Scale,
  server: Server,
  shield: Shield,
  'shield-check': ShieldCheck,
  target: Target,
  users: Users,
  wifi: Wifi,
};

export function contentIcon(name: string | undefined): LucideIcon {
  return (name && CONTENT_ICONS[name]) || BookOpen;
}
