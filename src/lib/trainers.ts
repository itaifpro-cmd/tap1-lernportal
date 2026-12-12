/**
 * Rechentrainer – erzeugen unbegrenzt Übungsaufgaben im Stil der AP1.
 * Jede Aufgabe bringt ihren Rechenweg mit (worked example), damit Fehler sofort verständlich werden.
 *
 * Kein Platzhalter: Die Aufgaben werden berechnet, nicht aus Inhaltsdateien geladen.
 * Neue Aufgabentypen: Generator-Funktion schreiben und in TRAINERS eintragen.
 */

export type TrainerId = 'zahlensysteme' | 'subnetting' | 'speicher';

export interface TrainerTask {
  /** Kurzer Aufgabentyp, z. B. „Dezimal → Binär“ */
  kind: string;
  prompt: string;
  /** Erwartete Antwort in der Schreibweise, die angezeigt wird */
  answer: string;
  unit?: string;
  /** Eingabehilfe für mobile Tastaturen */
  inputMode: 'numeric' | 'decimal' | 'text';
  placeholder?: string;
  hint?: string;
  /** Rechenweg Schritt für Schritt */
  steps: string[];
  check: (input: string) => boolean;
}

export interface TrainerInfo {
  id: TrainerId;
  title: string;
  description: string;
  /** Unterthemen-IDs, zu denen der Trainer passt (für Verlinkung) */
  topics: string[];
  generate: (rng: () => number) => TrainerTask;
}

/* ---------- Zufall ---------- */

