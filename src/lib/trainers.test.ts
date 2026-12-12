import { describe, expect, it } from 'vitest';
import { TRAINERS, normBinary, normHex, normIp, parseDe, subnetFacts, trainerRound } from './trainers';

describe('Eingaben', () => {
  it('normalisiert Binär, Hex, Zahlen und IPs', () => {
    expect(normBinary('0010 1010')).toBe('101010');
    expect(normBinary('0b1111_0000')).toBe('11110000');
    expect(normBinary('102')).toBeNull();
    expect(normHex('0xaf')).toBe('AF');
    expect(normHex('0F h')).toBe('F');
    expect(parseDe('1.024')).toBe(1024);
    expect(parseDe('2,5')).toBe(2.5);
    expect(parseDe('2.5')).toBe(2.5);
    expect(parseDe('1.073.741.824')).toBe(1073741824);
    expect(normIp(' 192.168.010.1 ')).toBe('192.168.10.1');
    expect(normIp('192.168.1')).toBeNull();
    expect(normIp('256.1.1.1')).toBeNull();
  });
});

describe('Subnetting', () => {
  it('rechnet /26 richtig', () => {
    expect(subnetFacts('192.168.10.77', 26)).toMatchObject({
      mask: '255.255.255.192',
      network: '192.168.10.64',
      broadcast: '192.168.10.127',
      first: '192.168.10.65',
      last: '192.168.10.126',
      hosts: 62,
    });
  });
  it('rechnet /20 über Oktettgrenzen', () => {
    expect(subnetFacts('172.16.5.200', 20)).toMatchObject({
      mask: '255.255.240.0',
      network: '172.16.0.0',
      broadcast: '172.16.15.255',
      hosts: 4094,
    });
  });
});

describe('Trainer', () => {
  for (const t of TRAINERS) {
    it(`${t.title}: angezeigte Lösung wird als richtig erkannt`, () => {
      for (let seed = 1; seed <= 40; seed++) {
        for (const task of trainerRound(t, seed, 10)) {
          expect(task.check(task.answer), `${task.kind}: ${task.prompt} → ${task.answer}`).toBe(true);
          expect(task.check('völlig falsch')).toBe(false);
          expect(task.steps.length).toBeGreaterThan(0);
        }
      }
    });
  }
  it('liefert pro Runde unterschiedliche Aufgaben', () => {
    const round = trainerRound(TRAINERS[0], 7, 10);
    expect(new Set(round.map((r) => r.prompt)).size).toBe(10);
  });
});
