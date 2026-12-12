/**
 * Subnetz-Rechner
 * ---------------
 * IP-Adresse + Präfix (/8 … /30) → 32-Bit-Ansicht mit Netz- und Hostanteil, Ergebnis-Tabelle und Rechenweg.
 * Die Rechnung steckt in reinen Hilfsfunktionen (parseIp, maskFromPrefix, calcSubnet …) direkt in dieser Datei.
 *
 * Beispielwerte sind PLATZHALTER und können durch eigene Materialien ersetzt werden.
 */
import { useId, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Dices, Minus, Plus, RotateCcw, TriangleExclamationPoint, type LucideIcon } from 'lucide-react';
import { Button, Segmented } from '@/components/ui';
import { cn } from '@/lib/cn';
import { DiagramFrame } from './shared';
import type { DiagramProps } from './types';

const DEFAULT_IP = '192.168.10.77';
const DEFAULT_PREFIX = 26;
const MIN_PREFIX = 8;
const MAX_PREFIX = 30;

/* ---------------- Reine Hilfsfunktionen ---------------- */

/** „192.168.10.77“ → 32-Bit-Zahl (0 … 4 294 967 295) oder null, wenn ungültig */
function parseIp(text: string): number | null {
  const parts = text.trim().split('.');
  if (parts.length !== 4) return null;
  let n = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const v = Number(part);
    if (v > 255) return null;
    n = n * 256 + v;
  }
  return n;
}

/** Angefangene Eingabe wie „192.168.“ – noch nicht fertig, aber auf gutem Weg */
function isPartialIp(text: string): boolean {
  const parts = text.trim().split('.');
  if (parts.length > 4) return false;
  return parts.every((part, i) =>
    part === '' ? i === parts.length - 1 : /^\d{1,3}$/.test(part) && Number(part) <= 255,
  );
}

const clampPrefix = (p: number) => Math.min(MAX_PREFIX, Math.max(MIN_PREFIX, Math.round(p)));

/** Präfix → Subnetzmaske als 32-Bit-Zahl, z. B. 26 → 255.255.255.192 */
const maskFromPrefix = (prefix: number) => (prefix <= 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0);

const toOctets = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const fmtIp = (n: number) => toOctets(n).join('.');
const bin8 = (v: number) => v.toString(2).padStart(8, '0');
const binNibbles = (v: number) => `${bin8(v).slice(0, 4)} ${bin8(v).slice(4)}`;
const fmtNum = (n: number) => n.toLocaleString('de-DE');

interface Subnet {
  ip: number;
  prefix: number;
  mask: number;
  network: number;
  broadcast: number;
  first: number;
  last: number;
  hostBits: number;
  /** Adressen im Netz: 2^Hostbits */
  total: number;
  /** nutzbare Hosts: 2^Hostbits − 2 */
  hosts: number;
  /** „interessantes“ Oktett (0 = erstes): hier liegt die Grenze zwischen Netz- und Hostanteil */
  k: number;
  maskOctet: number;
  /** Blockgröße = Schrittweite im interessanten Oktett: 256 − Maskenwert */
  block: number;
}

function calcSubnet(ip: number, prefix: number): Subnet {
  const mask = maskFromPrefix(prefix);
  const network = (ip & mask) >>> 0;
  const broadcast = (network | ~mask) >>> 0;
  const hostBits = 32 - prefix;
  const total = 2 ** hostBits;
  const k = Math.ceil(prefix / 8) - 1;
  const maskOctet = toOctets(mask)[k];
  return {
    ip,
    prefix,
    mask,
    network,
    broadcast,
    first: network + 1,
    last: broadcast - 1,
    hostBits,
    total,
    hosts: total - 2,
    k,
    maskOctet,
    block: 256 - maskOctet,
  };
}

/** Startwerte der Blöcke im interessanten Oktett, z. B. 64 → „0, 64, 128, 192“ */
function blockStarts(block: number): string {
  const starts = Array.from({ length: 256 / block }, (_, i) => i * block);
  return starts.length <= 8 ? starts.join(', ') : `${starts.slice(0, 3).join(', ')}, …, ${starts[starts.length - 1]}`;
}

