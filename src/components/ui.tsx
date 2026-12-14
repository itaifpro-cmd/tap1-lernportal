import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { motion } from 'motion/react';
import { Check, CircleDashed, Construction, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ContentStatus } from '@/content/types';
import { useSettings } from '@/stores/settings';

/* ---------- Button ---------- */

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'part';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-primary-fg hover:bg-primary-hover shadow-sm',
  part: 'bg-part text-white hover:brightness-110 shadow-sm dark:text-[#0c0e13]',
  secondary: 'bg-surface-2 text-fg hover:bg-surface-3 border border-border',
  outline: 'border border-border-strong text-fg hover:bg-surface-2',
  ghost: 'text-fg-muted hover:text-fg hover:bg-surface-2',
  danger: 'bg-danger text-white hover:brightness-110',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm rounded-lg',
  md: 'h-10 px-4 text-sm rounded-xl',
  lg: 'h-12 px-5 text-base rounded-xl',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon: Icon, iconRight: IconRight, className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {Icon && <Icon className={size === 'sm' ? 'size-4' : 'size-[18px]'} aria-hidden />}
      {children}
      {IconRight && <IconRight className={size === 'sm' ? 'size-4' : 'size-[18px]'} aria-hidden />}
    </button>
  );
});

export interface ButtonLinkProps extends LinkProps {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {Icon && <Icon className={size === 'sm' ? 'size-4' : 'size-[18px]'} aria-hidden />}
      {children}
      {IconRight && <IconRight className={size === 'sm' ? 'size-4' : 'size-[18px]'} aria-hidden />}
    </Link>
  );
}

export function IconButton({
  icon: Icon,
  label,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-10 items-center justify-center rounded-xl text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg',
        className,
      )}
      {...rest}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

/* ---------- Card ---------- */

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('card', className)} {...rest} />;
}

/* ---------- Fortschritt ---------- */

export function ProgressBar({
  value,
  className,
  tone = 'part',
  size = 'md',
  label,
}: {
  value: number;
  className?: string;
  tone?: 'part' | 'primary' | 'success' | 'warning' | 'muted';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
}) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  const toneCls = {
    part: 'bg-part',
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    muted: 'bg-fg-subtle',
  }[tone];
  const h = { xs: 'h-1', sm: 'h-1.5', md: 'h-2', lg: 'h-3' }[size];
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label}
      className={cn('w-full overflow-hidden rounded-full bg-surface-3', h, className)}
    >
      <motion.div
        className={cn('h-full rounded-full', toneCls)}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 22 }}
        style={{ minWidth: pct > 0 ? 4 : 0 }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 56,
  stroke = 6,
  className,
  children,
  tone = 'part',
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  className?: string;
  children?: ReactNode;
  tone?: 'part' | 'primary' | 'success';
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  const color = { part: 'var(--part)', primary: 'var(--primary)', success: 'var(--success)' }[tone];
  return (
    <div
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v * 100)}
      aria-label={label}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-3)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={false}
          animate={{ strokeDashoffset: c * (1 - v) }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

/* ---------- Badges ---------- */

type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'part';

export function Badge({
  tone = 'neutral',
  icon: Icon,
  className,
  children,
  title,
}: {
  tone?: BadgeTone;
  icon?: LucideIcon;
  className?: string;
  children: ReactNode;
  title?: string;
}) {
  const t = {
    neutral: 'bg-surface-2 text-fg-muted border-border',
    primary: 'bg-primary-soft text-primary-ink border-transparent',
    success: 'bg-success-soft text-success-ink border-transparent',
    warning: 'bg-warning-soft text-warning-ink border-warning/30',
    danger: 'bg-danger-soft text-danger-ink border-transparent',
    part: 'bg-part-soft text-part-ink border-transparent',
  }[tone];
  return (
    <span
      title={title}
      className={cn(
        'inline-flex h-6 shrink-0 items-center gap-1 rounded-full border px-2 text-xs font-medium whitespace-nowrap',
        t,
        className,
      )}
    >
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {children}
    </span>
  );
}

/** Kennzeichnet Testinhalte, die später ersetzt werden. */
export function StatusBadge({ status, className }: { status: ContentStatus; className?: string }) {
  const show = useSettings((s) => s.showPlaceholderHints);
  if (status === 'final' || !show) return null;
  if (status === 'platzhalter')
    return (
      <Badge
        tone="warning"
        icon={Construction}
        className={className}
        title="Testinhalt: wird durch die eigenen Lernmaterialien ersetzt"
      >
        Platzhalter
      </Badge>
    );
  return (
    <Badge tone="neutral" icon={CircleDashed} className={className} title="Entwurf: noch nicht fachlich geprüft">
      Entwurf
    </Badge>
  );
}

export function DoneMark({ done, className }: { done: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors',
        done ? 'border-transparent bg-success text-white' : 'border-border-strong text-transparent',
        className,
      )}
      aria-label={done ? 'Erledigt' : 'Offen'}
    >
      <Check className="size-3.5" strokeWidth={3} aria-hidden />
    </span>
  );
}

