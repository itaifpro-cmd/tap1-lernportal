import { useEffect, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import { ButtonLink } from '@/components/ui';
import { celebrate } from '@/components/Confetti';
import { cn } from '@/lib/cn';

/** Abschluss-Bildschirm für Lektion, Lernkarten und Quiz */
export function UnitComplete({
  icon: Icon,
  tone = 'success',
  title,
  text,
  children,
  next,
  back,
  extra,
  confetti = true,
}: {
  icon: LucideIcon;
  tone?: 'success' | 'warning' | 'part';
  title: string;
  text?: ReactNode;
  children?: ReactNode;
  next?: { href: string; label: string };
  back?: { href: string; label: string };
  extra?: ReactNode;
  confetti?: boolean;
}) {
  useEffect(() => {
    if (confetti) celebrate();
  }, [confetti]);
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-12 text-center sm:py-20">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className={cn(
          'flex size-20 items-center justify-center rounded-3xl',
          tone === 'success' && 'bg-success-soft text-success-ink',
          tone === 'warning' && 'bg-warning-soft text-warning-ink',
          tone === 'part' && 'bg-part-soft text-part-ink',
        )}
      >
        <Icon className="size-10" aria-hidden />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {title}
      </motion.h1>
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="mt-2 text-fg-muted"
        >
          {text}
        </motion.p>
      )}
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 w-full"
        >
          {children}
        </motion.div>
      )}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.26 }}
        className="mt-8 flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-center"
      >
        {back && (
          <ButtonLink to={back.href} variant="secondary" size="lg">
            {back.label}
          </ButtonLink>
        )}
        {extra}
        {next && (
          <ButtonLink to={next.href} variant="part" size="lg" iconRight={ArrowRight} autoFocus>
            {next.label}
          </ButtonLink>
        )}
      </motion.div>
    </div>
  );
}
