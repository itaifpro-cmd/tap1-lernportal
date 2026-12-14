/** Themen aus Teil 2 · IT-Systeme & Netzwerke */
import { AppWindow, C, Gear, m, Shadow, Sparkle } from '../kit';

const MONO = 'var(--font-mono)';

/** Hardware & Arbeitsplatz: Prozessor mit Leiterbahnen und Lüfter */
export function Hardware() {
  const pins = [45.3, 52.7, 60, 67.3, 74.7];
  const traces = ['M52.7 31V22H40', 'M67.3 31V14', 'M31 52.7H20V44', 'M31 67.3H13', 'M60 89V100H74', 'M89 67.3H100V80'];
  const pads: [number, number][] = [
    [40, 22],
    [67.3, 14],
    [20, 44],
    [13, 67.3],
    [74, 100],
    [100, 80],
  ];
  return (
    <g>
      <g fill="none" stroke={C.light} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" stroke={C.accent} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="14 86">
        {traces.map((d, i) => (
          <path key={d} className="i-flow" style={m({ d: i * 0.35, t: 2.2 })} pathLength={100} d={d} />
        ))}
      </g>
      {pads.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3.2} fill={C.light} />
      ))}
      {pins.map((p) => (
        <g key={p} fill={C.mute}>
          <rect x={p - 1.6} y={31} width={3.2} height={8} rx={1} />
          <rect x={p - 1.6} y={81} width={3.2} height={8} rx={1} />
          <rect x={31} y={p - 1.6} width={8} height={3.2} rx={1} />
          <rect x={81} y={p - 1.6} width={8} height={3.2} rx={1} />
        </g>
      ))}
      <g className="e-pop">
        <rect x={37} y={37} width={46} height={46} rx={7} fill={C.deep} />
        <rect x={46} y={46} width={28} height={28} rx={4.5} fill={C.main} />
        <path d="M46 55V50.5a4.5 4.5 0 0 1 4.5-4.5H60Z" fill="#fff" fillOpacity={0.2} />
        <circle cx={42.5} cy={42.5} r={1.8} fill={C.light} />
        <text x={60} y={63.4} textAnchor="middle" fontSize={9} fontWeight={800} fontFamily={MONO} fill={C.paper}>
          CPU
        </text>
      </g>
      <g className="e-pop" style={m({ d: 0.2 })}>
        <rect x={84} y={6} width={30} height={30} rx={7} fill={C.paper2} />
        <circle cx={99} cy={21} r={12} fill={C.paper} />
        <g className="i-spin" style={m({ t: 1.4 })}>
          {[0, 90, 180, 270].map((a) => (
            <path
              key={a}
              transform={`rotate(${a} 99 21)`}
              d="M99 21c-3.2-5.2-2.1-9.8 1.6-11.2 3.6 2.2 3.3 7.5-1.6 11.2Z"
              fill={C.main}
            />
          ))}
          <circle cx={99} cy={21} r={12} fill="none" />
        </g>
        <circle cx={99} cy={21} r={3.2} fill={C.deep} />
        {[
          [88.5, 10.5],
          [109.5, 10.5],
          [88.5, 31.5],
          [109.5, 31.5],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={1.3} fill={C.mute} />
        ))}
      </g>
      <Sparkle x={14} y={92} size={4} d={0.9} />
    </g>
  );
}

/** Zahlensysteme & Einheiten: Bits kippen, Speichergrößen wachsen */
export function ZahlenEinheiten() {
  const tiles = [
    { x: 12, bit: '1' },
    { x: 38.5, bit: '0', flip: '1' },
    { x: 65, bit: '1' },
    { x: 91.5, bit: '1', flip: '0' },
  ];
  const tile = (x: number, bit: string) => (
    <>
      <rect x={x} y={12} width={22} height={29} rx={5.5} fill={bit === '1' ? C.main : C.tint} />
      <text
        x={x + 11}
        y={33}
        textAnchor="middle"
        fontSize={18}
        fontWeight={800}
        fontFamily={MONO}
        fill={bit === '1' ? C.paper : C.main}
      >
        {bit}
      </text>
    </>
  );
  return (
    <g>
      <Shadow rx={50} cy={105} />
      {tiles.map((t, i) => (
        <g key={t.x} className="e-pop" style={m({ d: i * 0.08 })}>
          {t.flip ? (
            <>
              <g className="i-flip-a" style={m({ d: i * 0.5, t: 4.4 })}>
                {tile(t.x, t.bit)}
              </g>
              <g className="i-flip-b" style={m({ d: i * 0.5, t: 4.4 })}>
                {tile(t.x, t.flip)}
              </g>
            </>
          ) : (
            tile(t.x, t.bit)
          )}
        </g>
      ))}
      <g className="i-hop" style={m({ d: 0, t: 2.8, dy: -4 })}>
        <rect x={12} y={82} width={20} height={20} rx={4.5} fill={C.light} />
        <text x={22} y={95} textAnchor="middle" fontSize={7.5} fontWeight={800} fontFamily={MONO} fill={C.deep}>
          KB
        </text>
      </g>
      <g className="i-hop" style={m({ d: 0.2, t: 2.8, dy: -4 })}>
        <rect x={38} y={72} width={30} height={30} rx={6} fill={C.main} />
        <rect x={38} y={72} width={30} height={7} rx={3.5} fill="#fff" fillOpacity={0.18} />
        <text x={53} y={91.5} textAnchor="middle" fontSize={10} fontWeight={800} fontFamily={MONO} fill={C.paper}>
          MB
        </text>
      </g>
      <g className="i-hop" style={m({ d: 0.4, t: 2.8, dy: -4 })}>
        <rect x={74} y={58} width={42} height={44} rx={7} fill={C.deep} />
        <rect x={74} y={58} width={42} height={9} rx={4.5} fill="#fff" fillOpacity={0.14} />
        <text x={95} y={85} textAnchor="middle" fontSize={13} fontWeight={800} fontFamily={MONO} fill={C.paper}>
          GB
        </text>
      </g>
    </g>
  );
}