/** Deterministischer Zufallsgenerator (mulberry32) – gleiche Saat, gleiche Aufgaben */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (rng: () => number, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const pick = <T>(rng: () => number, list: readonly T[]): T => list[Math.floor(rng() * list.length)];

/* ---------- Eingaben normalisieren ---------- */

/** "1010 1100", "0b10101100", "1010_1100" → "10101100" (führende Nullen egal) */
export function normBinary(s: string): string | null {
  const t = s.trim().toLowerCase().replace(/^0b/, '').replace(/[\s_.]/g, '');
  if (!/^[01]+$/.test(t)) return null;
  return t.replace(/^0+(?=.)/, '');
}

/** "0xAF", "af", "AF h", "AFh" → "AF" */
export function normHex(s: string): string | null {
  const t = s.trim().toUpperCase().replace(/^0X/, '').replace(/H$/, '').replace(/[\s_]/g, '');
  if (!/^[0-9A-F]+$/.test(t)) return null;
  return t.replace(/^0+(?=.)/, '');
}

/** Deutsche und englische Schreibweise: "1.024", "1024", "2,5", "2.5" */
export function parseDe(s: string): number | null {
  let t = s.trim().replace(/\s/g, '');
  if (!t) return null;
  // Tausenderpunkte (1.024.000) entfernen, Komma als Dezimaltrennzeichen
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function normIp(s: string): string | null {
  const parts = s.trim().split('.');
  if (parts.length !== 4) return null;
  const nums = parts.map((p) => (/^\d{1,3}$/.test(p) ? Number(p) : NaN));
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return nums.join('.');
}

const de = (n: number, digits = 2) => n.toLocaleString('de-DE', { maximumFractionDigits: digits });
const group4 = (bin: string) => bin.padStart(Math.ceil(bin.length / 4) * 4, '0').replace(/(.{4})(?=.)/g, '$1 ');

/* ---------- Zahlensysteme ---------- */

function decToBinSteps(n: number): string[] {
  const steps: string[] = [];
  let rest = n;
  const bits: string[] = [];
  for (let p = 7; p >= 0; p--) {
    const v = 2 ** p;
    if (rest >= v) {
      steps.push(`${rest} ≥ ${v} → Bit ${p} = 1, Rest ${rest} − ${v} = ${rest - v}`);
      rest -= v;
      bits.push('1');
    } else {
      steps.push(`${rest} < ${v} → Bit ${p} = 0`);
      bits.push('0');
    }
  }
  steps.push(`Ergebnis: ${group4(bits.join(''))}`);
  return steps;
}

function binToDecSteps(bin: string): string[] {
  const padded = bin.padStart(8, '0');
  const parts: string[] = [];
  padded.split('').forEach((b, i) => {
    if (b === '1') parts.push(String(2 ** (7 - i)));
  });
  const sum = parts.reduce((a, b) => a + Number(b), 0);
  return [
    'Stellenwerte von rechts: 1, 2, 4, 8, 16, 32, 64, 128',
    `Alle Stellen mit 1 addieren: ${parts.join(' + ') || '0'}`,
    `Ergebnis: ${sum}`,
  ];
}

function decToHexSteps(n: number): string[] {
  const hi = Math.floor(n / 16);
  const lo = n % 16;
  const h = (x: number) => x.toString(16).toUpperCase();
  return [
    `${n} : 16 = ${hi} Rest ${lo}`,
    `Erste Stelle: ${hi} → ${h(hi)}, zweite Stelle: ${lo} → ${h(lo)}`,
    'Merke: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15',
    `Ergebnis: ${h(n)}`,
  ];
}

function zahlensysteme(rng: () => number): TrainerTask {
  const n = int(rng, 5, 255);
  const bin = n.toString(2);
  const hex = n.toString(16).toUpperCase();
  const mode = pick(rng, ['dec-bin', 'bin-dec', 'dec-hex', 'hex-dec', 'bin-hex'] as const);
  switch (mode) {
    case 'dec-bin':
      return {
        kind: 'Dezimal → Binär',
        prompt: `Wandle die Dezimalzahl **${n}** in eine 8-Bit-Binärzahl um.`,
        answer: group4(bin.padStart(8, '0')),
        inputMode: 'numeric',
        placeholder: 'z. B. 1010 1100',
        hint: 'Prüfe von 128 abwärts, welche Stellenwerte hineinpassen.',
        steps: decToBinSteps(n),
        check: (s) => normBinary(s) === bin,
      };
    case 'bin-dec':
      return {
        kind: 'Binär → Dezimal',
        prompt: `Welche Dezimalzahl ist **${group4(bin.padStart(8, '0'))}**₂?`,
        answer: String(n),
        inputMode: 'numeric',
        hint: 'Addiere die Stellenwerte aller Einsen.',
        steps: binToDecSteps(bin),
        check: (s) => parseDe(s) === n,
      };
    case 'dec-hex':
      return {
        kind: 'Dezimal → Hex',
        prompt: `Wandle **${n}** in eine Hexadezimalzahl um.`,
        answer: hex,
        inputMode: 'text',
        placeholder: 'z. B. AF',
        hint: 'Teile durch 16: Ergebnis = erste Stelle, Rest = zweite Stelle.',
        steps: decToHexSteps(n),
        check: (s) => normHex(s) === hex,
      };
    case 'hex-dec': {
      const hi = Math.floor(n / 16);
      const lo = n % 16;
      return {
        kind: 'Hex → Dezimal',
        prompt: `Welche Dezimalzahl ist **${hex}**₁₆?`,
        answer: String(n),
        inputMode: 'numeric',
        hint: 'Erste Stelle mal 16, zweite Stelle dazu.',
        steps: [
          hex.length > 1 ? `${hex[0]} = ${hi}, ${hex[1]} = ${lo}` : `${hex} = ${lo}`,
          `${hi} · 16 + ${lo} = ${hi * 16} + ${lo}`,
          `Ergebnis: ${n}`,
        ],
        check: (s) => parseDe(s) === n,
      };
    }
    case 'bin-hex': {
      const padded = bin.padStart(8, '0');
      const nibbles = [padded.slice(0, 4), padded.slice(4)];
      return {
        kind: 'Binär → Hex',
        prompt: `Wandle **${group4(padded)}**₂ in eine Hexadezimalzahl um.`,
        answer: hex,
        inputMode: 'text',
        placeholder: 'z. B. 3C',
        hint: 'Je 4 Bit ergeben genau eine Hex-Ziffer.',
        steps: [
          `In Vierergruppen teilen: ${nibbles.join(' | ')}`,
          ...nibbles.map((nb) => `${nb} = ${parseInt(nb, 2)} → ${parseInt(nb, 2).toString(16).toUpperCase()}`),
          `Ergebnis: ${hex.padStart(2, '0')}`,
        ],
        check: (s) => normHex(s) === hex,
      };
    }
  }
}

/* ---------- Subnetting ---------- */

const ipToInt = (ip: string) => ip.split('.').reduce((a, o) => ((a << 8) | Number(o)) >>> 0, 0);
const intToIp = (n: number) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');

export function subnetFacts(ip: string, prefix: number) {
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const addr = ipToInt(ip);
  const network = (addr & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const hostBits = 32 - prefix;
  return {
    mask: intToIp(mask),
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    first: intToIp(network + 1),
    last: intToIp(broadcast - 1),
    hosts: hostBits >= 2 ? 2 ** hostBits - 2 : 0,
    hostBits,
    block: 2 ** (hostBits % 8 === 0 ? 8 : hostBits % 8),
  };
}

function subnetting(rng: () => number): TrainerTask {
  const prefix = int(rng, 20, 30);
  const first = pick(rng, [10, 172, 192] as const);
  const ip =
    first === 10
      ? `10.${int(rng, 0, 255)}.${int(rng, 0, 255)}.${int(rng, 1, 254)}`
      : first === 172
        ? `172.${int(rng, 16, 31)}.${int(rng, 0, 255)}.${int(rng, 1, 254)}`
        : `192.168.${int(rng, 0, 255)}.${int(rng, 1, 254)}`;
  const f = subnetFacts(ip, prefix);
  // Oktett, in dem sich Netz- und Hostteil treffen (0-basiert); bei /24 das 4. Oktett mit Maske 0
  const octet = Math.min(3, prefix % 8 === 0 ? prefix / 8 : Math.floor(prefix / 8));
  const maskOctet = Number(f.mask.split('.')[octet]);
  const ipOctet = Number(ip.split('.')[octet]);
  const base = [
    `Präfix /${prefix} → ${prefix} Netzbits, ${f.hostBits} Hostbits`,
    `Subnetzmaske: ${f.mask} (im ${octet + 1}. Oktett ${maskOctet} = ${group4(maskOctet.toString(2).padStart(8, '0'))})`,
    `Blockgröße im ${octet + 1}. Oktett: 256 − ${maskOctet} = ${256 - maskOctet}`,
    `${ipOctet} liegt im Block ab ${Math.floor(ipOctet / (256 - maskOctet)) * (256 - maskOctet)} → Netzadresse ${f.network}`,
  ];
  const mode = pick(rng, ['netz', 'broadcast', 'hosts', 'maske', 'erster', 'letzter'] as const);
  const ipCheck = (want: string) => (s: string) => normIp(s) === want;
  switch (mode) {
    case 'netz':
      return {
        kind: 'Netzadresse',
        prompt: `Wie lautet die **Netzadresse** von \`${ip}/${prefix}\`?`,
        answer: f.network,
        inputMode: 'decimal',
        placeholder: 'z. B. 192.168.1.0',
        hint: 'Alle Hostbits auf 0 setzen (IP UND Maske).',
        steps: base,
        check: ipCheck(f.network),
      };
    case 'broadcast':
      return {
        kind: 'Broadcast',
        prompt: `Wie lautet die **Broadcastadresse** von \`${ip}/${prefix}\`?`,
        answer: f.broadcast,
        inputMode: 'decimal',
        hint: 'Alle Hostbits auf 1 setzen – oder: nächste Netzadresse minus 1.',
        steps: [...base, `Broadcast = Netzadresse + Blockgröße − 1 → ${f.broadcast}`],
        check: ipCheck(f.broadcast),
      };
    case 'hosts':
      return {
        kind: 'Anzahl Hosts',
        prompt: `Wie viele Hosts kann ein Netz mit dem Präfix **/${prefix}** maximal adressieren?`,
        answer: String(f.hosts),
        inputMode: 'numeric',
        hint: '2 hoch Hostbits, minus Netz- und Broadcastadresse.',
        steps: [
          `32 − ${prefix} = ${f.hostBits} Hostbits`,
          `2^${f.hostBits} = ${de(2 ** f.hostBits, 0)} Adressen`,
          `Minus Netz- und Broadcastadresse: ${de(2 ** f.hostBits, 0)} − 2 = ${de(f.hosts, 0)}`,
        ],
        check: (s) => parseDe(s) === f.hosts,
      };
    case 'maske':
      return {
        kind: 'Subnetzmaske',
        prompt: `Wie lautet die **Subnetzmaske** zum Präfix **/${prefix}** in Punktschreibweise?`,
        answer: f.mask,
        inputMode: 'decimal',
        hint: 'Volle Oktette = 255; im angebrochenen Oktett die Netzbits von links addieren.',
        steps: [
          `${prefix} Einsen von links: ${Math.floor(prefix / 8)} volle Oktette = 255`,
          `Rest: ${prefix % 8} Bit im nächsten Oktett → ${group4(maskOctet.toString(2).padStart(8, '0'))} = ${maskOctet}`,
          `Ergebnis: ${f.mask}`,
        ],
        check: ipCheck(f.mask),
      };
    case 'erster':
      return {
        kind: 'Erster Host',
        prompt: `Welche ist die **erste nutzbare Hostadresse** in \`${ip}/${prefix}\`?`,
        answer: f.first,
        inputMode: 'decimal',
        hint: 'Netzadresse + 1.',
        steps: [...base, `Erster Host = Netzadresse + 1 → ${f.first}`],
        check: ipCheck(f.first),
      };
    case 'letzter':
      return {
        kind: 'Letzter Host',
        prompt: `Welche ist die **letzte nutzbare Hostadresse** in \`${ip}/${prefix}\`?`,
        answer: f.last,
        inputMode: 'decimal',
        hint: 'Broadcastadresse − 1.',
        steps: [...base, `Broadcast ${f.broadcast}`, `Letzter Host = Broadcast − 1 → ${f.last}`],
        check: ipCheck(f.last),
      };
  }
}

/* ---------- Speicher & Übertragung ---------- */

const near = (want: number, relTol = 0.01, absTol = 0.01) => (s: string) => {
  const v = parseDe(s);
  return v !== null && Math.abs(v - want) <= Math.max(absTol, Math.abs(want) * relTol);
};

function speicher(rng: () => number): TrainerTask {
  const mode = pick(rng, ['binaer', 'dezimal', 'bild', 'download', 'bit-byte'] as const);
  switch (mode) {
    case 'binaer': {
      const gib = pick(rng, [2, 4, 8, 16, 0.5, 1.5] as const);
      const mib = gib * 1024;
      return {
        kind: 'Binärpräfixe',
        prompt: `Wie viele **MiB** sind **${de(gib)} GiB**?`,
        answer: de(mib),
        unit: 'MiB',
        inputMode: 'decimal',
        hint: 'Binärpräfixe (Ki, Mi, Gi) rechnen mit 1024.',
        steps: [`1 GiB = 1024 MiB`, `${de(gib)} · 1024 = ${de(mib)} MiB`],
        check: near(mib, 0, 0.001),
      };
    }
    case 'dezimal': {
      const tb = pick(rng, [1, 2, 4, 0.5] as const);
      const gib = (tb * 1e12) / 1024 ** 3;
      return {
        kind: 'Herstellerangabe',
        prompt: `Eine Festplatte hat laut Hersteller **${de(tb)} TB**. Wie viele **GiB** zeigt das Betriebssystem an? (2 Nachkommastellen)`,
        answer: de(gib),
        unit: 'GiB',
        inputMode: 'decimal',
        hint: 'Hersteller rechnen dezimal (1 TB = 10¹² Byte), das Betriebssystem oft binär (1 GiB = 1024³ Byte).',
        steps: [
          `${de(tb)} TB = ${de(tb * 1e12, 0)} Byte`,
          `1 GiB = 1024³ Byte = 1.073.741.824 Byte`,
          `${de(tb * 1e12, 0)} : 1.073.741.824 ≈ ${de(gib)} GiB`,
        ],
        check: near(gib, 0.002, 0.01),
      };
    }
    case 'bild': {
      const [w, h] = pick(rng, [
        [1920, 1080],
        [1280, 720],
        [3840, 2160],
        [1024, 768],
        [2560, 1440],
      ] as const);
      const depth = pick(rng, [24, 32] as const);
      const bytes = (w * h * depth) / 8;
      const mib = bytes / 1024 ** 2;
      return {
        kind: 'Bildgröße',
        prompt: `Ein unkomprimiertes Bild hat **${w} × ${h} Pixel** bei **${depth} Bit Farbtiefe**. Wie groß ist es in **MiB**? (2 Nachkommastellen)`,
        answer: de(mib),
        unit: 'MiB',
        inputMode: 'decimal',
        hint: 'Pixel × Bit pro Pixel → Bit; durch 8 → Byte; zweimal durch 1024 → MiB.',
        steps: [
          `${w} · ${h} = ${de(w * h, 0)} Pixel`,
          `· ${depth} Bit = ${de(w * h * depth, 0)} Bit = ${de(bytes, 0)} Byte`,
          `${de(bytes, 0)} : 1024 : 1024 ≈ ${de(mib)} MiB`,
        ],
        check: near(mib, 0.005, 0.01),
      };
    }
    case 'download': {
      const gib = pick(rng, [1, 2, 4.5, 8, 0.5] as const);
      const mbit = pick(rng, [16, 50, 100, 250] as const);
      const bits = gib * 1024 ** 3 * 8;
      const sec = bits / (mbit * 1e6);
      const min = sec / 60;
      return {
        kind: 'Übertragungszeit',
        prompt: `Eine Datei mit **${de(gib)} GiB** wird mit **${mbit} Mbit/s** übertragen. Wie viele **Minuten** dauert das? (2 Nachkommastellen, ohne Overhead)`,
        answer: de(min),
        unit: 'Min.',
        inputMode: 'decimal',
        hint: 'Datenmenge in Bit umrechnen (GiB · 1024³ · 8), dann durch die Bitrate (Mbit/s · 10⁶) teilen.',
        steps: [
          `${de(gib)} GiB = ${de(gib * 1024 ** 3, 0)} Byte = ${de(bits, 0)} Bit`,
          `${mbit} Mbit/s = ${de(mbit * 1e6, 0)} Bit/s`,
          `${de(bits, 0)} : ${de(mbit * 1e6, 0)} ≈ ${de(sec)} s`,
          `${de(sec)} s : 60 ≈ ${de(min)} Min.`,
        ],
        check: near(min, 0.005, 0.01),
      };
    }
    case 'bit-byte': {
      const kib = pick(rng, [1, 2, 4, 8, 64] as const);
      const bit = kib * 1024 * 8;
      return {
        kind: 'Bit & Byte',
        prompt: `Wie viele **Bit** sind **${kib} KiB**?`,
        answer: de(bit, 0),
        unit: 'Bit',
        inputMode: 'numeric',
        hint: '1 KiB = 1024 Byte, 1 Byte = 8 Bit.',
        steps: [`${kib} KiB = ${de(kib * 1024, 0)} Byte`, `· 8 = ${de(bit, 0)} Bit`],
        check: (s) => parseDe(s) === bit,
      };
    }
  }
}

export const TRAINERS: TrainerInfo[] = [
  {
    id: 'zahlensysteme',
    title: 'Zahlensysteme',
    description: 'Binär, Dezimal und Hexadezimal hin und her – mit Rechenweg.',
    topics: ['zahlensysteme'],
    generate: zahlensysteme,
  },
  {
    id: 'subnetting',
    title: 'Subnetting',
    description: 'Netzadresse, Broadcast, Hosts und Masken aus IP und Präfix bestimmen.',
    topics: ['ipv4-subnetting'],
    generate: subnetting,
  },
  {
    id: 'speicher',
    title: 'Speicher & Übertragung',
    description: 'KiB vs. KB, Bildgrößen und Downloadzeiten – typische Rechenaufgaben.',
    topics: ['speichereinheiten', 'berechnungen'],
    generate: speicher,
  },
];

export const getTrainer = (id: string | undefined) => TRAINERS.find((t) => t.id === id);

/** Eine Runde mit n Aufgaben (ohne direkte Dopplungen) */
export function trainerRound(t: TrainerInfo, seed: number, n = 10): TrainerTask[] {
  const rng = seededRandom(seed);
  const out: TrainerTask[] = [];
  const seen = new Set<string>();
  let guard = 0;
  while (out.length < n && guard < n * 20) {
    guard++;
    const task = t.generate(rng);
    if (seen.has(task.prompt)) continue;
    seen.add(task.prompt);
    out.push(task);
  }
  return out;
}
