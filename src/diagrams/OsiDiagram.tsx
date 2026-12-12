/**
 * OSI-Modell mit drei Ansichten
 * -----------------------------
 * schichten    – sieben Schichten antippen: Aufgabe, Protokolle, Geräte, Dateneinheit (PDU) + TCP/IP-Zuordnung
 * eselsbruecke – Merksätze: Deutsch von 7 nach 1, Englisch von 1 nach 7 – mit „Verdecken & testen“
 * kapselung    – beim Senden Schritt für Schritt: Daten → Segment → Paket → Frame → Bits
 *
 * Beispieltexte sind PLATZHALTER (recherchiert) und können durch eigene Materialien ersetzt werden.
 */
import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUp, Check, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { Button, Segmented } from '@/components/ui';
import { cn } from '@/lib/cn';
import { DiagramFrame, ExploreCounter, useExplored } from './shared';
import { pickProp, type DiagramProps } from './types';

const MODES = ['schichten', 'eselsbruecke', 'kapselung'] as const;
type Mode = (typeof MODES)[number];

/* ---------------- Daten ---------------- */

type TcpIpId = 'anwendung' | 'transport' | 'internet' | 'netzzugang';

interface Layer {
  n: number;
  de: string;
  /** Kurzname für die Eselsbrücke (Anwendung, Darstellung, …) */
  short: string;
  en: string;
  enShort: string;
  task: string;
  examples: string[];
  device: string;
  pdu: string;
  tcpip: TcpIpId;
}

/** Von oben (7) nach unten (1) – so wird das Modell immer gezeichnet */
const LAYERS: Layer[] = [
  {
    n: 7,
    de: 'Anwendungsschicht',
    short: 'Anwendung',
    en: 'Application Layer',
    enShort: 'Application',
    task: 'Schnittstelle zu den Programmen: Browser und Mail-Programm nutzen hier Netzwerkdienste.',
    examples: ['HTTP(S) – Webseiten', 'DNS – Namensauflösung', 'SMTP, IMAP, POP3 – E-Mail', 'FTP, SSH, DHCP'],
    device: 'Gateway, Proxy',
    pdu: 'Daten',
    tcpip: 'anwendung',
  },
  {
    n: 6,
    de: 'Darstellungsschicht',
    short: 'Darstellung',
    en: 'Presentation Layer',
    enShort: 'Presentation',
    task: 'Bringt die Daten in ein Format, das beide Seiten verstehen.',
    examples: [
      'Kodierung, z. B. ASCII, UTF-8',
      'Formate, z. B. JPEG, MP3',
      'Kompression',
      'Verschlüsselung – TLS wird oft hier eingeordnet',
    ],
    device: 'Gateway',
    pdu: 'Daten',
    tcpip: 'anwendung',
  },
  {
    n: 5,
    de: 'Sitzungsschicht',
    short: 'Sitzung',
    en: 'Session Layer',
    enShort: 'Session',
    task: 'Steuert die Sitzung, also die Verbindung zwischen zwei Anwendungen.',
    examples: ['Sitzung aufbauen, steuern, beenden', 'Wiederaufsetzpunkte nach Abbruch', 'z. B. RPC, NetBIOS'],
    device: 'Gateway',
    pdu: 'Daten',
    tcpip: 'anwendung',
  },
  {
    n: 4,
    de: 'Transportschicht',
    short: 'Transport',
    en: 'Transport Layer',
    enShort: 'Transport',
    task: 'Bringt die Daten Ende-zu-Ende zum richtigen Programm. Dafür gibt es Ports.',
    examples: [
      'TCP – verbindungsorientiert, zuverlässig',
      'UDP – verbindungslos, schnell',
      'Ports, z. B. 80 (HTTP), 443 (HTTPS)',
    ],
    device: 'Gateway, Firewall (Port-Filter)',
    pdu: 'Segment (TCP) bzw. Datagramm (UDP)',
    tcpip: 'transport',
  },
  {
    n: 3,
    de: 'Vermittlungsschicht',
    short: 'Vermittlung',
    en: 'Network Layer',
    enShort: 'Network',
    task: 'Findet den Weg durch mehrere Netze (Routing) – mit IP-Adressen.',
    examples: ['IP (IPv4, IPv6) – logische Adressen', 'ICMP – z. B. ping', 'Routing – Weg zum Ziel-Netz'],
    device: 'Router, Layer-3-Switch',
    pdu: 'Paket',
    tcpip: 'internet',
  },
  {
    n: 2,
    de: 'Sicherungsschicht',
    short: 'Sicherung',
    en: 'Data Link Layer',
    enShort: 'Data Link',
    task: 'Überträgt Frames im lokalen Netz zum nächsten Gerät – mit MAC-Adressen. Eine Prüfsumme erkennt Fehler.',
    examples: ['Ethernet (IEEE 802.3)', 'WLAN (IEEE 802.11)', 'MAC-Adressen, Prüfsumme (FCS)'],
    device: 'Switch, Bridge, Access Point',
    pdu: 'Frame (Rahmen)',
    tcpip: 'netzzugang',
  },
  {
    n: 1,
    de: 'Bitübertragungsschicht',
    short: 'Bitübertragung',
    en: 'Physical Layer',
    enShort: 'Physical',
    task: 'Überträgt die einzelnen Bits als Signale über Kabel, Glasfaser oder Funk.',
    examples: [
      'Kupferkabel (Twisted Pair), Glasfaser',
      'Stecker, z. B. RJ45',
      'Funk, elektrische und optische Signale',
    ],
    device: 'Hub, Repeater',
    pdu: 'Bits',
    tcpip: 'netzzugang',
  },
];

