import type { Question } from '@/content/types';

/** Antwortformate je Fragetyp */
export type Answer =
  | { type: 'single'; value: number }
  | { type: 'multi'; value: number[] }
  | { type: 'wahr-falsch'; value: boolean }
  | { type: 'zahl'; value: number }
  | { type: 'reihenfolge'; value: string[] }
  | { type: 'zuordnung'; value: Record<string, string> }
  | { type: 'freitext'; value: string; self: 'richtig' | 'teilweise' | 'falsch' };

/** Bewertet eine Antwort mit 0 … 1 Punkten. */
export function scoreAnswer(q: Question, a: Answer): number {
  switch (q.type) {
    case 'single':
      return a.type === 'single' && a.value === q.answer ? 1 : 0;
    case 'wahr-falsch':
      return a.type === 'wahr-falsch' && a.value === q.answer ? 1 : 0;
    case 'multi': {
      if (a.type !== 'multi') return 0;
      const want = [...q.answer].sort().join(',');
      const got = [...a.value].sort().join(',');
      return want === got ? 1 : 0;
    }
    case 'zahl': {
      if (a.type !== 'zahl' || !Number.isFinite(a.value)) return 0;
      const tol = q.tolerance ?? 0;
      return Math.abs(a.value - q.answer) <= tol + 1e-9 ? 1 : 0;
    }
    case 'reihenfolge':
      return a.type === 'reihenfolge' && a.value.join('\u0000') === q.items.join('\u0000') ? 1 : 0;
    case 'zuordnung': {
      if (a.type !== 'zuordnung') return 0;
      const correct = q.pairs.filter((p) => a.value[p.left] === p.right).length;
      return correct / q.pairs.length;
    }
    case 'freitext':
      if (a.type !== 'freitext') return 0;
      return a.self === 'richtig' ? 1 : a.self === 'teilweise' ? 0.5 : 0;
  }
}

/** Liest Zahlen tolerant ein: "6,22", "6.220.800", "1 024" */
export function parseNumber(input: string): number {
  const s = input.trim().replace(/\s/g, '');
  if (!s) return Number.NaN;
  // Deutsches Format: Punkte als Tausendertrenner, Komma als Dezimaltrenner
  if (s.includes(',')) return Number(s.replace(/\./g, '').replace(',', '.'));
  // Nur Punkte: "6.220.800" (mehrere) = Tausender, "6.22" (einer) = Dezimal
  const dots = (s.match(/\./g) ?? []).length;
  if (dots > 1) return Number(s.replace(/\./g, ''));
  if (dots === 1 && /^\d{1,3}\.\d{3}$/.test(s)) return Number(s.replace('.', ''));
  return Number(s);
}

export function shuffle<T>(items: readonly T[], seed?: number): T[] {
  const arr = [...items];
  let s = seed ?? Math.floor(Math.random() * 2 ** 31);
  const rand = () => {
    s = (s * 1103515245 + 12345) % 2 ** 31;
    return s / 2 ** 31;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
