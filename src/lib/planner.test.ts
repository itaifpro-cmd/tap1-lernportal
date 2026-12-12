import { describe, expect, it } from 'vitest';
import {
  buildPlan,
  dayTypeFor,
  defaultConfig,
  interleave,
  mergeDaysToPeriods,
  planStatus,
  planSummary,
  type PlanConfig,
  type PlannerUnit,
} from './planner';

const TODAY = '2026-12-14'; // Montag

function units(parts = 3, topicsPerPart = 2, subsPerTopic = 2, available = true): PlannerUnit[] {
  const out: PlannerUnit[] = [];
  for (let p = 1; p <= parts; p++)
    for (let t = 1; t <= topicsPerPart; t++)
      for (let s = 1; s <= subsPerTopic; s++) {
        const sid = `p${p}t${t}s${s}`;
        out.push({ id: `${sid}:lektion`, subtopicId: sid, topicId: `p${p}t${t}`, partNumber: p, kind: 'lektion', minutes: 14, available });
        out.push({ id: `${sid}:karten`, subtopicId: sid, topicId: `p${p}t${t}`, partNumber: p, kind: 'karten', minutes: 8, available });
        out.push({ id: `${sid}:quiz`, subtopicId: sid, topicId: `p${p}t${t}`, partNumber: p, kind: 'quiz', minutes: 10, available });
      }
  return out;
}

describe('dayTypeFor', () => {
  const cfg: PlanConfig = {
    ...defaultConfig(TODAY),
    periods: [
      { id: 'a', type: 'schule', from: '2026-12-14', to: '2026-12-20' },
      { id: 'b', type: 'aus', from: '2026-12-21', to: '2027-01-03' },
      { id: 'c', type: 'lerntag', from: '2027-02-08', to: '2027-02-19' },
    ],
    overrides: { '2026-12-16': 'frei' },
  };
  it('Schulblock gilt nur Mo–Fr, Wochenende bleibt frei', () => {
    expect(dayTypeFor(cfg, '2026-12-14')).toBe('schule');
    expect(dayTypeFor(cfg, '2026-12-19')).toBe('frei'); // Samstag
  });
  it('Urlaub gilt jeden Tag', () => {
    expect(dayTypeFor(cfg, '2026-12-26')).toBe('aus');
  });
  it('Einzelne Ausnahmen gewinnen', () => {
    expect(dayTypeFor(cfg, '2026-12-16')).toBe('frei');
  });
  it('Lerntage nur werktags, Sonntag bleibt lernfrei', () => {
    expect(dayTypeFor(cfg, '2027-02-10')).toBe('lerntag');
    expect(dayTypeFor(cfg, '2027-02-14')).toBe('aus'); // Sonntag, kein Lerntag laut learnDays
  });
});

describe('interleave', () => {
  it('wechselt Themen der Teile im Reißverschluss', () => {
    const order = interleave(units()).map((u) => u.topicId);
    const topics = order.filter((t, i) => order.indexOf(t) === i);
    expect(topics).toEqual(['p1t1', 'p2t1', 'p3t1', 'p1t2', 'p2t2', 'p3t2']);
  });
});

