/** Themen aus Teil 1 · Kunde, Projekt & Wirtschaft */
import { AppWindow, C, m, Shadow, Sparkle } from '../kit';

/** Unternehmen & Markt: Firmengebäude mit Fahne, Zielscheibe mit Pfeil */
export function UnternehmenMarkt() {
  const windows: [number, number, boolean][] = [];
  [25, 36, 47].forEach((x, c) => [46, 57, 68].forEach((y, r) => windows.push([x, y, (c + r) % 3 === 1])));
  return (
    <g>
      <Shadow rx={48} />
      <rect x={58} y={56} width={28} height={48} rx={3} fill={C.light} />
      {[62, 73].map((x) =>
        [62, 72, 82].map((y) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={7} height={6} rx={1.5} fill={C.paper} fillOpacity={0.75} />
        )),
      )}
      <rect x={18} y={36} width={44} height={68} rx={4} fill={C.main} />
      <rect x={15} y={33} width={50} height={6} rx={3} fill={C.deep} />
      {windows.map(([x, y, lit], i) => (
        <rect
          key={i}
          className={lit ? 'i-blink' : undefined}
          style={lit ? m({ d: i * 0.3, t: 3.2 }) : undefined}
          x={x}
          y={y}
          width={8}
          height={7}
          rx={1.5}
          fill={lit ? C.accent : C.paper}
        />
      ))}
      <path d="M33 104V87a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v17Z" fill={C.deep} />
      <path d="M28 33V15" stroke={C.ink2} strokeWidth={2.2} strokeLinecap="round" />
      <path className="i-flag" d="M28 15.5h15l-4 4.5 4 4.5H28Z" fill={C.accent} />
      <g className="i-float" style={m({ t: 5, d: 0.4 })}>
        <circle cx={92} cy={38} r={19} fill={C.paper} />
        <circle cx={92} cy={38} r={13} fill={C.light} />
        <circle cx={92} cy={38} r={7.5} fill={C.paper} />
        <circle cx={92} cy={38} r={3.6} fill={C.deep} />
        <g className="i-shoot" style={m({ o: 'left bottom', dx: 14, dy: -14 })}>
          <g transform="rotate(-45 92 38)">
            <path d="M92 38h24" stroke={C.ink2} strokeWidth={2.6} strokeLinecap="round" />
            <path d="M110 38l6-5.5h4l-5 5.5Z" fill={C.accentDeep} />
            <path d="M110 38l6 5.5h4l-5-5.5Z" fill={C.accent} />
          </g>
        </g>
      </g>
      <Sparkle x={104} y={70} size={4} d={0.8} />
      <Sparkle x={8} y={22} size={3.5} d={1.6} />
    </g>
  );
}

/** Kundengespräch & Anforderungen: zwei Menschen im Gespräch */
export function Kundenberatung() {
  return (
    <g>
      <Shadow rx={50} cy={105} />
      {/* links */}
      <path d="M12 104c0-15 9.5-24 22-24s22 9 22 24Z" fill={C.main} />
      <path d="M29 80h10v5a5 5 0 0 1-10 0Z" fill={C.skin1} />
      <circle cx={34} cy={67} r={11.5} fill={C.skin1} />
      <path
        d="M22.6 66.5c-1.2-10 5-15.5 12-15.5 7.5 0 12.6 5 11.7 12.3-3.2-4.5-9-6.4-14.6-5.2-3.7.8-6.9 3.6-9.1 8.4Z"
        fill={C.ink}
      />
      {/* rechts */}
      <path d="M73.5 74c-1.5-14 4.5-21 12.5-21s14 7 12.5 21l.8 7.5H72.7Z" fill={C.ink2} />
      <path d="M64 104c0-14 9.5-22 22-22s22 8 22 22Z" fill={C.deep} />
      <path d="M81 82h10v4a5 5 0 0 1-10 0Z" fill={C.skin2} />
      <circle cx={86} cy={69} r={11.5} fill={C.skin2} />
      <path d="M74.6 66.5c1.6-7.5 6.4-11.2 12-11 5.5.2 9.6 4 10.9 10.5-5.3-3.8-14.6-4.4-22.9.5Z" fill={C.ink2} />
      {/* Sprechblasen */}
      <g className="e-pop" style={m({ d: 0.1, o: 'left bottom' })}>
        <g className="i-float" style={m({ t: 4.2 })}>
          <rect x={6} y={14} width={36} height={27} rx={12} fill={C.paper} />
          <path d="M18 39 15.5 48 27 39.5Z" fill={C.paper} />
          <text x={24} y={34} textAnchor="middle" fontSize={19} fontWeight={800} fill={C.main}>
            ?
          </text>
        </g>
      </g>
      <g className="e-pop" style={m({ d: 0.45, o: 'right bottom' })}>
        <g className="i-float" style={m({ t: 4.2, d: 1.4 })}>
          <rect x={58} y={8} width={52} height={31} rx={13} fill={C.main} />
          <path d="M93 37 98 46.5 85 38Z" fill={C.main} />
          <rect className="i-type" style={m({ d: 0.6, t: 4.2 })} x={67} y={18} width={34} height={4} rx={2} fill={C.paper} />
          <rect
            className="i-type"
            style={m({ d: 0.9, t: 4.2 })}
            x={67}
            y={26}
            width={22}
            height={4}
            rx={2}
            fill={C.paper}
            fillOpacity={0.75}
          />
        </g>
      </g>
    </g>
  );
}