/** Startwerte aus den Props: `ip` (auch als „192.168.10.77/26“) und `prefix` */
function readStart(props?: Record<string, unknown>): { ip: string; prefix: number } {
  const rawIp = typeof props?.ip === 'string' ? props.ip.trim() : '';
  const [ipPart = '', cidr] = rawIp.split('/');
  const ip = parseIp(ipPart) !== null ? ipPart.trim() : DEFAULT_IP;
  const rawPrefix = props?.prefix ?? cidr;
  const p = typeof rawPrefix === 'number' ? rawPrefix : Number(String(rawPrefix ?? '').replace('/', ''));
  return { ip, prefix: Number.isFinite(p) && String(rawPrefix ?? '').trim() !== '' ? clampPrefix(p) : DEFAULT_PREFIX };
}

/** Zufällige Übungsaufgabe aus privaten Adressbereichen */
function randomExample(): { ip: string; prefix: number } {
  const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
  const t = Math.random();
  const prefix = t < 0.5 ? r(25, 30) : t < 0.85 ? r(17, 24) : r(9, 16);
  const octets =
    prefix <= 16
      ? Math.random() < 0.5
        ? [10, r(0, 255), r(0, 255), r(1, 254)]
        : [172, r(16, 31), r(0, 255), r(1, 254)]
      : Math.random() < 0.6
        ? [192, 168, r(0, 255), r(1, 254)]
        : [10, r(0, 255), r(0, 255), r(1, 254)];
  return { ip: octets.join('.'), prefix };
}

/* ---------------- Hauptkomponente ---------------- */

type BitMode = 'ip' | 'netz' | 'broadcast';

export default function SubnetzDiagram({ props, focus }: DiagramProps) {
  const [start] = useState(() => readStart(props));
  const [ipText, setIpText] = useState(start.ip);
  const [lastValid, setLastValid] = useState(() => parseIp(start.ip) ?? 0);
  const [prefix, setPrefix] = useState(start.prefix);
  const [bitMode, setBitMode] = useState<BitMode>('ip');
  const [typing, setTyping] = useState(false);
  const ipId = useId();
  const errId = useId();
  const prefixId = useId();

  const parsed = parseIp(ipText);
  // Fehler erst zeigen, wenn die Eingabe wirklich falsch ist – nicht schon beim Tippen von „192.168.“
  const invalid = parsed === null && !(typing && isPartialIp(ipText));
  const info = calcSubnet(parsed ?? lastValid, prefix);
  const animate = !focus;

  const setIp = (text: string) => {
    setIpText(text);
    const p = parseIp(text);
    if (p !== null) setLastValid(p);
  };
  const apply = (ex: { ip: string; prefix: number }) => {
    setIp(ex.ip);
    setPrefix(ex.prefix);
  };
  const changed = ipText !== start.ip || prefix !== start.prefix;

  return (
    <DiagramFrame
      title="Subnetz-Rechner"
      className="@container"
      toolbar={
        <div className="flex flex-wrap gap-1">
          {changed && (
            <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => apply(start)}>
              Zurücksetzen
            </Button>
          )}
          <Button variant="secondary" size="sm" icon={Dices} onClick={() => apply(randomExample())}>
            Zufallsbeispiel
          </Button>
        </div>
      }
    >
      {/* Eingaben */}
      <div className="grid gap-4 @2xl:grid-cols-2 @2xl:gap-6">
        <div>
          <div className="flex h-5 items-center">
            <label htmlFor={ipId} className="text-xs font-medium text-fg-muted">
              IP-Adresse
            </label>
          </div>
          <input
            id={ipId}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            value={ipText}
            onChange={(e) => setIp(e.target.value)}
            onFocus={() => setTyping(true)}
            onBlur={() => setTyping(false)}
            placeholder="z. B. 192.168.10.77"
            aria-invalid={invalid}
            aria-describedby={invalid ? errId : undefined}
            className={cn(
              'mt-1.5 h-11 w-full rounded-xl border bg-surface px-3 font-mono text-base tabular-nums outline-none placeholder:font-sans placeholder:text-fg-subtle focus-visible:ring-2 focus-visible:ring-ring',
              invalid ? 'border-danger bg-danger-soft' : 'border-border-strong',
            )}
          />
          {invalid && (
            <p id={errId} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger-ink">
              <TriangleExclamationPoint className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {ipText.includes('/')
                  ? 'Gib hier nur die Adresse ein – das Präfix stellst du beim Regler ein.'
                  : 'Keine gültige IPv4-Adresse: vier Zahlen von 0 bis 255, getrennt durch Punkte.'}{' '}
                <span className="text-fg-muted">Unten steht noch die letzte gültige Adresse.</span>
              </span>
            </p>
          )}
        </div>

        <div>
          <div className="flex h-5 items-center justify-between gap-2">
            <label htmlFor={prefixId} className="text-xs font-medium text-fg-muted">
              Präfix (CIDR)
            </label>
            <span className="font-mono text-xs text-fg-muted">{fmtIp(info.mask)}</span>
          </div>
          <div className="mt-1.5 flex h-11 items-center gap-2">
            <StepButton
              icon={Minus}
              label="Präfix verkleinern"
              disabled={prefix <= MIN_PREFIX}
              onClick={() => setPrefix((p) => clampPrefix(p - 1))}
            />
            <input
              id={prefixId}
              type="range"
              min={MIN_PREFIX}
              max={MAX_PREFIX}
              step={1}
              value={prefix}
              onChange={(e) => setPrefix(clampPrefix(Number(e.target.value)))}
              aria-valuetext={`/${prefix}, Subnetzmaske ${fmtIp(info.mask)}`}
              className="h-11 min-w-0 flex-1 cursor-pointer accent-[var(--part)]"
            />
            <StepButton
              icon={Plus}
              label="Präfix vergrößern"
              disabled={prefix >= MAX_PREFIX}
              onClick={() => setPrefix((p) => clampPrefix(p + 1))}
            />
            <span
              className="w-12 shrink-0 text-right font-mono text-xl font-bold text-part-ink tabular-nums"
              aria-hidden
            >
              /{prefix}
            </span>
          </div>
        </div>
      </div>

      <div className={cn('transition-opacity', invalid && 'opacity-60')}>
        <BitView info={info} mode={bitMode} onMode={setBitMode} animate={animate} />

        <div className="mt-6 grid gap-6 @3xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] @3xl:gap-8">
          <Results info={info} animate={animate} />
          <Steps info={info} />
        </div>
      </div>
    </DiagramFrame>
  );
}