interface TcpIpLayer {
  id: TcpIpId;
  name: string;
  full: string;
  osi: string;
  /** Platz in der Spalte neben den OSI-Schichten (Zeile 1 = Überschrift) */
  rows: string;
  rowsXl: string;
}

const TCPIP: TcpIpLayer[] = [
  {
    id: 'anwendung',
    name: 'Anwendung',
    full: 'Anwendungsschicht',
    osi: '5–7',
    rows: 'row-span-3 row-start-2',
    rowsXl: '@xl:row-span-3 @xl:row-start-2',
  },
  {
    id: 'transport',
    name: 'Transport',
    full: 'Transportschicht',
    osi: '4',
    rows: 'row-start-5',
    rowsXl: '@xl:row-start-5',
  },
  {
    id: 'internet',
    name: 'Internet',
    full: 'Internetschicht',
    osi: '3',
    rows: 'row-start-6',
    rowsXl: '@xl:row-start-6',
  },
  {
    id: 'netzzugang',
    name: 'Netz\u00ADzugang',
    full: 'Netzzugangsschicht',
    osi: '1–2',
    rows: 'row-span-2 row-start-7',
    rowsXl: '@xl:row-span-2 @xl:row-start-7',
  },
];

const ROW = ['row-start-2', 'row-start-3', 'row-start-4', 'row-start-5', 'row-start-6', 'row-start-7', 'row-start-8'];
const ROW_XL = [
  '@xl:row-start-2',
  '@xl:row-start-3',
  '@xl:row-start-4',
  '@xl:row-start-5',
  '@xl:row-start-6',
  '@xl:row-start-7',
  '@xl:row-start-8',
];

const tcpipOf = (l: Layer) => TCPIP.find((t) => t.id === l.tcpip) ?? TCPIP[0];
/** Weicher Trennstrich vor „schicht“, damit lange Namen auf schmalen Handys sauber umbrechen */
const soft = (s: string) => s.replace(/schicht$/, '\u00ADschicht');

const labelCls = 'text-[11px] font-medium tracking-wide text-fg-subtle uppercase';

/* ---------------- Hauptkomponente ---------------- */

