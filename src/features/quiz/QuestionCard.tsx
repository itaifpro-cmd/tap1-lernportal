import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, Reorder, motion, useDragControls } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  CircleCheck,
  CircleX,
  Eye,
  GripVertical,
  Lightbulb,
  RotateCcw,
  X,
} from 'lucide-react';
import type { Question } from '@/content/types';
import { parseNumber, scoreAnswer, shuffle, type Answer } from '@/lib/quiz';
import { Button, Kbd } from '@/components/ui';
import { Inline, RichText } from '@/components/RichText';
import { cn } from '@/lib/cn';

export interface QuestionResult {
  score: number;
  answer: Answer;
}

type Phase = 'answer' | 'self' | 'done';

const LETTERS = 'ABCDEFGHIJ';

const TYPE_HINT: Record<Question['type'], string> = {
  single: 'Eine Antwort ist richtig.',
  multi: 'Mehrere Antworten können richtig sein.',
  'wahr-falsch': 'Wahr oder falsch?',
  zahl: 'Rechne und gib das Ergebnis ein.',
  reihenfolge: 'Bring die Einträge in die richtige Reihenfolge.',
  zuordnung: 'Ordne jedem Eintrag das Passende zu.',
  freitext: 'Formuliere deine Antwort – dann vergleichst du mit der Musterlösung.',
};

/** Für den Abgleich von Schlüsselbegriffen: Groß/klein, Punkte, Leerzeichen und Bindestriche egal */
const normalizeKw = (s: string) => s.toLowerCase().replace(/[.\s\u00a0\-–]/g, '');

function isTypingTarget(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el?.closest('input, textarea, select, [contenteditable="true"]');
}

/**
 * Eine Frage inkl. Eingabe, Prüfen und Feedback.
 * Wichtig: Beim Fragewechsel `key` setzen, damit der Zustand zurückgesetzt wird.
 */