describe('buildPlan', () => {
  const cfg = defaultConfig(TODAY);
  const plan = buildPlan(cfg, '2027-02-24', units(), TODAY);
  const placed = plan.days.flatMap((d) => d.items.flatMap((i) => (i.kind === 'unit' ? [{ d: d.date, u: i.unit }] : [])));

  it('plant alle Einheiten ein, wenn genug Zeit ist', () => {
    expect(plan.unscheduled).toHaveLength(0);
    expect(placed).toHaveLength(units().length);
    expect(plan.overflowMinutes).toBe(0);
  });

  it('legt das Quiz frühestens auf den Tag nach der Lektion', () => {
    for (const { d, u } of placed) {
      if (u.kind !== 'quiz') continue;
      const lesson = placed.find((x) => x.u.id === `${u.subtopicId}:lektion`)!;
      expect(lesson.d < d).toBe(true);
    }
  });

  it('kein neuer Stoff an Puffer-, Endspurt- und Vortagen', () => {
    for (const d of plan.days)
      if (d.role !== 'lernen') expect(d.items.some((i) => i.kind === 'unit')).toBe(false);
  });

  it('plant zwei Probeklausuren im Endspurt', () => {
    const mocks = plan.days.flatMap((d) => d.items.filter((i) => i.kind === 'mock').map(() => d));
    expect(mocks).toHaveLength(2);
    expect(mocks.every((d) => d.role === 'endspurt')).toBe(true);
  });

  it('Vortag der Prüfung ist nur Wiederholung', () => {
    const last = plan.days[plan.days.length - 1];
    expect(last.date).toBe('2027-02-23');
    expect(last.role).toBe('vortag');
  });

  it('vorhandene Inhalte kommen vor fehlenden', () => {
    const mixed = [...units(1, 1, 1, false), ...units(2, 1, 1, true).filter((u) => u.partNumber === 2)];
    const p = buildPlan(cfg, '2027-02-24', mixed, TODAY);
    const first = p.days.flatMap((d) => d.items).find((i) => i.kind === 'unit');
    expect(first && first.kind === 'unit' && first.unit.available).toBe(true);
  });
});

describe('zu knapper Plan', () => {
  it('meldet Überlauf bzw. fehlende Zeit', () => {
    const cfg: PlanConfig = { ...defaultConfig(TODAY), tempo: 'entspannt' };
    const big = units(3, 6, 5);
    const plan = buildPlan(cfg, '2027-01-10', big, TODAY);
    const s = planSummary(plan);
    expect(s.fits).toBe(false);
  });
});

describe('planStatus', () => {
  it('erkennt Rückstand bei überfälligen Einheiten', () => {
    const cfg = defaultConfig('2026-12-01');
    const plan = buildPlan(cfg, '2027-02-24', units(), '2026-12-01');
    const st = planStatus(plan, '2026-12-20');
    expect(st.overdue.length).toBeGreaterThan(0);
    expect(st.kind).toBe('hinterher');
  });
  it('erkennt Vorsprung', () => {
    const all = units().map((u) => ({ ...u, doneOn: '2026-12-02' }));
    const plan = buildPlan(defaultConfig('2026-12-01'), '2027-02-24', all, '2026-12-03');
    expect(planStatus(plan, '2026-12-03').kind).toBe('voraus');
  });
});

describe('mergeDaysToPeriods', () => {
  it('fasst Schultage über das Wochenende zusammen', () => {
    const p = mergeDaysToPeriods(
      ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-14', '2026-12-15', '2027-02-22'],
      'schule',
    );
    expect(p).toHaveLength(2);
    expect(p[0]).toMatchObject({ from: '2026-12-07', to: '2026-12-15' });
  });
});

describe('Probeklausuren', () => {
  it('liegen auf den langen Tagen des Endspurts', () => {
    const plan = buildPlan(defaultConfig(TODAY), '2027-02-24', units(), TODAY);
    const mocks = plan.days.filter((d) => d.items.some((i) => i.kind === 'mock')).map((d) => d.date);
    expect(mocks).toEqual(['2027-02-13', '2027-02-20']); // beide Samstage
  });
});

describe('Puffertag', () => {
  it('nimmt den kürzesten Lerntag der Woche (bei Gleichstand den letzten)', () => {
    const cfg = defaultConfig(TODAY); // Mo–Fr Betrieb (kurz), Sa frei (lang), So kein Lernen
    const plan = buildPlan(cfg, '2027-02-24', units(), TODAY);
    const week = plan.days.filter((d) => d.date >= '2026-12-14' && d.date <= '2026-12-20');
    expect(week.find((d) => d.role === 'puffer')?.date).toBe('2026-12-18'); // Freitag
    expect(week.find((d) => d.date === '2026-12-19')?.role).toBe('lernen'); // langer Samstag bleibt für neuen Stoff
  });
});
