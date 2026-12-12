import { describe, expect, it } from 'vitest';
import { parseNumber, scoreAnswer } from './quiz';

describe('Quiz-Bewertung', () => {
  it('liest deutsche und englische Zahlen', () => {
    expect(parseNumber('6,22')).toBeCloseTo(6.22);
    expect(parseNumber('6.220.800')).toBe(6220800);
    expect(parseNumber('1.024')).toBe(1024);
    expect(parseNumber('6.22')).toBeCloseTo(6.22);
    expect(parseNumber('1 024')).toBe(1024);
    expect(Number.isNaN(parseNumber(''))).toBe(true);
  });

  it('bewertet Zahlen mit Toleranz', () => {
    const q = { id: 'q', type: 'zahl' as const, prompt: 'x', answer: 5.93, tolerance: 0.01 };
    expect(scoreAnswer(q, { type: 'zahl', value: 5.94 })).toBe(1);
    expect(scoreAnswer(q, { type: 'zahl', value: 5.95 })).toBe(0);
  });

  it('vergibt Teilpunkte bei Zuordnungen', () => {
    const q = {
      id: 'q',
      type: 'zuordnung' as const,
      prompt: 'x',
      pairs: [
        { left: 'A', right: '1' },
        { left: 'B', right: '2' },
      ],
    };
    expect(scoreAnswer(q, { type: 'zuordnung', value: { A: '1', B: '1' } })).toBe(0.5);
  });

  it('verlangt bei Mehrfachauswahl exakt die richtigen Optionen', () => {
    const q = { id: 'q', type: 'multi' as const, prompt: 'x', options: ['a', 'b', 'c'], answer: [0, 2] };
    expect(scoreAnswer(q, { type: 'multi', value: [2, 0] })).toBe(1);
    expect(scoreAnswer(q, { type: 'multi', value: [0] })).toBe(0);
  });
});