/* ---------- Seitenkopf ---------- */

export function PageHeader({
  title,
  subtitle,
  kicker,
  actions,
  illustration,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  kicker?: ReactNode;
  actions?: ReactNode;
  /** Illustration rechts neben dem Titel */
  illustration?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('mb-6 flex items-start gap-4 sm:mb-8 sm:items-center sm:gap-8', className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {kicker && <div className="mb-1.5 text-sm font-medium text-fg-muted">{kicker}</div>}
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 max-w-2xl text-fg-muted">{subtitle}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
      {illustration && <div className="-my-2 shrink-0 sm:-my-4">{illustration}</div>}
    </header>
  );
}

export function SectionTitle({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('mb-3 flex items-center justify-between gap-3', className)}>
      <h2 className="text-base font-semibold tracking-tight">{children}</h2>
      {action}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  art,
  title,
  text,
  action,
  className,
}: {
  icon?: LucideIcon;
  /** Illustration statt Symbol */
  art?: ReactNode;
  title: string;
  text?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center px-6 py-10 text-center', className)}>
      {art ? (
        <div className="mb-3">{art}</div>
      ) : (
        Icon && (
          <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-surface-2 text-fg-muted">
            <Icon className="size-6" aria-hidden />
          </div>
        )
      )}
      <h3 className="font-semibold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-fg-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-surface-2 px-1 font-mono text-[11px] text-fg-muted">
      {children}
    </kbd>
  );
}

/* ---------- Segmented Control ---------- */

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
  size = 'md',
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: LucideIcon }[];
  label: string;
  className?: string;
  size?: 'sm' | 'md';
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex rounded-xl border border-border bg-surface-2 p-1', className)}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'relative inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors',
              size === 'sm' ? 'h-7 px-2 text-xs' : 'h-8 px-3 text-sm',
              active ? 'text-fg' : 'text-fg-muted hover:text-fg',
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${label}`}
                className="absolute inset-0 rounded-lg bg-surface shadow-sm ring-1 ring-border"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative inline-flex items-center gap-1.5">
              {o.icon && <o.icon className="size-4" aria-hidden />}
              {o.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Eingabefelder ---------- */

/** Einheitlicher Stil für input/select (Datum, Zahl, Text) */
export const inputCls =
  'h-11 w-full min-w-0 rounded-xl border border-border bg-surface px-3 text-sm text-fg transition-colors placeholder:text-fg-subtle hover:border-border-strong focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none focus-visible:outline-none disabled:opacity-60';

export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-sm text-danger-ink" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="mt-1.5 block text-sm text-fg-muted">{hint}</span>
      )}
    </label>
  );
}

/* ---------- Switch ---------- */

export function Switch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {description && <span className="mt-0.5 block text-sm text-fg-muted">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
          checked ? 'bg-primary' : 'bg-surface-3',
        )}
      >
        <motion.span
          className="inline-block size-5 rounded-full bg-white shadow"
          initial={false}
          animate={{ x: checked ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        />
      </button>
    </label>
  );
}