export default function OsiDiagram({ props, focus }: DiagramProps) {
  const [mode, setMode] = useState<Mode>(() => pickProp(props, 'start', MODES, 'schichten'));
  return (
    <DiagramFrame
      title="OSI-Modell"
      className="@container"
      toolbar={
        <Segmented
          size="sm"
          label="OSI-Ansicht"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'schichten', label: 'Schichten' },
            { value: 'eselsbruecke', label: 'Eselsbrücke' },
            { value: 'kapselung', label: 'Kapselung' },
          ]}
        />
      }
    >
      {mode === 'schichten' && (focus ? <LayersStatic /> : <LayersExplore />)}
      {mode === 'eselsbruecke' && <Mnemonic key={String(focus)} focus={focus} />}
      {mode === 'kapselung' && <Encapsulation key={String(focus)} focus={focus} />}
    </DiagramFrame>
  );
}

/* ---------------- Schichten ---------------- */

function TcpIpBlock({ t, on, className }: { t: TcpIpLayer; on?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'flex-col items-center justify-center rounded-xl border px-1 py-1.5 text-center transition-colors duration-200',
        on ? 'border-part bg-part-soft text-part-ink' : 'border-dashed border-border-strong text-fg-muted',
        className,
      )}
    >
      <span className="text-[11px] leading-tight font-semibold @md:text-xs">{t.name}</span>
      <span className="mt-0.5 text-[10px] leading-none opacity-80">OSI {t.osi}</span>
    </div>
  );
}

function LayersExplore() {
  const [active, setActive] = useState<number | null>(null);
  const { seen, mark } = useExplored();
  const current = LAYERS.find((l) => l.n === active);

  return (
    <div className="grid gap-5 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @2xl:items-start">
      <div className="grid grid-cols-[minmax(0,1fr)_4rem] gap-x-2 gap-y-1.5 @md:grid-cols-[minmax(0,1fr)_5.25rem]">
        <div className={cn(labelCls, 'px-1')}>OSI-Modell</div>
        <div className={cn(labelCls, 'text-center')}>TCP/IP</div>
        {LAYERS.map((l, i) => {
          const isActive = active === l.n;
          const wasSeen = seen.has(String(l.n));
          return (
            <button
              key={l.n}
              type="button"
              onClick={() => {
                setActive(l.n);
                mark(String(l.n));
              }}
              aria-pressed={isActive}
              aria-label={`Schicht ${l.n}: ${l.de}, ${l.en}${wasSeen ? ' (schon angesehen)' : ''}`}
              className={cn(
                'relative col-start-1 flex min-h-11 items-center gap-2.5 rounded-xl border px-2 py-1.5 text-left transition-all duration-200 @md:px-2.5',
                ROW[i],
                isActive
                  ? 'border-transparent bg-part text-white shadow-pop dark:text-[#0c0e13]'
                  : wasSeen
                    ? 'border-part/40 bg-part-soft text-part-ink hover:border-part'
                    : 'border-border bg-surface text-fg shadow-card hover:border-part/50',
              )}
            >
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold',
                  isActive ? 'bg-white/20 dark:bg-black/15' : wasSeen ? 'bg-part/15' : 'bg-surface-2 text-fg-muted',
                )}
              >
                {l.n}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[13px] font-semibold @md:text-sm">{soft(l.de)}</span>
                <span
                  className={cn(
                    'block text-[11px]',
                    isActive ? 'opacity-85' : wasSeen ? 'opacity-80' : 'text-fg-muted',
                  )}
                >
                  {l.en}
                </span>
              </span>
              {wasSeen && !isActive && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-success text-white">
                  <Check className="size-2.5" strokeWidth={4} aria-hidden />
                </span>
              )}
            </button>
          );
        })}
        {TCPIP.map((t) => (
          <TcpIpBlock key={t.id} t={t} on={current?.tcpip === t.id} className={cn('col-start-2 flex', t.rows)} />
        ))}
      </div>

      <div className="@2xl:pt-6">
        <AnimatePresence mode="wait" initial={false}>
          {current ? (
            <motion.div
              key={current.n}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              aria-live="polite"
            >
              <LayerDetail l={current} />
            </motion.div>
          ) : (
            <motion.div
              key="leer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[180px] flex-col items-center justify-center rounded-xl border border-dashed border-border-strong p-5 text-center text-sm text-fg-muted @2xl:min-h-[300px]"
            >
              <span className="mb-1 font-medium text-fg">Sieben Schichten – 7 oben, 1 unten</span>
              Tippe auf eine Schicht. Du siehst ihre Aufgabe, typische Protokolle, Geräte und die Dateneinheit.
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-4">
          <ExploreCounter seen={seen.size} total={LAYERS.length} />
        </div>
      </div>
    </div>
  );
}