export function QuestionCard({
  question: q,
  seed = 1,
  onResult,
  onNext,
  nextLabel = 'Weiter',
  compact = false,
  label,
  keyboard = !compact,
}: {
  question: Question;
  seed?: number;
  onResult?: (r: QuestionResult) => void;
  onNext?: () => void;
  nextLabel?: string;
  /** Kleine Variante für Kurz-Checks in Lektionen (ohne globale Tastenkürzel) */
  compact?: boolean;
  /** z. B. "Frage 3 von 6" */
  label?: ReactNode;
  keyboard?: boolean;
}) {
  const [phase, setPhase] = useState<Phase>('answer');
  const [result, setResult] = useState<QuestionResult | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Entwürfe je Fragetyp
  const [single, setSingle] = useState<number | null>(null);
  const [multi, setMulti] = useState<number[]>([]);
  const [tf, setTf] = useState<boolean | null>(null);
  const [num, setNum] = useState('');
  const initialOrder = useMemo(() => {
    if (q.type !== 'reihenfolge') return [];
    let s = shuffle(q.items, seed);
    if (s.join('\u0000') === q.items.join('\u0000') && s.length > 1) s = [...s.slice(1), s[0]];
    return s;
  }, [q, seed]);
  const [order, setOrder] = useState<string[]>(initialOrder);
  const [match, setMatch] = useState<Record<string, string>>({});
  const [text, setText] = useState('');

  const rightOptions = useMemo(
    () => (q.type === 'zuordnung' ? shuffle([...new Set(q.pairs.map((p) => p.right))], seed + 7) : []),
    [q, seed],
  );

  const canCheck = (() => {
    switch (q.type) {
      case 'single':
        return single !== null;
      case 'multi':
        return multi.length > 0;
      case 'wahr-falsch':
        return tf !== null;
      case 'zahl':
        return Number.isFinite(parseNumber(num));
      case 'reihenfolge':
        return true;
      case 'zuordnung':
        return q.pairs.every((p) => match[p.left]);
      case 'freitext':
        return true;
    }
  })();

  const finish = (answer: Answer) => {
    const r = { score: scoreAnswer(q, answer), answer };
    setResult(r);
    setPhase('done');
    onResult?.(r);
  };

  const check = () => {
    if (!canCheck || phase !== 'answer') return;
    switch (q.type) {
      case 'single':
        return finish({ type: 'single', value: single! });
      case 'multi':
        return finish({ type: 'multi', value: multi });
      case 'wahr-falsch':
        return finish({ type: 'wahr-falsch', value: tf! });
      case 'zahl':
        return finish({ type: 'zahl', value: parseNumber(num) });
      case 'reihenfolge':
        return finish({ type: 'reihenfolge', value: order });
      case 'zuordnung':
        return finish({ type: 'zuordnung', value: match });
      case 'freitext':
        return setPhase('self');
    }
  };

  const rateSelf = (self: 'richtig' | 'teilweise' | 'falsch') => finish({ type: 'freitext', value: text, self });

  const reset = () => {
    setPhase('answer');
    setResult(null);
    setSingle(null);
    setMulti([]);
    setTf(null);
    setNum('');
    setOrder(initialOrder);
    setMatch({});
    setText('');
    setShowHint(false);
  };

  // Tastenkürzel (nur im Quiz, nicht in Lektionen)
  const stateRef = useRef({ phase, check, onNext });
  stateRef.current = { phase, check, onNext };
  useEffect(() => {
    if (!keyboard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const st = stateRef.current;
      if (e.key === 'Enter') {
        if (isTypingTarget(e.target) && (e.target as HTMLElement).tagName === 'TEXTAREA') return;
        if (st.phase === 'answer') {
          e.preventDefault();
          st.check();
        } else if (st.phase === 'done' && st.onNext) {
          e.preventDefault();
          st.onNext();
        }
        return;
      }
      if (isTypingTarget(e.target) || st.phase !== 'answer') return;
      const n = Number.parseInt(e.key, 10);
      if (q.type === 'single' && n >= 1 && n <= q.options.length) setSingle(n - 1);
      if (q.type === 'multi' && n >= 1 && n <= q.options.length)
        setMulti((m) => (m.includes(n - 1) ? m.filter((x) => x !== n - 1) : [...m, n - 1]));
      if (q.type === 'wahr-falsch') {
        if (e.key === 'w' || e.key === '1') setTf(true);
        if (e.key === 'f' || e.key === '2') setTf(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keyboard, q]);

  const done = phase === 'done';

  return (
    <div className={cn(!compact && 'space-y-5', compact && 'space-y-4')}>
      <div>
        {label && <div className="mb-2 text-sm font-medium text-fg-muted">{label}</div>}
        <div className={cn('font-semibold tracking-tight', compact ? 'text-base' : 'text-lg sm:text-xl')}>
          <RichText text={q.prompt} />
        </div>
        {!done && <p className="mt-1.5 text-sm text-fg-muted">{TYPE_HINT[q.type]}</p>}
      </div>

      {/* Eingabe */}
      {q.type === 'single' && (
        <div className="grid gap-2" role="radiogroup" aria-label="Antwortmöglichkeiten">
          {q.options.map((opt, i) => (
            <OptionButton
              key={i}
              letter={LETTERS[i]}
              selected={single === i}
              role="radio"
              disabled={done}
              state={done ? (i === q.answer ? 'correct' : single === i ? 'wrong' : 'idle') : 'idle'}
              onClick={() => setSingle(i)}
            >
              <Inline text={opt} />
            </OptionButton>
          ))}
        </div>
      )}

      {q.type === 'multi' && (
        <div className="grid gap-2" role="group" aria-label="Antwortmöglichkeiten">
          {q.options.map((opt, i) => {
            const chosen = multi.includes(i);
            const right = q.answer.includes(i);
            return (
              <OptionButton
                key={i}
                letter={LETTERS[i]}
                selected={chosen}
                role="checkbox"
                square
                disabled={done}
                state={done ? (right && chosen ? 'correct' : right ? 'missed' : chosen ? 'wrong' : 'idle') : 'idle'}
                onClick={() => setMulti((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]))}
              >
                <Inline text={opt} />
              </OptionButton>
            );
          })}
        </div>
      )}

      {q.type === 'wahr-falsch' && (
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Wahr oder falsch">
          {[true, false].map((v) => (
            <OptionButton
              key={String(v)}
              selected={tf === v}
              role="radio"
              center
              disabled={done}
              state={done ? (v === q.answer ? 'correct' : tf === v ? 'wrong' : 'idle') : 'idle'}
              onClick={() => setTf(v)}
            >
              <span className="text-base font-semibold">{v ? 'Wahr' : 'Falsch'}</span>
            </OptionButton>
          ))}
        </div>
      )}

      {q.type === 'zahl' && (
        <NumberInput
          value={num}
          onChange={setNum}
          unit={q.unit}
          disabled={done}
          state={done ? (result && result.score >= 1 ? 'correct' : 'wrong') : 'idle'}
          autoFocus={!compact}
          onSubmit={check}
        />
      )}

      {q.type === 'reihenfolge' && (
        <OrderList
          items={order}
          onChange={setOrder}
          disabled={done}
          correct={done ? q.items : undefined}
        />
      )}

      {q.type === 'zuordnung' && (
        <div className="space-y-2">
          {q.pairs.map((p) => {
            const chosen = match[p.left];
            const ok = chosen === p.right;
            return (
              <div
                key={p.left}
                className={cn(
                  'flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between',
                  !done && 'border-border bg-surface',
                  done && ok && 'border-success/50 bg-success-soft',
                  done && !ok && 'border-danger/50 bg-danger-soft',
                )}
              >
                <div className="flex items-start gap-2 text-sm font-medium sm:max-w-[55%]">
                  {done &&
                    (ok ? (
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-success-ink" aria-label="richtig" />
                    ) : (
                      <CircleX className="mt-0.5 size-4 shrink-0 text-danger-ink" aria-label="falsch" />
                    ))}
                  <Inline text={p.left} />
                </div>
                <div className="sm:w-[42%]">
                  <select
                    value={chosen ?? ''}
                    disabled={done}
                    onChange={(e) => setMatch((m) => ({ ...m, [p.left]: e.target.value }))}
                    aria-label={`Zuordnung für ${p.left}`}
                    className={cn(
                      'h-10 w-full rounded-lg border border-border-strong bg-surface px-3 text-sm',
                      'focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-100',
                      !chosen && 'text-fg-muted',
                    )}
                  >
                    <option value="" disabled>
                      Auswählen …
                    </option>
                    {rightOptions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {done && !ok && (
                    <div className="mt-1 text-xs text-danger-ink">
                      Richtig: <strong>{p.right}</strong>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {q.type === 'freitext' && (
        <div className="space-y-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={phase !== 'answer'}
            rows={compact ? 3 : 5}
            placeholder="Deine Antwort in Stichpunkten …"
            className="w-full rounded-xl border border-border-strong bg-surface p-3 text-[15px] leading-relaxed placeholder:text-fg-subtle focus-visible:outline-2 focus-visible:outline-ring disabled:bg-surface-2"
          />
          {phase !== 'answer' && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-primary/30 bg-primary-soft p-4"
            >
              <div className="mb-1.5 text-xs font-semibold tracking-wide text-primary-ink uppercase">Musterlösung</div>
              <RichText text={q.modelAnswer} className="text-[15px]" />
              {q.keywords && q.keywords.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-fg-muted">Schlüsselbegriffe:</span>
                  {q.keywords.map((k) => {
                    const hit = normalizeKw(text).includes(normalizeKw(k));
                    return (
                      <span
                        key={k}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium',
                          hit ? 'bg-success-soft text-success-ink' : 'bg-surface text-fg-muted ring-1 ring-border',
                        )}
                        title={hit ? 'In deiner Antwort gefunden' : 'Nicht gefunden'}
                      >
                        {hit && <Check className="size-3" strokeWidth={3} aria-hidden />}
                        {k}
                      </span>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
          {phase === 'self' && (
            <div>
              <div className="mb-2 text-sm font-medium">Wie gut war deine Antwort? Sei ehrlich zu dir.</div>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="secondary" onClick={() => rateSelf('falsch')} className="h-auto py-2.5">
                  Nicht gewusst
                </Button>
                <Button variant="secondary" onClick={() => rateSelf('teilweise')} className="h-auto py-2.5">
                  Teilweise
                </Button>
                <Button variant="secondary" onClick={() => rateSelf('richtig')} className="h-auto py-2.5">
                  Hatte ich
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tipp */}
      {q.hint && phase === 'answer' && (
        <div>
          {showHint ? (
            <div className="flex gap-2 rounded-xl bg-warning-soft px-3 py-2.5 text-sm">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-warning-ink" aria-hidden />
              <Inline text={q.hint} />
            </div>
          ) : (
            <Button variant="ghost" size="sm" icon={Lightbulb} onClick={() => setShowHint(true)} className="-ml-2">
              Tipp anzeigen
            </Button>
          )}
        </div>
      )}

      {/* Feedback */}
      <AnimatePresence initial={false}>
        {done && result && <Feedback key="fb" q={q} result={result} />}
      </AnimatePresence>

      {/* Aktionen */}
      <div className={cn('flex flex-wrap items-center gap-3', compact ? 'justify-start' : 'justify-between')}>
        {phase === 'answer' && (
          <>
            {!compact && keyboard && (
              <span className="hidden text-xs text-fg-subtle sm:inline">
                <Kbd>Enter</Kbd> prüfen
                {(q.type === 'single' || q.type === 'multi') && (
                  <>
                    {' '}
                    · <Kbd>1</Kbd>–<Kbd>{String(q.options.length)}</Kbd> wählen
                  </>
                )}
              </span>
            )}
            <Button
              variant={compact ? 'secondary' : 'part'}
              onClick={check}
              disabled={!canCheck}
              icon={q.type === 'freitext' ? Eye : Check}
              className={cn(!compact && 'ml-auto min-w-36')}
            >
              {q.type === 'freitext' ? 'Musterlösung zeigen' : 'Antwort prüfen'}
            </Button>
          </>
        )}
        {done && onNext && (
          <Button variant="part" onClick={onNext} iconRight={ArrowRight} className="ml-auto min-w-36" autoFocus>
            {nextLabel}
          </Button>
        )}
        {done && !onNext && (
          <Button variant="ghost" size="sm" icon={RotateCcw} onClick={reset}>
            Nochmal versuchen
          </Button>
        )}
      </div>
    </div>
  );
}

/* ---------- Bausteine ---------- */

type OptState = 'idle' | 'correct' | 'wrong' | 'missed';

function OptionButton({
  children,
  letter,
  selected,
  state,
  onClick,
  disabled,
  role,
  square,
  center,
}: {
  children: ReactNode;
  letter?: string;
  selected: boolean;
  state: OptState;
  onClick: () => void;
  disabled?: boolean;
  role: 'radio' | 'checkbox';
  square?: boolean;
  center?: boolean;
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-[15px] transition-all duration-150',
        center && 'justify-center py-4',
        state === 'idle' &&
          (selected
            ? 'border-part bg-part-soft ring-1 ring-part'
            : 'border-border bg-surface hover:border-border-strong hover:bg-surface-2'),
        state === 'idle' && disabled && !selected && 'opacity-60',
        state === 'correct' && 'border-success bg-success-soft ring-1 ring-success',
        state === 'wrong' && 'border-danger bg-danger-soft ring-1 ring-danger',
        state === 'missed' && 'border-dashed border-success bg-surface',
        disabled && 'cursor-default',
      )}
    >
      {letter && (
        <span
          className={cn(
            'flex size-7 shrink-0 items-center justify-center text-xs font-semibold transition-colors',
            square ? 'rounded-md' : 'rounded-full',
            state === 'correct'
              ? 'bg-success text-white'
              : state === 'wrong'
                ? 'bg-danger text-white'
                : selected
                  ? 'bg-part text-white dark:text-[#0c0e13]'
                  : 'bg-surface-2 text-fg-muted ring-1 ring-border group-hover:ring-border-strong',
          )}
          aria-hidden
        >
          {state === 'correct' ? (
            <Check className="size-4" strokeWidth={3} />
          ) : state === 'wrong' ? (
            <X className="size-4" strokeWidth={3} />
          ) : square && selected ? (
            <Check className="size-4" strokeWidth={3} />
          ) : (
            letter
          )}
        </span>
      )}
      <span className="min-w-0 flex-1">{children}</span>
      {state === 'missed' && (
        <span className="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success-ink">
          fehlte
        </span>
      )}
      {!letter && (state === 'correct' || state === 'wrong') && (
        <span className="absolute top-2 right-2" aria-hidden>
          {state === 'correct' ? (
            <CircleCheck className="size-4 text-success-ink" />
          ) : (
            <CircleX className="size-4 text-danger-ink" />
          )}
        </span>
      )}
    </button>
  );
}

function NumberInput({
  value,
  onChange,
  unit,
  disabled,
  state,
  autoFocus,
  onSubmit,
}: {
  value: string;
  onChange: (v: string) => void;
  unit?: string;
  disabled?: boolean;
  state: 'idle' | 'correct' | 'wrong';
  autoFocus?: boolean;
  onSubmit: () => void;
}) {
  const id = useId();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor={id} className="sr-only">
        Dein Ergebnis
      </label>
      <div
        className={cn(
          'flex h-14 max-w-xs items-center overflow-hidden rounded-xl border bg-surface transition-colors focus-within:ring-2 focus-within:ring-ring',
          state === 'idle' && 'border-border-strong',
          state === 'correct' && 'border-success bg-success-soft',
          state === 'wrong' && 'border-danger bg-danger-soft',
        )}
      >
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={value}
          disabled={disabled}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ergebnis"
          className="h-full min-w-0 flex-1 bg-transparent px-4 font-mono text-lg tabular-nums outline-none placeholder:font-sans placeholder:text-base placeholder:text-fg-subtle"
        />
        {unit && <span className="pr-4 pl-2 text-sm font-medium text-fg-muted">{unit}</span>}
      </div>
      <p className="mt-1.5 text-xs text-fg-subtle">Komma oder Punkt als Dezimaltrenner sind beide okay.</p>
    </form>
  );
}

function OrderList({
  items,
  onChange,
  disabled,
  correct,
}: {
  items: string[];
  onChange: (v: string[]) => void;
  disabled?: boolean;
  correct?: string[];
}) {
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  if (correct) {
    const allOk = items.every((it, i) => it === correct[i]);
    return (
      <div className={cn('grid gap-4', !allOk && 'sm:grid-cols-2')}>
        <ol className="space-y-2">
          {!allOk && <li className="text-xs font-medium text-fg-muted">Deine Reihenfolge</li>}
          {items.map((it, i) => {
            const ok = it === correct[i];
            return (
              <li
                key={it}
                className={cn(
                  'flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm',
                  ok ? 'border-success/50 bg-success-soft' : 'border-danger/50 bg-danger-soft',
                )}
              >
                <span className="w-5 text-center font-mono text-xs text-fg-muted">{i + 1}</span>
                <span className="flex-1">
                  <Inline text={it} />
                </span>
                {ok ? (
                  <CircleCheck className="size-4 text-success-ink" aria-label="richtig" />
                ) : (
                  <CircleX className="size-4 text-danger-ink" aria-label="falsch" />
                )}
              </li>
            );
          })}
        </ol>
        {!allOk && (
          <ol className="space-y-2">
            <li className="text-xs font-medium text-fg-muted">Richtige Reihenfolge</li>
            {correct.map((it, i) => (
              <li key={it} className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm">
                <span className="w-5 text-center font-mono text-xs text-fg-muted">{i + 1}</span>
                <Inline text={it} />
              </li>
            ))}
          </ol>
        )}
      </div>
    );
  }

  return (
    <Reorder.Group axis="y" values={items} onReorder={onChange} className="space-y-2" data-noswipe>
      {items.map((it, i) => (
        <OrderRow
          key={it}
          item={it}
          index={i}
          total={items.length}
          disabled={disabled}
          onUp={() => move(i, -1)}
          onDown={() => move(i, 1)}
        />
      ))}
    </Reorder.Group>
  );
}

function OrderRow({
  item,
  index,
  total,
  disabled,
  onUp,
  onDown,
}: {
  item: string;
  index: number;
  total: number;
  disabled?: boolean;
  onUp: () => void;
  onDown: () => void;
}) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1.5 pr-1.5 pl-1 text-[15px] shadow-card"
      whileDrag={{ scale: 1.02, boxShadow: 'var(--shadow-pop)' }}
    >
      <button
        type="button"
        className="flex h-10 w-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg text-fg-subtle hover:bg-surface-2 hover:text-fg active:cursor-grabbing"
        onPointerDown={(e) => !disabled && controls.start(e)}
        aria-label="Ziehen zum Verschieben"
        tabIndex={-1}
      >
        <GripVertical className="size-4" aria-hidden />
      </button>
      <span className="w-5 shrink-0 text-center font-mono text-xs text-fg-muted">{index + 1}</span>
      <span className="min-w-0 flex-1 py-1">
        <Inline text={item} />
      </span>
      <div className="flex shrink-0 gap-0.5">
        <button
          type="button"
          onClick={onUp}
          disabled={disabled || index === 0}
          className="flex size-9 items-center justify-center rounded-lg text-fg-muted hover:bg-surface-2 hover:text-fg disabled:opacity-30"
          aria-label={`${item} nach oben`}
        >
          <ArrowUp className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onDown}
          disabled={disabled || index === total - 1}
          className="flex size-9 items-center justify-center rounded-lg text-fg-muted hover:bg-surface-2 hover:text-fg disabled:opacity-30"
          aria-label={`${item} nach unten`}
        >
          <ArrowDown className="size-4" aria-hidden />
        </button>
      </div>
    </Reorder.Item>
  );
}

function Feedback({ q, result }: { q: Question; result: QuestionResult }) {
  const { score } = result;
  const tone = score >= 1 ? 'success' : score > 0 ? 'warning' : 'danger';
  const title =
    q.type === 'freitext'
      ? score >= 1
        ? 'Stark – das sitzt.'
        : score > 0
          ? 'Teilweise – schau dir die Musterlösung nochmal an.'
          : 'Kein Problem – die Frage kommt im Fehlerheft wieder.'
      : score >= 1
        ? 'Richtig!'
        : score > 0
          ? `Teilweise richtig (${Math.round(score * 100)} %)`
          : 'Leider nicht richtig.';
  const Icon = score >= 1 ? CircleCheck : score > 0 ? Lightbulb : CircleX;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="status"
      className={cn(
        'rounded-xl border p-4',
        tone === 'success' && 'border-success/40 bg-success-soft',
        tone === 'warning' && 'border-warning/40 bg-warning-soft',
        tone === 'danger' && 'border-danger/40 bg-danger-soft',
      )}
    >
      <div
        className={cn(
          'flex items-center gap-2 font-semibold',
          tone === 'success' && 'text-success-ink',
          tone === 'warning' && 'text-warning-ink',
          tone === 'danger' && 'text-danger-ink',
        )}
      >
        <Icon className="size-5 shrink-0" aria-hidden />
        {title}
      </div>
      {q.type === 'zahl' && score < 1 && (
        <p className="mt-1.5 text-sm">
          Richtig wäre:{' '}
          <strong className="font-mono">
            {q.answer.toLocaleString('de-DE', { maximumFractionDigits: 4 })}
            {q.unit ? ` ${q.unit}` : ''}
          </strong>
          {q.tolerance ? <span className="text-fg-muted"> (± {q.tolerance.toLocaleString('de-DE')})</span> : null}
        </p>
      )}
      {q.explanation && <RichText text={q.explanation} className="mt-2 text-[15px] text-fg" />}
    </motion.div>
  );
}
