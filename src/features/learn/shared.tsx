import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { Relevance } from '@/content/types';
import { Badge } from '@/components/ui';
import { Flame } from 'lucide-react';
import { lernfeldHref, type Lernfeld } from '@/content/lernfelder';

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Brotkrumen" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-fg-muted">
      {items.map((it, i) => (
        <Fragment key={i}>
          {i > 0 && <ChevronRight className="size-3.5 text-fg-subtle" aria-hidden />}
          {it.to ? (
            <Link to={it.to} className="rounded-md px-1 py-0.5 hover:bg-surface-2 hover:text-fg">
              {it.label}
            </Link>
          ) : (
            <span className="px-1 py-0.5 text-fg" aria-current="page">
              {it.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

export function RelevanceBadge({ relevance }: { relevance?: Relevance }) {
  if (!relevance || relevance === 'niedrig') return null;
  return relevance === 'hoch' ? (
    <Badge tone="danger" icon={Flame} title="Kommt häufig in Prüfungen vor">
      Prüfungsrelevant
    </Badge>
  ) : null;
}

export function PartIcon({
  icon: Icon,
  className,
  size = 'md',
}: {
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const s = { sm: 'size-9 rounded-xl', md: 'size-11 rounded-2xl', lg: 'size-14 rounded-2xl' }[size];
  const i = { sm: 'size-[18px]', md: 'size-5', lg: 'size-7' }[size];
  return (
    <span className={cn('flex shrink-0 items-center justify-center bg-part-soft text-part-ink', s, className)}>
      <Icon className={i} aria-hidden />
    </span>
  );
}

export function Stat({ label, value, className }: { label: string; value: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="text-xs text-fg-subtle">{label}</div>
      <div className="font-semibold tabular-nums">{value}</div>
    </div>
  );
}

export function LernfeldBadges({ lernfelder, className }: { lernfelder: Lernfeld[]; className?: string }) {
  if (lernfelder.length === 0) return null;
  return (
    <span className={cn('inline-flex flex-wrap gap-1', className)}>
      {lernfelder.map((lf) => (
        <Link
          key={lf.id}
          to={lernfeldHref(lf)}
          title={`Lernfeld ${lf.nummer}: ${lf.titel}`}
          className="inline-flex h-6 items-center rounded-full border border-border bg-surface-2 px-2 text-xs font-medium text-fg-muted hover:border-border-strong hover:text-fg"
        >
          LF {lf.nummer}
        </Link>
      ))}
    </span>
  );
}