/** Projektmanagement: Kanban-Board, eine Karte wandert weiter */
export function Projektmanagement() {
  const cols = [15, 47.5, 80];
  const pill = [C.mute, C.accent, C.good];
  const card = (x: number, y: number, fill: string, done = false, key?: string) => (
    <g key={key}>
      <rect x={x} y={y} width={21} height={13} rx={3} fill={fill} />
      <rect x={x + 3.5} y={y + 3.5} width={11} height={2.4} rx={1.2} fill={C.paper} fillOpacity={0.9} />
      <rect x={x + 3.5} y={y + 7.5} width={7} height={2.4} rx={1.2} fill={C.paper} fillOpacity={0.6} />
      {done && <circle cx={x + 16.5} cy={y + 8.5} r={2.4} fill={C.good} />}
    </g>
  );
  return (
    <g>
      <Shadow rx={46} />
      <AppWindow x={9} y={16} w={102} h={84} bar={C.deep}>
        {cols.map((x, i) => (
          <g key={x}>
            <rect x={x} y={33} width={26} height={61} rx={4} fill={C.tint} />
            <rect x={x + 3.5} y={37} width={12} height={3.5} rx={1.75} fill={pill[i]} />
          </g>
        ))}
      </AppWindow>
      <g className="e-rise" style={m({ d: 0.1 })}>
        {card(17.5, 45, C.light, false, 'a')}
        {card(17.5, 61, C.light, false, 'b')}
      </g>
      <g className="e-rise" style={m({ d: 0.2 })}>
        {card(50, 45, C.main)}
      </g>
      <g className="e-rise" style={m({ d: 0.3 })}>
        {card(82.5, 45, C.deep, true, 'c')}
        {card(82.5, 61, C.deep, true, 'd')}
      </g>
      <g className="i-move" style={m({ dx: 32.5, dy: -16, d: 0.8 })}>
        {card(17.5, 77, C.main)}
      </g>
    </g>
  );
}

/** Beschaffung & Wirtschaftlichkeit: Paket mit Preisschild, Münzstapel */
export function Beschaffung() {
  const coin = (y: number, key: string) => (
    <g key={key}>
      <rect x={84} y={y} width={24} height={5.5} fill={C.accentDeep} />
      <ellipse cx={96} cy={y + 5.5} rx={12} ry={3.8} fill={C.accentDeep} />
      <ellipse cx={96} cy={y} rx={12} ry={3.8} fill={C.accent} />
      <ellipse cx={96} cy={y} rx={7} ry={2} fill="none" stroke={C.accentDeep} strokeWidth={1.2} strokeOpacity={0.6} />
    </g>
  );
  return (
    <g>
      <Shadow rx={50} />
      <path d="M14 56h48v42H14Z" fill={C.main} />
      <path d="M14 56 27 44h48L62 56Z" fill={C.light} />
      <path d="M62 56 75 44v41L62 98Z" fill={C.deep} />
      <path d="M33 56 46 44h8L41 56Z" fill={C.tint} />
      <rect x={33} y={56} width={8} height={14} fill={C.tint} />
      <rect x={20} y={84} width={14} height={3} rx={1.5} fill={C.paper} fillOpacity={0.6} />
      <rect x={20} y={89} width={9} height={3} rx={1.5} fill={C.paper} fillOpacity={0.6} />
      <path d="M75 44c0-5 1.5-8 5.2-9.5" fill="none" stroke={C.ink2} strokeWidth={1.4} />
      <g className="i-sway" style={m({ o: 'left center', r: 7, t: 3.8 })}>
        <path d="M80 26h21a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H80l-7-9Z" fill={C.accent} />
        <circle cx={79} cy={35} r={1.9} fill={C.paper} />
        <text x={92.5} y={39.6} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.ink}>
          €
        </text>
      </g>
      {coin(93, 'a')}
      {coin(86, 'b')}
      {coin(79, 'c')}
      <g className="i-drop" style={m({ dy: 16, t: 3 })}>
        <ellipse cx={96} cy={56} rx={12} ry={3.8} fill={C.accent} />
        <ellipse cx={96} cy={56} rx={7} ry={2} fill="none" stroke={C.accentDeep} strokeWidth={1.2} strokeOpacity={0.6} />
      </g>
      <Sparkle x={10} y={30} size={4.5} />
      <Sparkle x={58} y={24} size={3.5} d={1.3} />
    </g>
  );
}