/** Netzwerke: Stern aus Geräten, Datenpakete wandern vom Router los */
export function Netzwerke() {
  const nodes = [
    { x: 20, y: 26, kind: 'pc' },
    { x: 100, y: 24, kind: 'cloud' },
    { x: 18, y: 94, kind: 'phone' },
    { x: 102, y: 94, kind: 'server' },
  ] as const;
  const cx = 60;
  const cy = 60;
  const wave = (r: number) => `M${cx - r * 0.71} ${cy + 6 - r * 0.71}A${r} ${r} 0 0 1 ${cx + r * 0.71} ${cy + 6 - r * 0.71}`;
  return (
    <g>
      <g stroke={C.light} strokeWidth={2.6} strokeLinecap="round">
        {nodes.map((n) => (
          <path key={n.kind} d={`M${cx} ${cy}L${n.x} ${n.y}`} />
        ))}
      </g>
      {nodes.map((n, i) => (
        <circle
          key={n.kind}
          className="i-travel"
          style={m({ dx: n.x - cx, dy: n.y - cy, d: i * 0.6, t: 2.4 })}
          cx={cx}
          cy={cy}
          r={3}
          fill={C.accent}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={n.kind} className="e-pop" style={m({ d: 0.1 + i * 0.08 })}>
          <circle cx={n.x} cy={n.y} r={13} fill={C.paper} />
          {n.kind === 'pc' && (
            <g fill={C.main}>
              <rect x={n.x - 7} y={n.y - 6} width={14} height={9.5} rx={1.8} />
              <rect x={n.x - 4} y={n.y + 5} width={8} height={2} rx={1} />
            </g>
          )}
          {n.kind === 'cloud' && (
            <g fill={C.main}>
              <circle cx={n.x - 3.5} cy={n.y + 1} r={4.2} />
              <circle cx={n.x + 1.5} cy={n.y - 2} r={5.2} />
              <rect x={n.x - 7.5} y={n.y + 0.5} width={15} height={4.8} rx={2.4} />
            </g>
          )}
          {n.kind === 'phone' && (
            <g>
              <rect x={n.x - 4.5} y={n.y - 7.5} width={9} height={15} rx={2.2} fill={C.main} />
              <rect x={n.x - 1.8} y={n.y + 4} width={3.6} height={1.4} rx={0.7} fill={C.paper} />
            </g>
          )}
          {n.kind === 'server' && (
            <g>
              <rect x={n.x - 7} y={n.y - 7} width={14} height={6} rx={1.6} fill={C.main} />
              <rect x={n.x - 7} y={n.y + 1} width={14} height={6} rx={1.6} fill={C.main} />
              <circle cx={n.x + 4} cy={n.y - 4} r={1} fill={C.accent} />
              <circle cx={n.x + 4} cy={n.y + 4} r={1} fill={C.good} />
            </g>
          )}
        </g>
      ))}
      <rect
        className="i-wave"
        style={m({ t: 2.8 })}
        x={41}
        y={41}
        width={38}
        height={38}
        rx={12}
        fill="none"
        stroke={C.light}
        strokeWidth={2}
      />
      <g className="e-pop">
        <rect x={45} y={45} width={30} height={30} rx={9} fill={C.deep} />
        <g fill="none" stroke={C.paper} strokeWidth={2.6} strokeLinecap="round">
          {[4.5, 9.5].map((r, i) => (
            <path key={r} className="i-blink" style={m({ d: i * 0.3, t: 1.6 })} d={wave(r)} />
          ))}
        </g>
        <circle cx={cx} cy={cy + 6} r={2.2} fill={C.paper} />
      </g>
    </g>
  );
}

