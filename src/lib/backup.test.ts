import { describe, expect, it } from 'vitest';
import { buildBackup, parseBackup, summarizeBackup } from './backup';
import { defaultConfig } from './planner';
import type { ProgressData } from '@/stores/progress';

const progress: ProgressData = {
  lessons: { 'netz-osi': { seen: 5, total: 5, completedAt: '2026-12-01T10:00:00.000Z' }, 'netz-ip': { seen: 2, total: 6 } },
  decks: { 'netz-osi': { sessions: 2, completedAt: '2026-12-02T10:00:00.000Z' } },
  cards: { 'netz-osi/k1': { box: 2, due: '2026-12-05', reviews: 3, lapses: 1 } },
  quizzes: { 'netz-osi': { best: 90, last: 90, attempts: 1, lastAt: '2026-12-02T11:00:00.000Z', passedAt: '2026-12-02T11:00:00.000Z' } },
  mistakes: { 'netz-osi/f2': { count: 1, lastAt: '2026-12-02T11:00:00.000Z', streak: 0 } },
  activity: { '2026-12-01': { minutes: 25, units: 1, cards: 0, questions: 0 } },
  exams: [{ id: 'a', examId: 'probe-1', date: '2026-12-03', points: 70, max: 100, perTask: [20, 15, 20, 15], durationSec: 4800 }],
  archive: [],
  trainers: { subnetting: { best: 80, sessions: 2, lastAt: '2026-12-03T09:00:00.000Z' } },
  kann: { 'ziel:osi-modell:1abc': '2026-12-03T09:30:00.000Z', 'liste:lf5-lj1:p01': '2026-12-04T09:30:00.000Z' },
  last: { href: '/lernen/teil-2', title: 'OSI-Modell', at: '2026-12-03T09:00:00.000Z' },
};

const settings = { theme: 'dark', learnMode: 'fokus', motion: 'auto', showPlaceholderHints: false, examDate: '2027-02-24' } as const;

describe('Sicherung', () => {
  it('übersteht den Weg Export → Import unverändert', () => {
    const plan = defaultConfig('2026-12-12');
    const b = buildBackup(progress, settings, plan, new Date('2026-12-12T08:00:00.000Z'));
    const r = parseBackup(JSON.stringify(b));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.backup.progress).toEqual(progress);
    expect(r.backup.settings).toEqual(settings);
    expect(r.backup.plan).toEqual(plan);
    expect(r.backup.exportedAt).toBe('2026-12-12T08:00:00.000Z');
    expect(summarizeBackup(r.backup)).toEqual({ lessons: 1, decks: 1, quizzes: 1, cards: 1, exams: 1, days: 1, kann: 2, hasPlan: true });
  });

  it('lehnt fremde, kaputte und neuere Dateien ab', () => {
    expect(parseBackup('kein json')).toEqual({ ok: false, reason: 'json' });
    expect(parseBackup('{"foo":1}')).toEqual({ ok: false, reason: 'format' });
    expect(parseBackup('[1,2]')).toEqual({ ok: false, reason: 'format' });
    expect(parseBackup('{"app":"ap1-lernportal","version":2,"progress":{}}')).toEqual({ ok: false, reason: 'neuer' });
  });

  it('verwirft unbekannte Felder und kaputte Einträge', () => {
    const r = parseBackup(
      JSON.stringify({
        app: 'ap1-lernportal',
        version: 1,
        exportedAt: 'gestern',
        progress: {
          lessons: { ok: { seen: 1, total: 3 }, kaputt: { seen: 'x' }, auchKaputt: 5 },
          cards: { a: { box: 1, due: 'morgen', reviews: 0, lapses: 0 } },
          activity: { 'kein-datum': { minutes: 1, units: 0, cards: 0, questions: 0 } },
          exams: [{ id: 'x' }, 'quatsch'],
          kann: { 'ziel:a:1': '2026-12-01T10:00:00.000Z', 'ziel:b:2': 5, fremd: 'x', 'liste:x:y': { a: 1 } },
          markSlide: 'überschreibt keine Funktion',
          last: { href: 'https://example.com', title: 'x', at: 'y' },
        },
        settings: { theme: 'neon', learnMode: 'fokus', examDate: '24.02.2027' },
        plan: { version: 1, start: '2026-12-12', weekPattern: ['arbeit'], learnDays: [], tempo: 'ausgewogen' },
      }),
    );
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const p = r.backup.progress;
    expect(Object.keys(p.lessons)).toEqual(['ok']);
    expect(p.cards).toEqual({});
    expect(p.activity).toEqual({});
    expect(p.exams).toEqual([]);
    expect(p.kann).toEqual({ 'ziel:a:1': '2026-12-01T10:00:00.000Z' });
    expect(p.last).toBeUndefined();
    expect('markSlide' in p).toBe(false);
    expect(r.backup.settings).toEqual({ learnMode: 'fokus' });
    expect(r.backup.plan).toBeNull();
    expect(r.backup.exportedAt).toBe('');
  });

  it('übernimmt nur gültige Teile eines Lernplans', () => {
    const plan = {
      ...defaultConfig('2026-12-12'),
      periods: [
        { id: 'p1', type: 'aus', from: '2026-12-21', to: '2027-01-03', label: 'Urlaub' },
        { id: 'p2', type: 'party', from: '2026-12-21', to: '2026-12-22' },
        { id: 'p3', type: 'schule', from: '2027-01-10', to: '2027-01-05' },
      ],
      customMinutes: { arbeit: 40, aus: 99, schule: -5 },
      overrides: { '2026-12-24': 'aus', heute: 'frei', '2026-12-25': 'urlaub' },
      endspurtDays: 400,
    };
    const r = parseBackup(JSON.stringify({ app: 'ap1-lernportal', version: 1, progress: {}, plan }));
    expect(r.ok).toBe(true);
    if (!r.ok || !r.backup.plan) throw new Error('Plan fehlt');
    expect(r.backup.plan.periods.map((p) => p.id)).toEqual(['p1']);
    expect(r.backup.plan.customMinutes).toEqual({ arbeit: 40 });
    expect(r.backup.plan.overrides).toEqual({ '2026-12-24': 'aus' });
    expect(r.backup.plan.endspurtDays).toBe(10);
  });
});
