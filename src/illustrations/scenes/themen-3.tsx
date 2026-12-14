/** Themen aus Teil 3 · Sicherheit, Datenschutz & Qualität */
import { C, m, Shadow, Sparkle, starPath, SyncRing } from '../kit';

/** IT-Sicherheit: Schild hält Schädling und Phishing-Haken ab */
export function ItSicherheit() {
  return (
    <g>
      <Shadow cx={58} rx={34} />
      <g className="i-sway" style={m({ o: 'center top', r: 5, t: 4 })}>
        <path d="M14 0v29" stroke={C.line} strokeWidth={1.6} />
        <path d="M14 29v5.5a3.8 3.8 0 0 1-7.6 0" fill="none" stroke={C.line} strokeWidth={2.2} strokeLinecap="round" />
        <rect x={2} y={38} width={24} height={16} rx={2.5} fill={C.paper} />
        <path d="m2.8 39.5 11.2 7.5 11.2-7.5" fill="none" stroke={C.paper2} strokeWidth={1.8} strokeLinejoin="round" />
        <circle cx={22.5} cy={50.5} r={4.2} fill={C.bad} />
        <rect x={21.8} y={48} width={1.4} height={3} rx={0.7} fill={C.paper} />
        <circle cx={22.5} cy={52.6} r={0.75} fill={C.paper} />
      </g>
      <g className="e-pop">
        <path d="M58 20 86 30v26c0 19-12 33-28 41-16-8-28-22-28-41V30Z" fill={C.main} />
        <path d="M58 20 86 30v26c0 19-12 33-28 41Z" fill={C.deep} />
        <circle cx={58} cy={52} r={6.5} fill={C.paper} />
        <path d="M54.6 55.5 52.5 71h11l-2.1-15.5Z" fill={C.paper} />
      </g>
      <Sparkle x={88} y={58} size={5} d={0.9} color={C.accent} />
      <g className="i-bounce-off" style={m({ dx: -9, t: 3 })}>
        <g transform="rotate(-90 103 62)">
          <g stroke={C.line} strokeWidth={1.8} strokeLinecap="round" fill="none">
            <path d="M95 58h-6M95 64h-7M95 70h-6M111 58h6M111 64h7M111 70h6" />
            <path d="M101 47c-1-4-3.5-6.5-7-6.5M105 47c1-4 3.5-6.5 7-6.5" />
          </g>
          <ellipse cx={103} cy={64} rx={9} ry={11} fill={C.bad} />
          <path d="M103 53v22" stroke={C.ink} strokeWidth={1.2} strokeOpacity={0.45} />
          <circle cx={99} cy={62} r={1.8} fill={C.paper} fillOpacity={0.6} />
          <circle cx={107} cy={68} r={1.8} fill={C.paper} fillOpacity={0.6} />
          <circle cx={103} cy={51} r={5.2} fill={C.ink} />
        </g>
      </g>
      <Sparkle x={100} y={20} size={4} d={1.5} />
    </g>
  );
}

/** Datenschutz: Ausweis mit geschwärzter Zeile, Schloss und EU-Sternenkranz */
export function Datenschutz() {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return [93 + Math.cos(a) * 14, 26 + Math.sin(a) * 14] as const;
  });
  return (
    <g>
      <Shadow rx={48} />
      <g className="e-rise">
        <rect x={8} y={32} width={68} height={48} rx={7} fill={C.paper} />
        <path d="M8 39a7 7 0 0 1 7-7h54a7 7 0 0 1 7 7v4H8Z" fill={C.main} />
        <circle cx={27} cy={60} r={10.5} fill={C.tint} />
        <circle cx={27} cy={57} r={4.2} fill={C.main} />
        <path d="M19.5 68.5a7.5 6.5 0 0 1 15 0" fill={C.main} />
        <rect x={43} y={52} width={25} height={3.6} rx={1.8} fill={C.paper2} />
        <rect className="i-type" style={m({ t: 4.4, d: 0.4 })} x={43} y={59} width={19} height={3.6} rx={1.8} fill={C.ink2} />
        <rect x={43} y={66} width={22} height={3.6} rx={1.8} fill={C.paper2} />
      </g>
      <g className="i-spin" style={m({ t: 26 })}>
        {stars.map(([x, y], i) => (
          <path key={i} d={starPath(x, y, 2.4)} fill={C.accent} />
        ))}
      </g>
      <g className="e-pop" style={m({ d: 0.25 })}>
        <path
          className="i-unlock"
          style={m({ dy: -5, t: 3.8, d: 0.6 })}
          d="M79 70v-8a11 11 0 0 1 22 0v8"
          fill="none"
          stroke={C.ink2}
          strokeWidth={4.6}
        />
        <rect x={72} y={68} width={36} height={30} rx={6.5} fill={C.main} />
        <path d="M90 68h11.5a6.5 6.5 0 0 1 6.5 6.5v17a6.5 6.5 0 0 1-6.5 6.5H90Z" fill={C.deep} />
        <circle cx={90} cy={80.5} r={3.4} fill={C.paper} />
        <rect x={88.4} y={81} width={3.2} height={8.5} rx={1.6} fill={C.paper} />
      </g>
    </g>
  );
}