/** Betriebssysteme, Software & Cloud: Fenster, Installationsbalken, Cloud, Zahnräder */
export function SoftwareBetrieb() {
  return (
    <g>
      <Shadow rx={48} />
      <AppWindow x={8} y={30} w={60} h={46} body={C.light} bar={C.main}>
        <rect x={14} y={45} width={22} height={3.4} rx={1.7} fill={C.paper} fillOpacity={0.7} />
        <rect x={14} y={52} width={30} height={3.4} rx={1.7} fill={C.paper} fillOpacity={0.5} />
      </AppWindow>
      <g className="e-rise" style={m({ d: 0.1 })}>
        <AppWindow x={32} y={46} w={76} h={54} bar={C.deep}>
          <rect x={37} y={61} width={14} height={34} rx={3} fill={C.tint} />
          <rect x={56} y={62} width={40} height={3.6} rx={1.8} fill={C.paper2} />
          <rect x={56} y={69} width={28} height={3.6} rx={1.8} fill={C.paper2} />
          <rect x={56} y={84} width={44} height={5.5} rx={2.75} fill={C.paper2} />
          <rect className="i-type" style={m({ t: 3.8 })} x={56} y={84} width={44} height={5.5} rx={2.75} fill={C.main} />
        </AppWindow>
      </g>
      <g className="i-float" style={m({ t: 5 })}>
        <circle cx={84} cy={27} r={8.5} fill={C.main} />
        <circle cx={96} cy={20} r={11.5} fill={C.main} />
        <circle cx={107} cy={28} r={7.5} fill={C.main} />
        <rect x={84} y={26} width={23} height={9.5} fill={C.main} />
        <g fill="none" stroke={C.paper} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <path className="i-hop" style={m({ dy: -2.5, t: 2 })} d="M96 31V20M91.5 24.5 96 20l4.5 4.5" />
        </g>
      </g>
      <Gear cx={19} cy={91} r={8.5} color={C.deep} hole={C.paper} style={m({ t: 7 })} />
      <Gear cx={32} cy={103} r={5} color={C.main} hole={C.paper} className="i-spin-rev" style={m({ t: 4.2 })} />
    </g>
  );
}

/** Programmierung & Daten: Code-Editor und Datenbank */
export function Programmierung() {
  const lines: { y: number; parts: [number, number, string][] }[] = [
    {
      y: 33,
      parts: [
        [16, 13, C.accent],
        [32, 22, C.light],
      ],
    },
    {
      y: 41,
      parts: [
        [23, 17, C.main],
        [43, 16, C.paper2],
      ],
    },
    { y: 49, parts: [[23, 26, C.light]] },
    {
      y: 57,
      parts: [
        [30, 11, C.accent],
        [44, 20, C.main],
      ],
    },
    { y: 65, parts: [[16, 8, C.light]] },
  ];
  return (
    <g>
      <Shadow cx={88} rx={26} />
      <rect x={6} y={14} width={82} height={64} rx={7} fill={C.ink} />
      <path d="M6 21a7 7 0 0 1 7-7h68a7 7 0 0 1 7 7v3H6Z" fill={C.ink2} />
      {[C.bad, C.accent, C.good].map((c, i) => (
        <circle key={i} cx={13 + i * 5.5} cy={19.2} r={1.7} fill={c} />
      ))}
      {lines.map((l, i) => (
        <g key={l.y} className="i-type" style={m({ d: i * 0.35, t: 5.2 })}>
          {l.parts.map(([x, w, c]) => (
            <rect key={x} x={x} y={l.y} width={w} height={3.8} rx={1.9} fill={c} />
          ))}
        </g>
      ))}
      <rect className="i-blink" style={m({ t: 1 })} x={26.5} y={63.5} width={2.4} height={7} rx={1} fill={C.accent} />
      <path
        className="i-flow"
        style={m({ t: 1.4 })}
        pathLength={100}
        d="M58 78c1 11 6 15 14 14"
        fill="none"
        stroke={C.light}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeDasharray="8 10"
      />
      <g className="i-float" style={m({ t: 4.6, d: 0.5 })}>
        <rect x={72} y={62} width={36} height={32} fill={C.main} />
        <ellipse cx={90} cy={94} rx={18} ry={6} fill={C.main} />
        <g fill="none" stroke={C.deep} strokeWidth={2}>
          <path d="M72 73a18 6 0 0 0 36 0" />
          <path d="M72 84a18 6 0 0 0 36 0" />
        </g>
        <ellipse cx={90} cy={62} rx={18} ry={6} fill={C.light} />
        <circle cx={101} cy={80} r={1.4} fill={C.accent} />
        <circle cx={101} cy={91} r={1.4} fill={C.good} />
      </g>
      <Sparkle x={106} y={22} size={4.5} />
      <Sparkle x={96} y={44} size={3} d={1.1} />
    </g>
  );
}

