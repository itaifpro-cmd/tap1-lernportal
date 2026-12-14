import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';
import type { Relevance } from '@/content/types';
import { Badge } from '@/components/ui';
import { Flame } from 'lucide-react';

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

export function Stat({ label, value, className }: { label: string; value: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="text-xs text-fg-subtle">{label}</div>
      <div className="font-semibold tabular-nums">{value}</div>
    </div>
  );
}
