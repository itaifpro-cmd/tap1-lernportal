import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, Info, PartyPopper, TriangleExclamationPoint, X } from 'lucide-react';
import { useToasts } from '@/stores/toast';
import { cn } from '@/lib/cn';

const ICON = { neutral: Info, success: CircleCheck, warning: TriangleExclamationPoint, celebrate: PartyPopper };
const TONE = {
  neutral: 'text-primary-ink',
  success: 'text-success-ink',
  warning: 'text-warning-ink',
  celebrate: 'text-primary-ink',
};

export function Toaster() {
  const toasts = useToasts((s) => s.toasts);
  const dismiss = useToasts((s) => s.dismiss);
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const Icon = ICON[t.tone];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-border bg-surface p-4 shadow-pop"
            >
              <Icon className={cn('mt-0.5 size-5 shrink-0', TONE[t.tone])} aria-hidden />
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{t.title}</div>
                {t.text && <div className="mt-0.5 text-sm text-fg-muted">{t.text}</div>}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="-m-1 rounded-lg p-1 text-fg-subtle hover:text-fg"
                aria-label="Hinweis schließen"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
