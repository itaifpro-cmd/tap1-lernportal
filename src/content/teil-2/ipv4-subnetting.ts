// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const ipv4Subnetting: Subtopic = {
  id: 'ipv4-subnetting',
  title: 'IPv4-Adressen & Subnetting',
  summary: 'Netz- und Hostanteil erkennen, Subnetzmasken lesen und Hosts berechnen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst mit Subnetzmaske oder CIDR-Präfix den Netz- und Hostanteil einer IPv4-Adresse bestimmen.',
    'Du kannst Netzadresse, Broadcastadresse und die Anzahl nutzbarer Hosts berechnen.',
    'Du kannst ein /24-Netz in gleich große Subnetze aufteilen.',
  ],
  sources: [
    'RFC 791 (IPv4)',
    'RFC 1918 (private Adressbereiche)',
    'RFC 4632 (CIDR)',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Jedes Gerät braucht eine Adresse',
        blocks: [
          {
            type: 'text',
            text: 'Eine **IPv4-Adresse** ist 32 Bit lang. Damit Menschen sie lesen können, teilt man sie in **4 Oktette** zu je 8 Bit. Jedes Oktett schreibt man als Dezimalzahl von 0 bis 255, getrennt durch Punkte – die **Punkt-Dezimal-Schreibweise**.',
          },
          {
            type: 'beispiel',
            title: 'Dieselbe Adresse, zwei Schreibweisen',
            text: '`192.168.10.77`\n`11000000.10101000.00001010.01001101`',
          },
        ],
      },
      {
        kicker: 'Grundidee',
        title: 'Netzanteil und Hostanteil',
        blocks: [
          {
            type: 'text',
            text: 'Jede IPv4-Adresse besteht aus zwei Teilen: Der **Netzanteil** sagt, in welchem Netz ein Gerät steht. Der **Hostanteil** bezeichnet das einzelne Gerät (den Host) in diesem Netz. Geräte im selben Netz erreichen sich direkt – für andere Netze brauchen sie einen Router.',
          },
          {
            type: 'beispiel',
            title: 'Wie bei einer Postanschrift',
            text: 'Die **Straße** entspricht dem Netzanteil, die **Hausnummer** dem Hostanteil. Alle Häuser derselben Straße liegen im selben Netz.',
          },
        ],
      },
      {
        kicker: 'Subnetzmaske',
        title: 'Maske und CIDR-Präfix',
        blocks: [
          {
            type: 'definition',
            term: 'Subnetzmaske',
            text: 'Eine 32-Bit-Zahl, die festlegt, wo der Netzanteil endet: **Einsen** markieren den Netzanteil, **Nullen** den Hostanteil. Die Einsen stehen immer lückenlos links.',
          },
          {
            type: 'text',
            text: 'In der **CIDR-Schreibweise** (*Classless Inter-Domain Routing*) gibst du nur die Anzahl der Einsen an: **/24** = 24 Einsen = 255.255.255.0.',
          },
          {
            type: 'tabelle',
            head: ['CIDR', 'Subnetzmaske', 'Hostbits', 'Nutzbare Hosts'],
            rows: [
              ['/8', '255.0.0.0', '24', '16.777.214'],
              ['/16', '255.255.0.0', '16', '65.534'],
              ['/24', '255.255.255.0', '8', '254'],
              ['/25', '255.255.255.128', '7', '126'],
              ['/26', '255.255.255.192', '6', '62'],
              ['/27', '255.255.255.224', '5', '30'],
              ['/28', '255.255.255.240', '4', '14'],
            ],
          },
        ],
      },
      {
        kicker: 'Besondere Adressen',
        title: 'Netzadresse, Broadcast und Hosts',
        blocks: [
          {
            type: 'definition',
            term: 'Netzadresse',
            text: 'Alle Hostbits sind **0**. Sie bezeichnet das Netz selbst und wird keinem Gerät zugewiesen.',
          },
          {
            type: 'definition',
            term: 'Broadcastadresse',
            text: 'Alle Hostbits sind **1**. Was an diese Adresse geschickt wird, erreicht alle Geräte im Netz.',
          },
          {
            type: 'merke',
            text: 'Nutzbare Hosts = **2^(32 − n) − 2**\nn ist der CIDR-Präfix. Die 2 ziehst du ab, weil Netz- und Broadcastadresse nicht an Geräte vergeben werden.',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: '192.168.10.77/26 Schritt für Schritt',
        blocks: [
          {
            type: 'schritte',
            steps: [
              { title: 'Maske bestimmen', text: '/26 = 26 Einsen. Im 4. Oktett: 11000000 = 128 + 64.', result: '255.255.255.192' },
              {
                title: 'Blockgröße berechnen',
                text: '256 − 192 = 64. Die Subnetze beginnen bei .0, .64, .128 und .192.',
                result: 'Blockgröße 64',
              },
              {
                title: 'Netzadresse finden',
                text: '77 liegt im Block 64 bis 127. Binär: 77 = 01|001101. Hostbits auf 0 ergibt 01|000000 = 64.',
                result: 'Netz: 192.168.10.64',
              },
              {
                title: 'Broadcast finden',
                text: 'Alle Hostbits auf 1: 01|111111 = 127. Oder: nächster Block (128) minus 1.',
                result: 'Broadcast: 192.168.10.127',
              },
              { title: 'Hosts zählen', text: '32 − 26 = 6 Hostbits → 2⁶ − 2. Nutzbar sind .65 bis .126.', result: '62 Hosts' },
            ],
          },
        ],
      },
      {
        kicker: 'Ausprobieren',
        title: 'Präfix verschieben, Netz beobachten',
        blocks: [
          {
            type: 'diagramm',
            id: 'subnetz',
            props: { ip: '192.168.10.77', prefix: 26 },
            caption: 'Verändere den Präfix und beobachte, wie sich Netzadresse, Broadcast und Hostanzahl ändern.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'zahl',
              prompt: 'Wie viele nutzbare Hosts hat ein **/27**-Netz?',
              answer: 30,
              unit: 'Hosts',
              explanation: '32 − 27 = 5 Hostbits. 2⁵ − 2 = 32 − 2 = 30 nutzbare Hosts.',
            },
          },
        ],
      },
      {
        kicker: 'Subnetting',
        title: 'Ein /24-Netz in vier Subnetze teilen',
        blocks: [
          {
            type: 'text',
            text: 'Für 4 gleich große Subnetze leihst du dir **2 Bit** vom Hostanteil, denn 2² = 4. Aus /24 wird **/26**. Jedes Subnetz umfasst 64 Adressen, davon sind 62 nutzbar.',
          },
          {
            type: 'tabelle',
            head: ['Subnetz', 'Netzadresse', 'Nutzbare Hosts', 'Broadcast'],
            rows: [
              ['1', '192.168.10.0/26', '.1 bis .62', '192.168.10.63'],
              ['2', '192.168.10.64/26', '.65 bis .126', '192.168.10.127'],
              ['3', '192.168.10.128/26', '.129 bis .190', '192.168.10.191'],
              ['4', '192.168.10.192/26', '.193 bis .254', '192.168.10.255'],
            ],
          },
          {
            type: 'merke',
            text: 'Mit b zusätzlichen Netzbits erhältst du 2^b Subnetze: 1 Bit → 2, 2 Bit → 4, 3 Bit → 8 Subnetze.',
          },
        ],
      },
      {
        kicker: 'Private Adressen',
        title: 'Reserviert für interne Netze',
        blocks: [
          {
            type: 'text',
            text: 'Drei Bereiche sind nach **RFC 1918** für private Netze reserviert. Im Internet werden sie nicht geroutet. Damit Geräte trotzdem ins Internet kommen, übersetzt der Router ihre Adressen per **NAT** in eine öffentliche Adresse.',
          },
          {
            type: 'tabelle',
            head: ['CIDR', 'Bereich', 'Adressen'],
            rows: [
              ['10.0.0.0/8', '10.0.0.0 bis 10.255.255.255', '16.777.216'],
              ['172.16.0.0/12', '172.16.0.0 bis 172.31.255.255', '1.048.576'],
              ['192.168.0.0/16', '192.168.0.0 bis 192.168.255.255', '65.536'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Der mittlere Bereich endet bei 172.**31**.255.255 – die Adresse 172.32.0.1 ist also **nicht** privat.',
          },
        ],
      },
      {
        kicker: 'Selbst rechnen',
        title: 'Erst rechnen, dann aufdecken',
        blocks: [
          {
            type: 'aufdecken',
            prompt:
              'Ein Netzwerkdrucker hat die Adresse **10.0.5.200/28**. Bestimme Subnetzmaske, Netzadresse, Broadcastadresse und die Anzahl nutzbarer Hosts.',
            answer:
              '**Maske:** /28 = 255.255.255.240\n**Blockgröße:** 256 − 240 = 16, die Blöcke beginnen bei … 176, 192, 208 …\n**Netz:** 10.0.5.192 (200 liegt im Block 192 bis 207)\n**Broadcast:** 10.0.5.207\n**Hosts:** 2⁴ − 2 = 14 (10.0.5.193 bis 10.0.5.206)',
          },
        ],
      },
      {
        kicker: 'Zusammenfassung',
        title: 'Das nimmst du mit',
        blocks: [
          {
            type: 'liste',
            style: 'haken',
            items: [
              'IPv4 = 32 Bit in 4 Oktetten, jedes Oktett 0 bis 255.',
              'Die Maske trennt Netzanteil (Einsen) und Hostanteil (Nullen): /26 = 255.255.255.192.',
              'Netzadresse: alle Hostbits 0. Broadcastadresse: alle Hostbits 1.',
              'Nutzbare Hosts = 2^(32 − n) − 2.',
              'Privat nach RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Notier dir die Maskenwerte 128, 192, 224, 240, 248, 252, 254, 255. Schreib bei jeder Aufgabe Maske, Blockgröße, Netz, Broadcast und Hostbereich auf.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Wie ist eine **IPv4-Adresse** aufgebaut?',
      back: '32 Bit, aufgeteilt in 4 Oktette zu je 8 Bit. Schreibweise: Punkt-Dezimal, jedes Oktett 0 bis 255.',
    },
    {
      id: 'k2',
      front: 'Was bedeutet **/24** in CIDR-Schreibweise?',
      back: 'Die ersten 24 Bit sind Netzanteil. Maske 255.255.255.0, 8 Hostbits, 254 nutzbare Hosts.',
    },
    {
      id: 'k3',
      front: 'Woran erkennst du die **Netzadresse**?',
      back: 'Alle Hostbits sind 0. Sie bezeichnet das Netz selbst und wird keinem Gerät zugewiesen.',
    },
    {
      id: 'k4',
      front: 'Woran erkennst du die **Broadcastadresse**?',
      back: 'Alle Hostbits sind 1. Was an sie geschickt wird, erreicht alle Geräte im Netz.',
    },
    {
      id: 'k5',
      front: 'Formel für die Anzahl **nutzbarer Hosts**?',
      back: '2^(32 − n) − 2. Minus 2, weil Netz- und Broadcastadresse nicht vergeben werden.',
    },
    {
      id: 'k6',
      front: 'Welche Subnetzmaske gehört zu **/26**?',
      back: '255.255.255.192 – 6 Hostbits, Blockgröße 64, 62 nutzbare Hosts.',
    },
    {
      id: 'k7',
      front: 'Wie berechnest du die **Blockgröße**?',
      back: '256 minus Maskenwert im Oktett, in dem die Maske nicht 255 ist. Beispiel /26: 256 − 192 = 64.',
    },
    {
      id: 'k8',
      front: '**192.168.10.77/26**: Netz- und Broadcastadresse?',
      back: 'Netz 192.168.10.64, Broadcast 192.168.10.127. Nutzbar sind .65 bis .126 (62 Hosts).',
    },
    {
      id: 'k9',
      front: 'Nenne die drei **privaten IPv4-Bereiche** nach RFC 1918.',
      back: '10.0.0.0/8, 172.16.0.0/12 (bis 172.31.255.255) und 192.168.0.0/16.',
    },
    {
      id: 'k10',
      front: 'Wie viele Bit musst du leihen, um ein Netz in **4 gleich große Subnetze** zu teilen?',
      back: '2 Bit, denn 2² = 4. Aus /24 wird /26.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zahl',
        prompt: 'Wie viele nutzbare Hosts hat ein Netz mit der Maske **255.255.255.240**?',
        answer: 14,
        unit: 'Hosts',
        explanation: '240 = 11110000 – es bleiben 4 Hostbits (/28). 2⁴ − 2 = 14 nutzbare Hosts.',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Wie lautet die **Netzadresse** von 172.16.5.130/25?',
        options: ['172.16.5.128', '172.16.5.0', '172.16.5.127', '172.16.5.129'],
        answer: 0,
        explanation: '/25 → Maske 255.255.255.128, Blockgröße 128. Die Netze beginnen bei .0 und .128 – 130 liegt im zweiten Block.',
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'Wie lautet die **Broadcastadresse** von 10.1.1.50/27?',
        options: ['10.1.1.63', '10.1.1.255', '10.1.1.32', '10.1.1.64'],
        answer: 0,
        explanation: '/27 → Blockgröße 32. 50 liegt im Block 32 bis 63. Die letzte Adresse im Block, .63, ist der Broadcast.',
      },
      {
        id: 'q4',
        type: 'multi',
        prompt: 'Welche Adressen sind **private** IPv4-Adressen nach RFC 1918? Wähle alle passenden aus.',
        options: ['10.20.30.40', '172.20.1.1', '172.32.0.1', '192.168.178.1', '193.168.0.1'],
        answer: [0, 1, 3],
        explanation: '10.x.x.x, 172.16.x.x bis 172.31.x.x und 192.168.x.x sind privat. 172.32.0.1 und 193.168.0.1 liegen außerhalb dieser Bereiche.',
      },
      {
        id: 'q5',
        type: 'zahl',
        prompt:
          'Ein /24-Netz soll in gleich große Subnetze mit je **mindestens 25 nutzbaren Hosts** aufgeteilt werden. Wie viele Subnetze erhältst du höchstens?',
        answer: 8,
        unit: 'Subnetze',
        hint: 'Bestimme zuerst, wie viele Hostbits du für 25 Hosts brauchst.',
        explanation: '25 Hosts brauchen 5 Hostbits (2⁵ − 2 = 30). Aus /24 wird /27 – das sind 3 zusätzliche Netzbits und damit 2³ = 8 Subnetze.',
      },
      {
        id: 'q6',
        type: 'zuordnung',
        prompt: 'Ordne jedem CIDR-Präfix die passende Subnetzmaske zu.',
        pairs: [
          { left: '/8', right: '255.0.0.0' },
          { left: '/16', right: '255.255.0.0' },
          { left: '/25', right: '255.255.255.128' },
          { left: '/28', right: '255.255.255.240' },
        ],
        explanation:
          'Je 8 Einsen ergeben ein Oktett 255. Bei /25 steht im 4. Oktett eine Eins (128), bei /28 stehen dort vier Einsen (128 + 64 + 32 + 16 = 240).',
      },
      {
        id: 'q7',
        type: 'wahr-falsch',
        prompt: 'Die Adresse 192.168.1.255 kann im Netz 192.168.1.0/24 einem PC als normale Host-Adresse zugewiesen werden.',
        answer: false,
        explanation: 'Bei /24 sind in .255 alle 8 Hostbits auf 1 – das ist die Broadcastadresse des Netzes.',
      },
    ],
  },
};