/** Datensicherung & Verfügbarkeit: Server, kreisende Sicherung, Cloud mit Haken */
export function Datensicherung() {
  return (
    <g>
      <Shadow rx={30} cy={104} />
      <SyncRing cx={60} cy={62} r={42} color={C.light} width={4.2} style={m({ t: 12 })} />
      <g className="e-pop">
        {[40, 57, 74].map((y, i) => (
          <g key={y}>
            <rect x={42} y={y} width={36} height={14} rx={4} fill={i === 2 ? C.deep : C.main} />
            <rect x={47} y={y + 5} width={15} height={4} rx={2} fill={i === 2 ? C.main : C.deep} />
            <circle className="i-blink" style={m({ d: i * 0.45, t: 1.4 })} cx={68} cy={y + 7} r={1.8} fill={C.good} />
            <circle cx={73} cy={y + 7} r={1.8} fill={C.accent} />
          </g>
        ))}
      </g>
      <g className="i-float" style={m({ t: 4.6, d: 0.3 })}>
        <circle cx={95} cy={22} r={7.5} fill={C.paper} />
        <circle cx={104} cy={17} r={9.5} fill={C.paper} />
        <circle cx={113} cy={23} r={6.5} fill={C.paper} />
        <rect x={95} y={20} width={18} height={9.5} fill={C.paper} />
        <path
          className="i-redraw"
          style={m({ t: 4 })}
          pathLength={1}
          d="m99.5 21 3.4 3.4 6.4-6.6"
          fill="none"
          stroke={C.good}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Sparkle x={14} y={20} size={4} d={0.7} />
    </g>
  );
}

/** Qualität & Übergabe: Checkliste hakt sich ab, Medaille */
export function Qualitaet() {
  return (
    <g>
      <Shadow rx={44} />
      <rect x={18} y={16} width={60} height={86} rx={7} fill={C.deep} />
      <rect x={23.5} y={24} width={49} height={73} rx={3.5} fill={C.paper} />
      <rect x={36} y={11} width={24} height={11} rx={4} fill={C.mute} />
      <rect x={42} y={8} width={12} height={6} rx={3} fill={C.mute} />
      {[40, 57, 74].map((y, i) => (
        <g key={y}>
          <rect x={29.5} y={y - 5.5} width={11} height={11} rx={3} fill={C.tint} />
          <path
            className="i-redraw"
            style={m({ d: i * 0.5, t: 4.5 })}
            pathLength={1}
            d={`M31.7 ${y + 0.2}l2.7 2.7 5.2-6`}
            fill="none"
            stroke={C.good}
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x={45} y={y - 3.5} width={21} height={3.4} rx={1.7} fill={C.paper2} />
          <rect x={45} y={y + 1.5} width={14} height={3} rx={1.5} fill={C.paper2} fillOpacity={0.7} />
        </g>
      ))}
      <g className="i-sway" style={m({ o: 'center top', r: 5, t: 3.6 })}>
        <path d="M86 74 81 101l7-4 4.5 5.5 4-26Z" fill={C.main} />
        <path d="M102 74l5 27-7-4-4.5 5.5-4-26Z" fill={C.deep} />
        <circle cx={94} cy={68} r={15} fill={C.accent} />
        <circle cx={94} cy={68} r={10.5} fill={C.accentDeep} />
        <path d={starPath(94, 68, 7)} fill={C.paper} />
      </g>
      <Sparkle x={106} y={44} size={4.5} />
      <Sparkle x={10} y={30} size={3.5} d={1.2} />
    </g>
  );
}
