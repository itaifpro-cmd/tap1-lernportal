import { useEffect, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui';
import { celebrate } from '@/components/Confetti';
import { Illustration } from '@/illustrations/Illustration';
import type { IllustrationName } from '@/illustrations/registry';

/** Abschluss-Bildschirm für Lektion, Lernkarten und Quiz */
export function UnitComplete({
  art,
  title,
  text,
  children,
  next,
  back,
  extra,
  confetti = true,
}: {
  /** Illustration über dem Titel */
  art: IllustrationName;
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
      >
        <Illustration name={art} backdrop className="size-36 sm:size-40" />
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