function StepButton({
  icon: Icon,
  label,
  disabled,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-fg transition-colors hover:bg-surface-3 disabled:opacity-40"
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}

/* ---------------- 32-Bit-Ansicht ---------------- */

const BIT_MODES: Record<BitMode, { label: string; hint: string }> = {
  ip: { label: 'IP-Adresse', hint: 'Deine IP-Adresse binär.' },
  netz: { label: 'Netzadresse', hint: 'Netzadresse: Netzanteil bleibt, alle Hostbits = 0.' },
  broadcast: { label: 'Broadcast', hint: 'Broadcast: Netzanteil bleibt, alle Hostbits = 1.' },
};

function BitView({
  info,
  mode,
  onMode,
  animate,
}: {
  info: Subnet;
  mode: BitMode;
  onMode: (m: BitMode) => void;
  animate: boolean;
}) {
  const shown = mode === 'ip' ? info.ip : mode === 'netz' ? info.network : info.broadcast;
  const octets = toOctets(shown);
  const p = info.prefix;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 className="text-sm font-semibold">Die 32 Bit im Blick</h3>
        <Segmented
          size="sm"
          label="Bit-Ansicht im Subnetz-Rechner"
          value={mode}
          onChange={onMode}
          options={(Object.keys(BIT_MODES) as BitMode[]).map((m) => ({ value: m, label: BIT_MODES[m].label }))}
        />
      </div>
      <p className="mt-1 text-sm text-fg-muted">
        {BIT_MODES[mode].hint} <span className="font-mono text-fg">{fmtIp(shown)}</span>
      </p>

      <p className="sr-only">
        Binär: {octets.map(bin8).join('.')}. Die ersten {p} Bit sind der Netzanteil, die letzten {info.hostBits} Bit der
        Hostanteil.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4 @2xl:grid-cols-4 @2xl:gap-x-4" aria-hidden>
        {octets.map((o, oi) => (
          <div key={oi} className="min-w-0">
            <div className="mb-1 flex items-baseline justify-between gap-1 px-0.5">
              <span className={cn('text-[11px]', oi === info.k ? 'font-semibold text-part-ink' : 'text-fg-subtle')}>
                {oi + 1}. Oktett
              </span>
              <span className="font-mono text-sm font-semibold">{o}</span>
            </div>
            <div
              className={cn(
                'grid grid-cols-8 gap-0.5 rounded-lg p-0.5',
                oi === info.k && 'ring-1 ring-part/60 ring-offset-1 ring-offset-surface',
              )}
            >
              {bin8(o)
                .split('')
                .map((bit, bi) => {
                  const net = oi * 8 + bi < p;
                  return (
                    <div key={bi} className="flex min-w-0 flex-col items-center">
                      <span
                        className={cn(
                          'flex h-7 w-full items-center justify-center rounded-[5px] font-mono text-xs font-semibold',
                          animate && 'transition-colors duration-300',
                          net
                            ? 'bg-part text-white dark:text-[#0c0e13]'
                            : 'border border-border-strong bg-surface-2 text-fg',
                        )}
                      >
                        {bit}
                      </span>
                      <span
                        className={cn(
                          'mt-1 text-[9px] leading-none font-semibold',
                          net ? 'text-part-ink' : 'text-fg-subtle',
                        )}
                      >
                        {net ? 'N' : 'H'}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="flex size-4 items-center justify-center rounded-[4px] bg-part text-[9px] font-bold text-white dark:text-[#0c0e13]">
            N
          </span>
          <span>
            <strong className="font-semibold text-fg">Netzanteil</strong> · {p} Bit
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="flex size-4 items-center justify-center rounded-[4px] border border-border-strong bg-surface-2 text-[9px] font-bold text-fg">
            H
          </span>
          <span>
            <strong className="font-semibold text-fg">Hostanteil</strong> · {info.hostBits} Bit
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-4 rounded-[4px] ring-1 ring-part/60" aria-hidden />
          <span>
            Interessantes Oktett: hier liegt die Grenze <span className="font-mono">/{p}</span>
          </span>
        </span>
      </div>
    </div>
  );
}

/* ---------------- Ergebnis ---------------- */

/** Adresse in Punktschreibweise, interessantes Oktett hervorgehoben */
function Addr({ n, k }: { n: number; k: number }) {
  return (
    <span className="whitespace-nowrap">
      {toOctets(n).map((o, i) => (
        <span key={i}>
          {i > 0 && '.'}
          <span className={cn(i === k && 'text-part-ink')}>{o}</span>
        </span>
      ))}
    </span>
  );
}

/** Wert blendet kurz ein, wenn er sich ändert (nicht im Fokus-Modus) */
function Val({ id, animate, children }: { id: string; animate: boolean; children: ReactNode }) {
  return animate ? (
    <motion.span key={id} initial={{ opacity: 0.25 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {children}
    </motion.span>
  ) : (
    <span>{children}</span>
  );
}

function Results({ info, animate }: { info: Subnet; animate: boolean }) {
  const rows: { label: string; value: ReactNode; note?: ReactNode; key: string }[] = [
    { label: 'Netzadresse', value: <Addr n={info.network} k={info.k} />, key: `n${info.network}` },
    { label: 'Erste nutzbare Adresse', value: <Addr n={info.first} k={info.k} />, key: `f${info.first}` },
    { label: 'Letzte nutzbare Adresse', value: <Addr n={info.last} k={info.k} />, key: `l${info.last}` },
    { label: 'Broadcast', value: <Addr n={info.broadcast} k={info.k} />, key: `b${info.broadcast}` },
    {
      label: 'Nutzbare Hosts',
      value: fmtNum(info.hosts),
      note: (
        <>
          (2<sup>{info.hostBits}</sup> − 2)
        </>
      ),
      key: `h${info.hosts}`,
    },
    {
      label: 'Blockgröße',
      value: info.block,
      note: `(im ${info.k + 1}. Oktett)`,
      key: `s${info.block}-${info.k}`,
    },
  ];
  return (
    <div>
      <h3 className="text-sm font-semibold">Ergebnis</h3>
      <dl className="mt-2 divide-y divide-border overflow-hidden rounded-xl border border-border">
        <div className="px-3 py-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <dt className="text-sm text-fg-muted">Subnetzmaske</dt>
            <dd className="ml-auto font-mono text-sm font-semibold">
              <Val id={`m${info.mask}`} animate={animate}>
                <Addr n={info.mask} k={info.k} />
              </Val>
            </dd>
          </div>
          <dd className="mt-0.5 text-right font-mono text-[11px] tracking-tight break-all @md:text-xs">
            {toOctets(info.mask).map((o, i) => (
              <span key={i}>
                {i > 0 && <span className="text-fg-subtle">.</span>}
                {bin8(o)
                  .split('')
                  .map((b, j) => (
                    <span key={j} className={b === '1' ? 'text-part-ink' : 'text-fg-subtle'}>
                      {b}
                    </span>
                  ))}
              </span>
            ))}
          </dd>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3 py-2">
            <dt className="text-sm text-fg-muted">{r.label}</dt>
            <dd className="ml-auto text-right font-mono text-sm font-semibold">
              <Val id={r.key} animate={animate}>
                {r.value}
              </Val>
              {r.note && <span className="ml-2 font-sans text-xs font-normal text-fg-muted">{r.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- Rechenweg ---------------- */

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-part-soft text-xs font-bold text-part-ink">
        {n}
      </span>
      <div className="min-w-0 pt-0.5">
        <span className="font-semibold">{title}:</span> {children}
      </div>
    </li>
  );
}

/** Wert in Monospace */
function M({ children }: { children: ReactNode }) {
  return <span className="font-mono font-semibold">{children}</span>;
}

function Steps({ info }: { info: Subnet }) {
  const { prefix: p, hostBits: h, k, maskOctet: m, block: b } = info;
  const ipO = toOctets(info.ip)[k];
  const netO = toOctets(info.network)[k];
  const bcO = toOctets(info.broadcast)[k];
  const nth = `${k + 1}. Oktett`;
  const before = k > 0;
  const after = k < 3;

  return (
    <div>
      <h3 className="text-sm font-semibold">Rechenweg</h3>
      <ol className="mt-2 space-y-3 text-sm">
        <Step n={1} title="Hostbits">
          32 − {p} = <M>{h}</M>
        </Step>
        <Step n={2} title="Hosts">
          <M>
            2<sup>{h}</sup> − 2
          </M>{' '}
          = <M>{fmtNum(info.total)} − 2</M> = <M>{fmtNum(info.hosts)}</M>. Netz- und Broadcastadresse sind nicht
          nutzbar.
        </Step>
        <Step n={3} title="Maske">
          {p} Einsen → <M>{fmtIp(info.mask)}</M>.{' '}
          {p % 8 === 0 ? (
            <>
              Die Grenze liegt genau hinter dem <strong className="font-semibold">{nth}</strong>.
            </>
          ) : (
            <>
              Die Grenze liegt im <strong className="font-semibold">{nth}</strong> – dem interessanten Oktett.
            </>
          )}
        </Step>
        <Step n={4} title="Blockgröße">
          <M>
            256 − {m} = {b}
          </M>
          .{' '}
          {b === 1 ? (
            <>
              Das {nth} gehört ganz zum Netz und bleibt <M>{ipO}</M>.
            </>
          ) : (
            <>
              Netze starten im {nth} bei <M>{blockStarts(b)}</M>. Die <M>{ipO}</M> liegt im Block{' '}
              <M>
                {netO} bis {bcO}
              </M>
              .
            </>
          )}
        </Step>
        <Step n={5} title="Netzadresse = IP AND Maske">
          Rechne im {nth}
          {before && after
            ? ' – Oktette davor bleiben, Oktette danach werden 0'
            : before
              ? ' – Oktette davor bleiben gleich'
              : ' – Oktette danach werden 0'}
          :
          <div className="mt-1.5 grid w-fit grid-cols-[auto_auto_auto] gap-x-3 gap-y-0.5 rounded-lg bg-surface-2 px-3 py-2 font-mono text-xs @md:text-[13px]">
            <span className="text-fg-muted">IP</span>
            <span className="text-right">{ipO}</span>
            <span>{binNibbles(ipO)}</span>
            <span className="text-fg-muted">AND Maske</span>
            <span className="text-right">{m}</span>
            <span>{binNibbles(m)}</span>
            <span className="border-t border-border-strong pt-0.5 text-fg-muted">= Netz</span>
            <span className="border-t border-border-strong pt-0.5 text-right font-bold text-part-ink">{netO}</span>
            <span className="border-t border-border-strong pt-0.5 font-bold text-part-ink">{binNibbles(netO)}</span>
          </div>
          <div className="mt-1">
            → <M>{fmtIp(info.network)}</M>
          </div>
        </Step>
        <Step n={6} title="Broadcast = Netz + Block − 1">
          <M>
            {netO} + {b} − 1 = {bcO}
          </M>
          {after && ', Oktette danach werden 255'} → <M>{fmtIp(info.broadcast)}</M>
        </Step>
        <Step n={7} title="Nutzbarer Bereich">
          Netz + 1 bis Broadcast − 1: <M>{fmtIp(info.first)}</M> bis <M>{fmtIp(info.last)}</M>
        </Step>
      </ol>
    </div>
  );
}
