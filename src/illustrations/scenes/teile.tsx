/** Die drei Teile: je eine Szene, die ihre Themen zusammenfasst. */
import { C, m, Shadow, Sparkle } from '../kit';

/** Teil 1 · Planen & beraten: Präsentationstafel mit wachsendem Diagramm und Sprechblase */
export function Teil1() {
  return (
    <g>
      <Shadow rx={40} />
      <g stroke={C.ink2} strokeWidth={3} strokeLinecap="round">
        <path d="M40 80 31 104" />
        <path d="M80 80 89 104" />
        <path d="M60 80v22" />
      </g>
      <rect x={16} y={22} width={88} height={62} rx={8} fill={C.paper2} />
      <rect x={19.5} y={25.5} width={81} height={55} rx={5.5} fill={C.paper} />
      <rect className="i-grow" style={m({ d: 0 })} x={30} y={56} width={12} height={17} rx={2.5} fill={C.light} />
      <rect className="i-grow" style={m({ d: 0.5 })} x={48} y={46} width={12} height={27} rx={2.5} fill={C.main} />
      <rect className="i-grow" style={m({ d: 1 })} x={66} y={35} width={12} height={38} rx={2.5} fill={C.deep} />
      <path d="M26 73.5h58" stroke={C.paper2} strokeWidth={2} strokeLinecap="round" />
      <g fill="none" stroke={C.accent} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
        <path className="e-draw" style={m({ d: 0.2 })} pathLength={1} d="M29 51 44 41 56 45 85 29" />
        <path className="e-pop" style={m({ d: 0.9 })} d="M78 28.4 85 29 82 35.3" />
      </g>
      <g className="e-pop" style={m({ d: 0.3 })}>
        <g className="i-float" style={m({ d: 0.3 })}>
          <rect x={80} y={4} width={34} height={23} rx={11.5} fill={C.main} />
          <path d="M89 25 86 33.5 97 26Z" fill={C.main} />
          {[90, 97, 104].map((x, i) => (
            <circle key={x} className="i-blink" style={m({ d: i * 0.25, t: 1.5 })} cx={x} cy={15.5} r={2.3} fill={C.paper} />
          ))}
        </g>
      </g>
      <Sparkle x={11} y={16} size={5} />
      <Sparkle x={110} y={44} size={3.5} d={1.2} />
    </g>
  );
}

/** Teil 2 · Einrichten & vernetzen: Bildschirm mit Netzwerk, Router mit Funkwellen */
export function Teil2() {
  const wave = (r: number) => `M${96 - r * 0.71} ${76 - r * 0.71}A${r} ${r} 0 0 1 ${96 + r * 0.71} ${76 - r * 0.71}`;
  return (
    <g>
      <Shadow rx={48} cy={105} />
      <rect x={8} y={24} width={74} height={54} rx={7} fill={C.ink} />
      <rect x={12} y={28} width={66} height={44} rx={4} fill={C.main} />
      <g stroke={C.light} strokeWidth={2.2} strokeLinecap="round" fill="none">
        <path d="M27 60 45 41 63 56" />
        <path d="M27 60h36" />
      </g>
      <circle className="i-travel" style={m({ dx: 18, dy: -19, t: 2.2 })} cx={27} cy={60} r={2.6} fill={C.accent} />
      <circle className="i-travel" style={m({ dx: 18, dy: 15, t: 2.2, d: 1.1 })} cx={45} cy={41} r={2.6} fill={C.accent} />
      {[
        [27, 60, 5],
        [45, 41, 6.5],
        [63, 56, 5],
      ].map(([x, y, r], i) => (
        <g key={i} className="e-pop" style={m({ d: 0.15 * i })}>
          <circle cx={x} cy={y} r={r} fill={C.paper} />
          <circle cx={x} cy={y} r={r * 0.42} fill={i === 1 ? C.deep : C.main} />
        </g>
      ))}
      <rect x={39} y={78} width={12} height={15} fill={C.paper2} />
      <rect x={28} y={93} width={34} height={7} rx={3.5} fill={C.paper2} />
      <g stroke={C.deep} strokeWidth={3.5} strokeLinecap="round">
        <path d="M80 86 77 70" />
        <path d="M112 86 115 70" />
      </g>
      <rect x={74} y={84} width={44} height={17} rx={5} fill={C.deep} />
      {[82, 88, 94].map((x, i) => (
        <circle
          key={x}
          className="i-blink"
          style={m({ d: i * 0.4, t: 1.2 })}
          cx={x}
          cy={92.5}
          r={1.9}
          fill={i === 1 ? C.accent : C.good}
        />
      ))}
      <rect x={100} y={91} width={12} height={3} rx={1.5} fill={C.light} />
      <g fill="none" stroke={C.main} strokeWidth={3.2} strokeLinecap="round">
        {[6, 11.5, 17].map((r, i) => (
          <path key={r} className="i-wave" style={m({ d: i * 0.35 })} d={wave(r)} />
        ))}
      </g>
      <Sparkle x={100} y={22} size={5} />
      <Sparkle x={14} y={13} size={3.5} d={1.4} />
    </g>
  );
}

/** Teil 3 · Absichern & übergeben: Schild mit Haken, Akte und Vorhängeschloss */
export function Teil3() {
  return (
    <g>
      <Shadow rx={42} />
      <g transform="rotate(-12 24 62)">
        <rect x={10} y={44} width={28} height={36} rx={4} fill={C.paper} />
        <rect x={15} y={51} width={14} height={3} rx={1.5} fill={C.light} />
        <rect x={15} y={58} width={18} height={3} rx={1.5} fill={C.paper2} />
        <rect x={15} y={64} width={16} height={3} rx={1.5} fill={C.paper2} />
        <rect x={15} y={70} width={11} height={3} rx={1.5} fill={C.paper2} />
      </g>
      <circle
        className="i-wave"
        style={m({ t: 3.2 })}
        cx={58}
        cy={60}
        r={45}
        fill="none"
        stroke={C.light}
        strokeWidth={2}
        strokeOpacity={0.7}
      />
      <g className="e-pop">
        <path d="M58 16 89 28v29c0 21-13.5 36-31 45-17.5-9-31-24-31-45V28Z" fill={C.main} />
        <path d="M58 16 89 28v29c0 21-13.5 36-31 45Z" fill={C.deep} />
        <path
          className="e-draw"
          style={m({ d: 0.35 })}
          pathLength={1}
          d="M44 58 54 68 73 47"
          fill="none"
          stroke={C.paper}
          strokeWidth={7.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="i-float" style={m({ d: 0.6, t: 4.6 })}>
        <path
          className="i-unlock"
          style={m({ d: 1 })}
          d="M89 76v-7a8 8 0 0 1 16 0v7"
          fill="none"
          stroke={C.ink2}
          strokeWidth={4}
        />
        <rect x={82} y={74} width={30} height={25} rx={5.5} fill={C.accent} />
        <rect x={82} y={74} width={30} height={8} rx={4} fill="#fff" fillOpacity={0.22} />
        <circle cx={97} cy={84.5} r={2.8} fill={C.ink} />
        <rect x={95.8} y={85} width={2.4} height={7} rx={1.2} fill={C.ink} />
      </g>
      <Sparkle x={16} y={22} size={5} />
      <Sparkle x={103} y={22} size={4} d={1.1} />
    </g>
  );
}