/** Cyber-physische Systeme & IoT: Roboterarm, Förderband mit Lichtschranke, Sensor funkt in die Cloud */
export function Cps() {
  const wave = (r: number) => `M${105 - r * 0.71} ${47 - r * 0.71}A${r} ${r} 0 0 1 ${105 + r * 0.71} ${47 - r * 0.71}`;
  const box = (
    <>
      <rect x={50} y={78} width={13} height={10} rx={1.6} fill={C.accent} />
      <rect x={55.5} y={78} width={2} height={10} fill={C.accentDeep} />
    </>
  );
  return (
    <g>
      <Shadow rx={52} />
      <g className="i-float" style={m({ t: 5.5 })}>
        <circle cx={74} cy={22} r={7.5} fill={C.main} />
        <circle cx={85} cy={15} r={10.5} fill={C.main} />
        <circle cx={95} cy={22.5} r={6.5} fill={C.main} />
        <rect x={74} y={21} width={21} height={8} fill={C.main} />
        <path
          d="M76.5 25.5 81 21l3.5 2.5L91 17"
          fill="none"
          stroke={C.paper}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <rect x={104.5} y={58} width={3} height={32} rx={1.2} fill={C.mute} />
      <rect x={51} y={95} width={4} height={10} rx={1.2} fill={C.mute} />
      <rect x={105} y={95} width={4} height={10} rx={1.2} fill={C.mute} />
      <g className="i-travel" style={m({ dx: 46, t: 4.6 })}>
        {box}
      </g>
      <g className="i-travel" style={m({ dx: 46, t: 4.6, d: 2.3 })}>
        {box}
      </g>
      <rect x={44} y={88} width={72} height={9} rx={4.5} fill={C.ink2} />
      {[50, 62, 74, 86, 98, 110].map((x) => (
        <circle key={x} cx={x} cy={92.5} r={2} fill={C.mute} />
      ))}
      <path className="i-blink" style={m({ t: 1.2 })} d="M101 62V86" stroke={C.bad} strokeWidth={1.6} strokeDasharray="2.4 2.6" />
      <g className="e-pop" style={m({ d: 0.2 })}>
        <rect x={96} y={50} width={18} height={11} rx={3} fill={C.paper2} />
        <circle cx={101} cy={55.5} r={2.8} fill={C.deep} />
        <circle className="i-blink" style={m({ t: 1.6 })} cx={109.5} cy={55.5} r={1.7} fill={C.good} />
      </g>
      <g fill="none" stroke={C.main} strokeWidth={2.6} strokeLinecap="round">
        {[5, 9.5, 14].map((r, i) => (
          <path key={r} className="i-wave" style={m({ d: i * 0.35 })} d={wave(r)} />
        ))}
      </g>
      <rect x={12} y={97} width={32} height={8} rx={2.5} fill={C.deep} />
      <path d="M18 97 22 85h12l4 12Z" fill={C.main} />
      <g className="i-sway" style={m({ r: 7, t: 4.6 })}>
        <circle cx={28} cy={82} r={60} fill="none" />
        <g fill="none" stroke={C.main} strokeLinecap="round">
          <path d="M28 82 42 50" strokeWidth={10} />
          <path d="M42 50 70 58" strokeWidth={8} />
        </g>
        <path d="M26.2 77.5 36.6 53.6" stroke="#fff" strokeOpacity={0.25} strokeWidth={2.2} strokeLinecap="round" />
        <rect x={63} y={61} width={14} height={3.6} rx={1.5} fill={C.ink2} />
        <rect x={63.5} y={63} width={3} height={8.5} rx={1.2} fill={C.ink2} />
        <rect x={73.5} y={63} width={3} height={8.5} rx={1.2} fill={C.ink2} />
        <circle cx={70} cy={58} r={4.6} fill={C.deep} />
        <circle cx={42} cy={50} r={6.5} fill={C.deep} />
        <circle cx={42} cy={50} r={2.4} fill={C.light} />
      </g>
      <circle cx={28} cy={82} r={7} fill={C.deep} />
      <circle cx={28} cy={82} r={2.8} fill={C.light} />
      <Sparkle x={14} y={30} size={4} d={0.6} />
      <Sparkle x={56} y={14} size={3} d={1.5} />
    </g>
  );
}