function LayerDetail({ l }: { l: Layer }) {
  const t = tcpipOf(l);
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-part text-lg font-bold text-white dark:text-[#0c0e13]">
          {l.n}
        </span>
        <div className="min-w-0">
          <div className="font-semibold">{l.de}</div>
          <div className="text-sm text-fg-muted">{l.en}</div>
        </div>
      </div>
      <p className="mt-3 text-sm">{l.task}</p>
      <div className={cn(labelCls, 'mt-4')}>Protokolle & Standards</div>
      <ul className="mt-1.5 space-y-1 text-sm">
        {l.examples.map((e) => (
          <li key={e} className="flex gap-2">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-part" aria-hidden />
            {e}
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 rounded-xl bg-surface-2 p-3 text-sm">
        <dt className="text-fg-muted">Gerät</dt>
        <dd className="font-medium">{l.device}</dd>
        <dt className="text-fg-muted">Dateneinheit</dt>
        <dd className="font-medium">{l.pdu}</dd>
        <dt className="text-fg-muted">TCP/IP</dt>
        <dd className="font-medium">
          {t.full} <span className="font-normal whitespace-nowrap text-fg-muted">(OSI {t.osi})</span>
        </dd>
      </dl>
    </div>
  );
}

function LayersStatic() {
  return (
    <div className="grid gap-2 @xl:grid-cols-[minmax(0,1fr)_5.25rem] @xl:gap-x-2.5">
      <div className={cn(labelCls, 'hidden px-1 @xl:block')}>OSI-Modell</div>
      <div className={cn(labelCls, 'hidden text-center @xl:block')}>TCP/IP</div>
      {LAYERS.map((l, i) => {
        const t = tcpipOf(l);
        return (
          <div
            key={l.n}
            className={cn('rounded-xl border border-border bg-surface-2/60 p-3 @xl:col-start-1 @2xl:p-3.5', ROW_XL[i])}
          >
            <div className="grid gap-2.5 @3xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @3xl:gap-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-part-soft font-bold text-part-ink">
                    {l.n}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="text-sm font-semibold">{soft(l.de)}</div>
                    <div className="text-xs text-fg-muted">{l.en}</div>
                  </div>
                </div>
                <p className="mt-2 text-sm text-fg-muted">{l.task}</p>
              </div>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-3 gap-y-1 text-sm">
                <dt className="pt-px text-xs text-fg-subtle">Beispiele</dt>
                <dd>{l.examples.join(' · ')}</dd>
                <dt className="pt-px text-xs text-fg-subtle">Gerät</dt>
                <dd>{l.device}</dd>
                <dt className="pt-px text-xs text-fg-subtle">PDU</dt>
                <dd className="font-medium">{l.pdu}</dd>
                <dt className="pt-px text-xs text-fg-subtle @xl:hidden">TCP/IP</dt>
                <dd className="@xl:hidden">
                  {t.full} <span className="whitespace-nowrap text-fg-muted">(OSI {t.osi})</span>
                </dd>
              </dl>
            </div>
          </div>
        );
      })}
      {TCPIP.map((t) => (
        <TcpIpBlock key={t.id} t={t} className={cn('hidden @xl:col-start-2 @xl:flex', t.rowsXl)} />
      ))}
    </div>
  );
}

/* ---------------- Eselsbrücke ---------------- */

type Lang = 'de' | 'en';

const MNEMONICS: Record<Lang, { name: string; words: string[]; order: number[]; dir: 'down' | 'up'; hint: string }> = {
  de: {
    name: 'Deutsch',
    words: ['Alle', 'Deutschen', 'Schüler', 'Trinken', 'Verschiedene', 'Sorten', 'Bier'],
    order: [7, 6, 5, 4, 3, 2, 1],
    dir: 'down',
    hint: 'Von oben nach unten: Schicht 7 → 1',
  },
  en: {
    name: 'Englisch',
    words: ['Please', 'Do', 'Not', 'Throw', 'Sausage', 'Pizza', 'Away'],
    order: [1, 2, 3, 4, 5, 6, 7],
    dir: 'up',
    hint: 'Von unten nach oben: Schicht 1 → 7',
  },
};

/** Anfangsbuchstabe hervorgehoben (fett + Teilfarbe) */
function Initial({ text }: { text: string }) {
  return (
    <>
      <span className="font-bold text-part-ink">{text[0]}</span>
      {text.slice(1)}
    </>
  );
}

function Mnemonic({ focus }: { focus: boolean }) {
  const [lang, setLang] = useState<Lang>('de');
  const [hidden, setHidden] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const langs: Lang[] = focus ? ['de', 'en'] : [lang];
  const total = langs.length * LAYERS.length;

  return (
    <div>
      {!focus && (
        <div className="mb-4">
          <Segmented
            size="sm"
            label="Sprache der Eselsbrücke"
            value={lang}
            onChange={(v) => {
              setLang(v);
              setRevealed(new Set());
            }}
            options={[
              { value: 'de', label: 'Deutsch · 7 → 1' },
              { value: 'en', label: 'Englisch · 1 → 7' },
            ]}
          />
        </div>
      )}

      <div className={cn('grid gap-6', focus && '@2xl:grid-cols-2')}>
        {langs.map((l) => (
          <MnemonicStack
            key={l}
            lang={l}
            split={!focus}
            hidden={hidden}
            revealed={revealed}
            animate={!focus}
            onReveal={(k) =>
              setRevealed((prev) => {
                const next = new Set(prev);
                if (next.has(k)) next.delete(k);
                else next.add(k);
                return next;
              })
            }
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-fg-muted" aria-live="polite">
          {hidden
            ? `Sag zu jedem Wort die Schicht – dann antippen und prüfen (${revealed.size} von ${total} aufgedeckt).`
            : 'Tipp: Die Schichten bleiben gleich (7 oben, 1 unten) – nur die Leserichtung wechselt.'}
        </span>
        <Button
          variant="secondary"
          size="sm"
          icon={hidden ? Eye : EyeOff}
          onClick={() => {
            setHidden((h) => !h);
            setRevealed(new Set());
          }}
        >
          {hidden ? 'Aufdecken' : 'Verdecken & testen'}
        </Button>
      </div>
    </div>
  );
}

function MnemonicStack({
  lang,
  split,
  hidden,
  revealed,
  animate,
  onReveal,
}: {
  lang: Lang;
  /** Breite Fläche: Merksatz links, Stapel rechts */
  split: boolean;
  hidden: boolean;
  revealed: Set<string>;
  animate: boolean;
  onReveal: (key: string) => void;
}) {
  const m = MNEMONICS[lang];
  const Arrow = m.dir === 'down' ? ArrowDown : ArrowUp;

  return (
    <div
      className={cn(
        split && '@2xl:grid @2xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @2xl:items-center @2xl:gap-8',
      )}
    >
      <div>
        <div className={labelCls}>{m.name}</div>
        <p
          className={cn(
            'mt-1 text-lg leading-snug font-medium @md:text-xl',
            split ? '@2xl:text-2xl' : '@2xl:min-h-[3.5rem]',
          )}
          lang={lang === 'en' ? 'en' : undefined}
        >
          {m.words.map((w, i) => (
            <span key={w}>
              {i > 0 && ' '}
              <Initial text={w} />
            </span>
          ))}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-fg-muted">
          <Arrow className="size-4 shrink-0 text-part" aria-hidden />
          {m.hint}
        </p>
      </div>

      <div className={cn('mt-3 flex gap-2', split && '@2xl:mt-0')}>
        {/* Leserichtung als Pfeil neben dem Stapel */}
        <div className="flex w-4 shrink-0 flex-col items-center py-1" aria-hidden>
          {m.dir === 'up' && <ArrowUp className="size-4 text-part" />}
          <div className="w-0.5 flex-1 rounded-full bg-part/35" />
          {m.dir === 'down' && <ArrowDown className="size-4 text-part" />}
        </div>
        <ul className="min-w-0 flex-1 space-y-1.5">
          {LAYERS.map((layer) => {
            const word = m.words[m.order.indexOf(layer.n)];
            const main = lang === 'de' ? layer.short : layer.enShort;
            const sub = lang === 'de' ? layer.enShort : layer.short;
            const key = `${lang}-${layer.n}`;
            const isHidden = hidden && !revealed.has(key);
            const content: ReactNode = (
              <>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-sm font-bold text-fg-muted">
                  {layer.n}
                </span>
                <span
                  className="w-[5.75rem] shrink-0 truncate text-sm font-medium @md:w-28 @md:text-[15px]"
                  lang={lang === 'en' ? 'en' : undefined}
                >
                  <Initial text={word} />
                </span>
                <ArrowRight className="hidden size-3.5 shrink-0 text-fg-subtle @sm:block" aria-hidden />
                <span className="relative min-w-0 flex-1 leading-tight">
                  <span
                    className={cn('block transition-[filter] duration-300', isHidden && 'blur-sm select-none')}
                    aria-hidden={isHidden}
                  >
                    <span className="block text-sm font-semibold">
                      <Initial text={main} />
                    </span>
                    <span className="block text-[11px] text-fg-muted">{sub}</span>
                  </span>
                  {isHidden && <span className="sr-only">verdeckt</span>}
                </span>
              </>
            );
            const rowCls =
              'flex w-full items-center gap-2 rounded-xl border border-border bg-surface px-2 py-1.5 text-left shadow-card';
            return (
              <motion.li
                key={key}
                initial={animate ? { opacity: 0, y: m.dir === 'down' ? -6 : 6 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: animate ? m.order.indexOf(layer.n) * 0.06 : 0 }}
              >
                {hidden ? (
                  <button
                    type="button"
                    onClick={() => onReveal(key)}
                    aria-pressed={!isHidden}
                    aria-label={
                      isHidden
                        ? `Schicht ${layer.n} aufdecken (${word})`
                        : `Schicht ${layer.n}: ${main} – antippen zum Verdecken`
                    }
                    className={cn(rowCls, 'transition-colors hover:border-part/50')}
                  >
                    {content}
                  </button>
                ) : (
                  <div className={rowCls}>{content}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- Kapselung ---------------- */

interface EncStep {
  layer: string;
  name: string;
  pdu: string;
  text: string;
}

const ENC: EncStep[] = [
  {
    layer: '7–5',
    name: 'Anwendung bis Sitzung',
    pdu: 'Daten',
    text: 'Die Anwendung erzeugt die Daten, z. B. eine Anfrage an einen Webserver. Die Schichten 7 bis 5 bereiten sie auf.',
  },
  {
    layer: '4',
    name: 'Transport',
    pdu: 'Segment',
    text: 'Die Transportschicht setzt den TCP-Header davor – mit Quell- und Zielport. Daten + TCP-Header = Segment (bei UDP: Datagramm).',
  },
  {
    layer: '3',
    name: 'Vermittlung',
    pdu: 'Paket',
    text: 'Die Vermittlungsschicht setzt den IP-Header davor – mit Quell- und Ziel-IP-Adresse. Jetzt heißt die Einheit Paket.',
  },
  {
    layer: '2',
    name: 'Sicherung',
    pdu: 'Frame',
    text: 'Die Sicherungsschicht setzt den Ethernet-Header mit den MAC-Adressen davor und hängt einen Trailer mit Prüfsumme (FCS) an. Das ist der Frame (Rahmen).',
  },
  {
    layer: '1',
    name: 'Bitübertragung',
    pdu: 'Bits',
    text: 'Die Bitübertragungsschicht sendet den Frame als Bits über das Medium – als elektrisches, optisches oder Funksignal.',
  },
];

/** „HTTP /“ als ASCII – nur zur Deko */
const BITS = '01001000 01010100 01010100 01010000 00100000 00101111 01101001 01101110';

const ENC_GRID =
  'grid grid-cols-[2.75rem_repeat(3,minmax(0,1fr))_minmax(0,1.5fr)_minmax(0,0.8fr)] gap-1 @lg:grid-cols-[3.5rem_repeat(3,minmax(0,1fr))_minmax(0,1.5fr)_minmax(0,0.8fr)_4.75rem] @lg:gap-1.5';

function EncRow({ i }: { i: number }) {
  const s = ENC[i];
  const cell =
    'row-start-1 flex h-9 min-w-0 items-center justify-center rounded-md px-1 text-[11px] font-semibold whitespace-nowrap @lg:text-xs';
  /** Header, der in dieser Zeile neu dazukommt, ist kräftig – ältere sind hell */
  const hdr = (born: number) => (born === i ? 'bg-part text-white dark:text-[#0c0e13]' : 'bg-part-soft text-part-ink');
  const parts: string[] = [];
  if (i >= 3) parts.push('Ethernet-Header');
  if (i >= 2) parts.push('IP-Header');
  if (i >= 1) parts.push('TCP-Header');
  parts.push('Daten');
  if (i >= 3) parts.push('Trailer (FCS)');

  return (
    <div className={ENC_GRID}>
      <span className="sr-only">
        Schicht {s.layer}: {i === 4 ? 'der ganze Frame als Bitfolge' : parts.join(' + ')} = {s.pdu}
      </span>
      <div className="col-start-1 row-start-1 flex flex-col items-center justify-center leading-none" aria-hidden>
        <span className="text-[13px] font-bold">{s.layer}</span>
        <span className="mt-0.5 text-[10px] text-fg-muted @lg:hidden">{s.pdu}</span>
      </div>
      {i === 4 ? (
        <div
          className="col-span-5 col-start-2 row-start-1 flex h-9 min-w-0 items-center rounded-md border border-dashed border-border-strong bg-surface-2 px-2 text-[11px] whitespace-nowrap @lg:text-xs"
          aria-hidden
        >
          <span className="block min-w-0 overflow-hidden font-mono font-medium tracking-wider text-fg-muted [mask-image:linear-gradient(to_right,#000_70%,transparent)]">
            {BITS}
          </span>
        </div>
      ) : (
        <>
          {i >= 3 && (
            <div className={cn(cell, 'col-start-2', hdr(3))} aria-hidden>
              Eth<span className="hidden @xl:inline">-Header</span>
            </div>
          )}
          {i >= 2 && (
            <div className={cn(cell, 'col-start-3', hdr(2))} aria-hidden>
              IP<span className="hidden @xl:inline">-Header</span>
            </div>
          )}
          {i >= 1 && (
            <div className={cn(cell, 'col-start-4', hdr(1))} aria-hidden>
              TCP<span className="hidden @xl:inline">-Header</span>
            </div>
          )}
          <div className={cn(cell, 'col-start-5 border border-border-strong bg-surface-2 text-fg')} aria-hidden>
            Daten
          </div>
          {i >= 3 && (
            <div className={cn(cell, 'col-start-6', hdr(3))} aria-hidden>
              FCS
            </div>
          )}
        </>
      )}
      <div className="col-start-7 row-start-1 hidden items-center gap-1 text-sm font-semibold @lg:flex" aria-hidden>
        <span className="text-fg-subtle">=</span> {s.pdu}
      </div>
    </div>
  );
}

function Encapsulation({ focus }: { focus: boolean }) {
  const last = ENC.length - 1;
  const [step, setStep] = useState(focus ? last : 0);
  const done = step >= last;
  const s = ENC[step];

  return (
    <div>
      <div className={cn(ENC_GRID, 'mb-1.5 text-[11px] font-medium text-fg-subtle')}>
        <span className="col-start-1 row-start-1 text-center">Schicht</span>
        <span className="col-span-5 col-start-2 row-start-1 inline-flex items-center gap-1">
          <ArrowDown className="size-3.5 text-part" aria-hidden />
          Sender: von Schicht 7 nach 1
        </span>
        <span className="col-start-7 row-start-1 hidden @lg:block">Einheit</span>
      </div>

      <ol className="space-y-1.5" aria-label="Kapselung beim Senden">
        {ENC.slice(0, step + 1).map((_, i) => (
          <motion.li
            key={i}
            initial={focus ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <EncRow i={i} />
          </motion.li>
        ))}
      </ol>

      <p className="mt-3 text-xs leading-relaxed text-fg-muted">
        <strong className="font-semibold text-fg">Eth</strong> = Ethernet-Header (MAC-Adressen) ·{' '}
        <strong className="font-semibold text-fg">IP</strong> = IP-Header (IP-Adressen) ·{' '}
        <strong className="font-semibold text-fg">TCP</strong> = TCP-Header (Ports) ·{' '}
        <strong className="font-semibold text-fg">FCS</strong> = Prüfsumme im Trailer
      </p>

      {done ? (
        <div className="mt-4">
          <ol className="space-y-2.5 text-sm">
            {ENC.map((e, i) => (
              <li key={e.layer} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-part-soft text-xs font-bold text-part-ink">
                  {i + 1}
                </span>
                <span>
                  <strong className="font-semibold">
                    Schicht {e.layer} · {e.pdu}:
                  </strong>{' '}
                  {e.text}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex gap-3 rounded-xl border border-border bg-surface-2 p-3.5 text-sm">
            <ArrowUp className="mt-0.5 size-4 shrink-0 text-part" aria-hidden />
            <p>
              <strong className="font-semibold">Beim Empfänger</strong> läuft alles rückwärts – von Schicht 1 bis 7.
              Jede Schicht liest ihren Header und nimmt ihn wieder ab. Das heißt{' '}
              <strong className="font-semibold">Entkapselung</strong>.
            </p>
          </div>
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-4 rounded-xl bg-surface-2 p-4"
            aria-live="polite"
          >
            <div className={labelCls}>
              Schritt {step + 1} · Schicht {s.layer} ({s.name})
            </div>
            <p className="mt-1 text-sm">{s.text}</p>
          </motion.div>
        </AnimatePresence>
      )}

      {!focus && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-fg-muted">
            {done ? 'Fertig verpackt – bereit zum Senden.' : `Schritt ${step + 1} von ${ENC.length}`}
          </span>
          <div className="flex gap-2">
            {done ? (
              <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => setStep(0)}>
                Von vorn
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => setStep(last)}>
                  Alles zeigen
                </Button>
                <Button
                  variant="part"
                  size="sm"
                  iconRight={ArrowRight}
                  onClick={() => setStep((v) => Math.min(last, v + 1))}
                >
                  Nächster Schritt
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
