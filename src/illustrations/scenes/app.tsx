/** Illustrationen für Lerneinheiten, Bereiche der App und Zustände (leer, geschafft, nicht gefunden) */
import { C, m, Pencil, Shadow, Sparkle, starPath, SyncRing } from '../kit';

/* ---------- Lerneinheiten ---------- */

/** Lektion: Folienstapel mit Weiter-Knopf */
export function Lektion() {
  return (
    <g>
      <Shadow rx={40} />
      <rect x={26} y={16} width={82} height={58} rx={8} fill={C.light} />
      <g className="e-rise">
        <rect x={12} y={26} width={84} height={62} rx={8} fill={C.paper} />
        <rect x={21} y={35} width={34} height={5.5} rx={2.75} fill={C.main} />
        <rect x={21} y={47} width={36} height={30} rx={4} fill={C.tint} />
        <path d="M23 75 33 61l7 8 5-6 10 12Z" fill={C.main} />
        <circle className="i-pulse" style={m({ s: 1.2 })} cx={49} cy={54} r={3.6} fill={C.accent} />
        <rect x={62} y={49} width={26} height={3.6} rx={1.8} fill={C.paper2} />
        <rect x={62} y={56} width={20} height={3.6} rx={1.8} fill={C.paper2} />
        <rect x={62} y={63} width={24} height={3.6} rx={1.8} fill={C.paper2} />
        <circle cx={48} cy={82} r={1.6} fill={C.main} />
        <circle cx={54} cy={82} r={1.6} fill={C.mute} />
        <circle cx={60} cy={82} r={1.6} fill={C.mute} />
      </g>
      <g className="e-pop" style={m({ d: 0.3 })}>
        <circle cx={96} cy={86} r={12.5} fill={C.deep} />
        <path
          className="i-nudge"
          style={m({ dx: 2.5 })}
          d="m93 80.5 5.5 5.5-5.5 5.5"
          fill="none"
          stroke={C.paper}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/** Lernkarten: Stapel, oberste Karte dreht sich von Frage zu Antwort */
export function Karten() {
  return (
    <g>
      <Shadow rx={36} />
      <rect x={40} y={20} width={50} height={68} rx={8} fill={C.light} transform="rotate(12 65 54)" />
      <rect x={36} y={20} width={50} height={68} rx={8} fill={C.main} transform="rotate(-7 61 54)" />
      <g className="i-flip-a" style={m({ t: 5 })}>
        <rect x={32} y={22} width={50} height={70} rx={8} fill={C.paper} />
        <text x={57} y={68} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.main}>
          ?
        </text>
      </g>
      <g className="i-flip-b" style={m({ t: 5 })}>
        <rect x={32} y={22} width={50} height={70} rx={8} fill={C.deep} />
        <rect x={41} y={44} width={32} height={4} rx={2} fill={C.paper} />
        <rect x={41} y={53} width={24} height={4} rx={2} fill={C.paper} fillOpacity={0.7} />
        <rect x={41} y={62} width={28} height={4} rx={2} fill={C.paper} fillOpacity={0.7} />
      </g>
      <Sparkle x={98} y={22} size={5} />
      <Sparkle x={20} y={40} size={3.5} d={1.3} />
    </g>
  );
}

/** Quiz: Antwortkarte mit gewählter Option und Haken */
export function Quiz() {
  return (
    <g>
      <Shadow rx={40} />
      <g className="e-rise">
        <rect x={14} y={14} width={80} height={86} rx={8} fill={C.paper} />
        <rect x={22} y={24} width={42} height={5.5} rx={2.75} fill={C.main} />
        <rect x={22} y={33} width={28} height={3.4} rx={1.7} fill={C.paper2} />
        {[50, 66, 82].map((y, i) => {
          const on = i === 1;
          return (
            <g key={y}>
              <rect x={22} y={y - 6.5} width={64} height={13} rx={6.5} fill={on ? C.tint : C.paper2} fillOpacity={on ? 1 : 0.6} />
              <circle cx={29.5} cy={y} r={3.4} fill={on ? C.main : C.paper} stroke={on ? 'none' : C.mute} strokeWidth={1.6} />
              <rect x={37} y={y - 1.7} width={on ? 34 : 28} height={3.4} rx={1.7} fill={on ? C.main : C.mute} />
            </g>
          );
        })}
      </g>
      <g className="e-pop" style={m({ d: 0.35 })}>
        <g className="i-pulse" style={m({ t: 2.8 })}>
          <circle cx={93} cy={88} r={14} fill={C.good} />
          <path
            className="i-redraw"
            style={m({ t: 4 })}
            pathLength={1}
            d="m86.5 88 4.5 4.5 8.5-9"
            fill="none"
            stroke={C.paper}
            strokeWidth={3.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
}

/** Wiederholen: Glühbirne, um die Pfeile kreisen */
export function Wiederholen() {
  return (
    <g>
      <SyncRing cx={60} cy={58} r={44} color={C.main} width={4.4} style={m({ t: 9 })} />
      <circle className="i-pulse" style={m({ s: 1.18, t: 2.4 })} cx={60} cy={52} r={25} fill={C.accent} fillOpacity={0.2} />
      <g className="i-float" style={m({ t: 4 })}>
        <circle cx={60} cy={50} r={19} fill={C.accent} />
        <path d="M47 58c3 6 5 9 5.5 15h15c.5-6 2.5-9 5.5-15Z" fill={C.accent} />
        <path
          d="M60 31a19 19 0 0 1 19 19"
          fill="none"
          stroke="#fff"
          strokeOpacity={0.45}
          strokeWidth={4}
          strokeLinecap="round"
          transform="rotate(200 60 50)"
        />
        <path
          d="m53 58 3.5-5 3.5 5 3.5-5 3.5 5"
          fill="none"
          stroke={C.accentDeep}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x={51.5} y={73} width={17} height={5} rx={2} fill={C.mute} />
        <rect x={53} y={79} width={14} height={4.5} rx={2} fill={C.mute} />
        <rect x={56} y={84.5} width={8} height={3.5} rx={1.75} fill={C.ink2} />
      </g>
    </g>
  );
}

/* ---------- Bereiche ---------- */

export type DayPhase = 'morgen' | 'tag' | 'abend';

/** Start: Schreibtisch mit Laptop, Pflanze und Tasse – Fenster je nach Tageszeit */
export function Start({ phase }: { phase: DayPhase }) {
  const night = phase === 'abend';
  return (
    <g>
      <rect x={10} y={8} width={48} height={44} rx={6} fill={C.paper2} />
      <rect x={14} y={12} width={40} height={36} rx={3} fill={night ? C.deep : C.light} />
      {phase === 'morgen' && (
        <g className="i-float" style={m({ dy: -2, t: 5 })}>
          <circle cx={42} cy={42} r={8} fill={C.accent} />
        </g>
      )}
      {phase === 'tag' && (
        <>
          <circle className="i-pulse" style={m({ s: 1.1 })} cx={40} cy={24} r={7} fill={C.accent} />
          <g className="i-drift" style={m({ dx: 6, t: 9 })}>
            <circle cx={22} cy={38} r={4} fill={C.paper} />
            <circle cx={27} cy={36} r={5} fill={C.paper} />
            <rect x={19} y={37} width={14} height={5} rx={2.5} fill={C.paper} />
          </g>
        </>
      )}
      {night && (
        <>
          <path d="M41 18a9 9 0 1 0 6 15.5A10 10 0 0 1 41 18Z" fill={C.paper} />
          <Sparkle x={22} y={22} size={2.6} />
          <Sparkle x={29} y={38} size={2} d={0.9} />
          <Sparkle x={20} y={42} size={1.8} d={1.6} />
        </>
      )}
      <rect x={32.8} y={12} width={2.4} height={36} fill={C.paper2} />
      <rect x={14} y={28.8} width={40} height={2.4} fill={C.paper2} />
      <rect x={4} y={86} width={112} height={6} rx={3} fill={C.deep} />
      <rect x={12} y={92} width={5} height={16} rx={1.5} fill={C.deep} />
      <rect x={103} y={92} width={5} height={16} rx={1.5} fill={C.deep} />
      <g className="i-sway" style={m({ o: 'center bottom', r: 4, t: 4.5 })}>
        <path d="M24 74c-8-4-10.5-13-6.5-18.5 6 3.5 8.5 11 6.5 18.5Z" fill={C.main} />
        <path d="M24 74c4-9.5 9.5-13.5 14-13.5 0 8-6 13-14 13.5Z" fill={C.deep} />
        <path d="M24 74c-2-10 0-19 4.5-23.5C31.5 58 29 67.5 24 74Z" fill={C.light} />
      </g>
      <path d="M16 73h16l-2 13H18Z" fill={C.light} />
      <path d="M16 73h16l-.4 3H16.4Z" fill={C.deep} fillOpacity={0.3} />
      <g className="e-rise">
        <rect x={44} y={50} width={48} height={33} rx={4} fill={C.ink} />
        <rect x={47.5} y={53.5} width={41} height={26} rx={2} fill={night ? C.deep : C.main} />
        <rect x={52} y={58.5} width={18} height={3} rx={1.5} fill={C.paper} fillOpacity={0.9} />
        <rect x={52} y={64.5} width={28} height={3} rx={1.5} fill={C.paper} fillOpacity={0.6} />
        <rect className="i-type" style={m({ t: 3.6 })} x={52} y={70.5} width={14} height={3} rx={1.5} fill={C.accent} />
        <path d="M39 83h58l-3 3H42Z" fill={C.paper2} />
      </g>
      <g fill="none" stroke={C.mute} strokeWidth={2} strokeLinecap="round">
        <path className="i-steam" style={m({ t: 2.8 })} d="M100.5 66c-2-2.5-2-4.5 0-7s2-4.5 0-7" />
        <path className="i-steam" style={m({ t: 2.8, d: 1.2 })} d="M106 66c-2-2.5-2-4.5 0-7s2-4.5 0-7" />
      </g>
      <rect x={97} y={70} width={13} height={16} rx={3} fill={C.paper} />
      <rect x={97} y={75} width={13} height={3.4} fill={C.main} />
      <path d="M110 73.5h1.5a4.5 4.5 0 0 1 0 9H110" fill="none" stroke={C.paper} strokeWidth={2.4} />
    </g>
  );
}

export const StartMorgen = () => <Start phase="morgen" />;
export const StartTag = () => <Start phase="tag" />;
export const StartAbend = () => <Start phase="abend" />;

/** Lernen: Bücherstapel in den drei Teilfarben, darüber eine Idee */
export function Lernen() {
  const books = [
    { x: 14, y: 86, w: 80, c: C.p2 },
    { x: 24, y: 72, w: 68, c: C.p3 },
    { x: 18, y: 58, w: 72, c: C.p1 },
  ];
  return (
    <g>
      <Shadow rx={48} />
      {books.map((b, i) => (
        <g key={i} className="e-rise" style={m({ d: (2 - i) * 0.08 })}>
          <rect x={b.x} y={b.y} width={b.w} height={14} rx={3.5} fill={b.c} />
          <rect x={b.x + 6} y={b.y} width={3.5} height={14} fill="#fff" fillOpacity={0.3} />
          <rect x={b.x + b.w - 10} y={b.y} width={3.5} height={14} fill="#fff" fillOpacity={0.3} />
          <rect x={b.x + 16} y={b.y + 5.5} width={b.w * 0.35} height={3} rx={1.5} fill="#fff" fillOpacity={0.45} />
        </g>
      ))}
      <g className="i-float" style={m({ t: 4.2 })}>
        <circle className="i-pulse" style={m({ s: 1.2, t: 2.4 })} cx={60} cy={26} r={20} fill={C.accent} fillOpacity={0.22} />
        <circle cx={60} cy={25} r={12.5} fill={C.accent} />
        <path d="M51.5 30c2 4 3.5 6 3.8 10h9.4c.3-4 1.8-6 3.8-10Z" fill={C.accent} />
        <path
          d="m55.5 30 2.2-3 2.3 3 2.3-3 2.2 3"
          fill="none"
          stroke={C.accentDeep}
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x={54.5} y={40} width={11} height={3.6} rx={1.6} fill={C.mute} />
        <rect x={56} y={44.5} width={8} height={3} rx={1.5} fill={C.mute} />
      </g>
      <g stroke={C.accent} strokeWidth={2.4} strokeLinecap="round">
        <path className="i-blink" style={m({ t: 2.2 })} d="M38 16l-4-3" />
        <path className="i-blink" style={m({ t: 2.2, d: 0.5 })} d="M82 16l4-3" />
        <path className="i-blink" style={m({ t: 2.2, d: 1 })} d="M36 30h-5" />
        <path className="i-blink" style={m({ t: 2.2, d: 1.5 })} d="M84 30h5" />
      </g>
      <Sparkle x={104} y={50} size={4} d={0.6} />
    </g>
  );
}

/** Üben: Gehirn beim Hanteltraining */
export function Ueben() {
  return (
    <g>
      <Shadow rx={34} />
      <g className="i-lift" style={m({ dy: -7, t: 2.4 })}>
        <g fill="none" stroke={C.ink2} strokeWidth={4} strokeLinecap="round">
          <path d="M42 70c-12-4-16-18-12-36" />
          <path d="M78 70c12-4 16-18 12-36" />
        </g>
        <rect x={16} y={30} width={88} height={4.4} rx={2.2} fill={C.ink2} />
        <rect x={10} y={20} width={9} height={24} rx={3} fill={C.deep} />
        <rect x={19} y={24} width={6} height={16} rx={2} fill={C.main} />
        <rect x={101} y={20} width={9} height={24} rx={3} fill={C.deep} />
        <rect x={95} y={24} width={6} height={16} rx={2} fill={C.main} />
      </g>
      <g className="e-pop">
        <g fill={C.light}>
          <circle cx={45} cy={66} r={16} />
          <circle cx={60} cy={57} r={17} />
          <circle cx={75} cy={66} r={16} />
          <circle cx={51} cy={80} r={13} />
          <circle cx={69} cy={80} r={13} />
        </g>
        <g fill="none" stroke={C.main} strokeWidth={2.4} strokeLinecap="round">
          <path d="M60 42c-3 4-3 9 0 13" />
          <path d="M38 58c4-5 10-5 14-1" />
          <path d="M47 50c1-3 4-5 7-4" />
          <path d="M69 47c4-1 8 2 8 6" />
          <path d="M80 58c3 2 4 6 3 9" />
          <path d="M33 68c2 3 5 4 8 3" />
          <path d="M44 85c3 1 6 0 7-3" />
          <path d="M70 86c3 0 5-2 6-5" />
          <path d="M84 73c-1 3-3 5-6 5" />
        </g>
        <circle cx={52} cy={70} r={2.4} fill={C.ink} />
        <circle cx={68} cy={70} r={2.4} fill={C.ink} />
        <path d="M55 77c3 3 7 3 10 0" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={46} cy={77} r={3} fill={C.bad} fillOpacity={0.3} />
        <circle cx={74} cy={77} r={3} fill={C.bad} fillOpacity={0.3} />
      </g>
      <path
        className="i-fall"
        style={m({ dy: 10, r: 0, t: 2.4, d: 0.6 })}
        d="M89 50c2.5 3 4 5 4 7a4 4 0 0 1-8 0c0-2 1.5-4 4-7Z"
        fill={C.p2}
        fillOpacity={0.75}
      />
      <Sparkle x={104} y={70} size={4} d={1} />
    </g>
  );
}

/** Prüfung: Doktorhut über einer Urkunde */
export function Pruefung() {
  return (
    <g>
      <Shadow rx={44} />
      <g className="e-rise" style={m({ d: 0.1 })}>
        <rect x={24} y={72} width={68} height={22} fill={C.paper} />
        <ellipse cx={24} cy={83} rx={5.5} ry={11} fill={C.paper2} />
        <ellipse cx={92} cy={83} rx={5.5} ry={11} fill={C.paper} />
        <ellipse cx={92} cy={83} rx={2.4} ry={5.5} fill={C.paper2} />
        <rect x={34} y={79} width={22} height={3} rx={1.5} fill={C.paper2} />
        <rect x={34} y={85} width={14} height={3} rx={1.5} fill={C.paper2} />
        <rect x={64} y={72} width={8} height={22} fill={C.main} />
        <path d="M64.5 96 61 107l4.5-2.5L68 108l1-11Z" fill={C.deep} />
        <path d="M71.5 96 75 107l-4.5-2.5L68 108l-1-11Z" fill={C.main} />
        <circle cx={68} cy={95} r={6} fill={C.accent} />
        <path d={starPath(68, 95, 3.4)} fill={C.accentDeep} />
      </g>
      <g className="i-float" style={m({ t: 4.4 })}>
        <path d="M40 38v12c0 6.5 40 6.5 40 0V38l-20 8Z" fill={C.ink2} />
        <path d="M60 16 100 31 60 46 20 31Z" fill={C.ink} />
        <path d="M60 31 92 34" stroke={C.accent} strokeWidth={2} strokeLinecap="round" />
        <g className="i-sway" style={m({ o: 'center top', r: 9, t: 3 })}>
          <path d="M92 34v14" stroke={C.accent} strokeWidth={2} strokeLinecap="round" />
          <path d="M89 47h6l1 10h-8Z" fill={C.accent} />
        </g>
        <circle cx={60} cy={31} r={2.8} fill={C.accent} />
      </g>
      <Sparkle x={16} y={56} size={4.5} />
      <Sparkle x={104} y={60} size={3.5} d={1.2} />
    </g>
  );
}

/** Probeklausur: Aufgabenblatt mit Stift und Stoppuhr */
export function Probeklausur() {
  return (
    <g>
      <Shadow rx={46} />
      <g className="e-rise">
        <rect x={16} y={10} width={62} height={90} rx={6} fill={C.paper} />
        <rect x={24} y={19} width={30} height={5.5} rx={2.75} fill={C.main} />
        {[33, 48, 63, 78].map((y, i) => (
          <g key={y}>
            <rect x={24} y={y} width={10} height={8} rx={2.5} fill={C.tint} />
            <text x={29} y={y + 6.2} textAnchor="middle" fontSize={5.5} fontWeight={800} fill={C.main}>
              {i + 1}
            </text>
            <rect x={38} y={y + 0.5} width={30} height={3} rx={1.5} fill={C.paper2} />
            <rect x={38} y={y + 5} width={i === 3 ? 12 : 22} height={3} rx={1.5} fill={C.paper2} />
          </g>
        ))}
      </g>
      <Pencil x={52} y={86} len={38} angle={-48} className="i-write" style={m({ t: 1.8 })} />
      <g className="e-pop" style={m({ d: 0.3 })}>
        <rect x={89} y={60} width={8} height={7} rx={2} fill={C.deep} />
        <rect x={86.5} y={57} width={13} height={4} rx={2} fill={C.deep} />
        <circle cx={93} cy={84} r={18} fill={C.main} />
        <circle cx={93} cy={84} r={13.5} fill={C.paper} />
        {[0, 90, 180, 270].map((a) => (
          <rect key={a} x={92.2} y={72.5} width={1.6} height={3.4} rx={0.8} fill={C.mute} transform={`rotate(${a} 93 84)`} />
        ))}
        <g className="i-spin" style={m({ t: 6 })}>
          <circle cx={93} cy={84} r={13.5} fill="none" />
          <path d="M93 84V73.5" stroke={C.bad} strokeWidth={2.2} strokeLinecap="round" />
        </g>
        <circle cx={93} cy={84} r={2.2} fill={C.ink} />
      </g>
    </g>
  );
}

/** Lernplan: Kalender füllt sich mit Haken, am Ende die Zielfahne */
export function Lernplan() {
  const cells: [number, number][] = [];
  [47, 62, 77].forEach((y) => [18.5, 35.5, 52.5, 69.5].forEach((x) => cells.push([x, y])));
  return (
    <g>
      <Shadow rx={50} />
      <rect x={12} y={22} width={78} height={78} rx={8} fill={C.paper} />
      <path d="M12 30a8 8 0 0 1 8-8h62a8 8 0 0 1 8 8v10H12Z" fill={C.main} />
      <rect x={28} y={15} width={4.5} height={13} rx={2.25} fill={C.ink2} />
      <rect x={69.5} y={15} width={4.5} height={13} rx={2.25} fill={C.ink2} />
      {cells.map(([x, y], i) => {
        const done = i < 6;
        const today = i === 6;
        return (
          <g key={i}>
            <rect
              className={today ? 'i-pulse' : undefined}
              style={today ? m({ s: 1.12 }) : undefined}
              x={x}
              y={y}
              width={14}
              height={12.5}
              rx={3}
              fill={today ? C.accent : done ? C.tint : C.paper2}
              fillOpacity={done || today ? 1 : 0.6}
            />
            {done && (
              <path
                className="e-draw"
                style={m({ d: 0.15 + i * 0.12 })}
                pathLength={1}
                d={`M${x + 4} ${y + 6.5}l2.4 2.4 4-4.6`}
                fill="none"
                stroke={C.good}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        );
      })}
      <path d="M96 106c2-6 6-9 9-9s7 3 9 9Z" fill={C.light} />
      <path d="M105 98V34" stroke={C.ink2} strokeWidth={2.6} strokeLinecap="round" />
      <path className="i-flag" d="M105 35h13l-4 6 4 6h-13Z" fill={C.deep} />
      <Sparkle x={112} y={22} size={4} d={0.8} />
    </g>
  );
}

/* ---------- Zustände ---------- */

/** Nicht gefunden: Karte mit gestricheltem Weg und pendelndem Kompass */
export function NichtGefunden() {
  return (
    <g>
      <Shadow rx={48} />
      <path d="M10 30 38 22v70l-28 8Z" fill={C.tint} />
      <path d="M38 22l28 8v70l-28-8Z" fill={C.paper} />
      <path d="M66 30l28-8v70l-28 8Z" fill={C.tint} />
      <path
        className="i-flow"
        style={m({ t: 3 })}
        pathLength={100}
        d="M18 88c8-14 20-4 26-18s16-20 26-16 12-14 18-22"
        fill="none"
        stroke={C.main}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
      <path d="M83 26l8 8M91 26l-8 8" stroke={C.bad} strokeWidth={3} strokeLinecap="round" />
      <g className="e-pop" style={m({ d: 0.2 })}>
        <circle cx={92} cy={82} r={19} fill={C.deep} />
        <circle cx={92} cy={82} r={14.5} fill={C.paper} />
        <g className="i-swing" style={m({ r: 32, t: 4.2 })}>
          <circle cx={92} cy={82} r={12} fill="none" />
          <path d="M92 70.5l4 11.5h-8Z" fill={C.bad} />
          <path d="M92 93.5l4-11.5h-8Z" fill={C.mute} />
        </g>
        <circle cx={92} cy={82} r={2.2} fill={C.ink} />
      </g>
      <g className="i-float" style={m({ t: 3.6 })}>
        <circle cx={104} cy={14} r={11} fill={C.main} />
        <text x={104} y={19.5} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.paper}>
          ?
        </text>
      </g>
    </g>
  );
}

/** Geschafft: Pokal mit Konfetti */
export function Geschafft() {
  const confetti: [number, number, string, number][] = [
    [22, 18, C.p1, 20],
    [36, 8, C.p2, -30],
    [84, 10, C.p3, 40],
    [100, 24, C.accent, -10],
    [14, 42, C.p3, 60],
    [106, 46, C.p1, 15],
    [60, 4, C.accent, 0],
  ];
  return (
    <g>
      <Shadow rx={34} />
      {confetti.map(([x, y, c, r], i) => (
        <g key={i} className="i-fall" style={m({ d: i * 0.37, t: 3.2, dy: 16, r: 200 })}>
          <rect x={x - 2.5} y={y - 1.5} width={5} height={3} rx={1} fill={c} transform={`rotate(${r} ${x} ${y})`} />
        </g>
      ))}
      <g className="e-pop">
        <g fill="none" strokeWidth={4.5} strokeLinecap="round">
          <path d="M39 36h-8c-5 0-5 16 11 20" stroke={C.accent} />
          <path d="M81 36h8c5 0 5 16-11 20" stroke={C.accentDeep} />
        </g>
        <path d="M38 28h44v20c0 14-9.5 23-22 23s-22-9-22-23Z" fill={C.accent} />
        <path d="M60 28h22v20c0 14-9.5 23-22 23Z" fill={C.accentDeep} />
        <path d={starPath(60, 47, 9)} fill={C.paper} />
        <rect x={55} y={70} width={10} height={10} fill={C.accentDeep} />
        <rect x={42} y={80} width={36} height={12} rx={3.5} fill={C.main} />
        <rect x={50} y={84} width={20} height={4} rx={1.5} fill={C.accent} />
      </g>
      <Sparkle x={24} y={64} size={4.5} d={0.4} />
      <Sparkle x={98} y={66} size={5} d={1.1} />
    </g>
  );
}

/** Prüfungsarchiv: Ordner mit Blättern, Schild für „bleibt privat“ */
export function Archiv() {
  return (
    <g>
      <Shadow rx={46} />
      <path d="M12 32a5 5 0 0 1 5-5h22l6 6h56a5 5 0 0 1 5 5v58a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5Z" fill={C.deep} />
      <g className="i-float" style={m({ dy: -5, t: 3.4, d: 0.4 })}>
        <rect x={22} y={26} width={48} height={50} rx={3} fill={C.paper2} transform="rotate(-6 46 51)" />
      </g>
      <g className="i-float" style={m({ dy: -4, t: 3.4 })}>
        <rect x={36} y={20} width={52} height={54} rx={3} fill={C.paper} />
        <rect x={43} y={28} width={22} height={4} rx={2} fill={C.main} />
        <rect x={43} y={36} width={36} height={3} rx={1.5} fill={C.paper2} />
        <rect x={43} y={42} width={30} height={3} rx={1.5} fill={C.paper2} />
      </g>
      <path d="M10 52a5 5 0 0 1 5-5h91a5 5 0 0 1 5 5.5l-4 39a5 5 0 0 1-5 4.5H19a5 5 0 0 1-5-4.5Z" fill={C.main} />
      <rect x={22} y={58} width={24} height={4} rx={2} fill={C.paper} fillOpacity={0.5} />
      <g className="e-pop" style={m({ d: 0.3 })}>
        <path d="M96 70l12 4.5v9.5c0 7.5-5 12.5-12 15.5-7-3-12-8-12-15.5v-9.5Z" fill={C.good} />
        <path
          d="m90.5 84 3.8 3.8 6.6-7.3"
          fill="none"
          stroke={C.paper}
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/** Fehlerheft: Notizblock mit Kreuzen und Haken */
export function Fehlerheft() {
  return (
    <g>
      <Shadow rx={42} />
      <rect x={22} y={12} width={68} height={90} rx={7} fill={C.main} />
      <rect x={28} y={16} width={58} height={82} rx={4} fill={C.paper} />
      <path d="M36 16v82" stroke={C.bad} strokeOpacity={0.4} strokeWidth={1.2} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={19} y={22 + i * 9.5} width={11} height={4.2} rx={2.1} fill={C.ink2} />
      ))}
      {[32, 50, 68, 86].map((y, i) => (
        <g key={y}>
          {i % 2 === 0 ? (
            <path d={`M41 ${y - 3.5}l6 6m0-6-6 6`} stroke={C.bad} strokeWidth={2.6} strokeLinecap="round" />
          ) : (
            <path
              className="i-redraw"
              style={m({ d: i * 0.4, t: 4 })}
              pathLength={1}
              d={`M40.5 ${y}l2.6 2.6 5-5.8`}
              fill="none"
              stroke={C.good}
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x={52} y={y - 1.5} width={i % 2 === 0 ? 26 : 22} height={3} rx={1.5} fill={C.paper2} />
        </g>
      ))}
      <Pencil x={74} y={82} len={40} angle={-50} className="i-write" style={m({ t: 2 })} />
    </g>
  );
}

/** Inhalt folgt: Baustellen-Absperrung mit Warnlicht */
export function Baustelle() {
  return (
    <g>
      <Shadow rx={50} />
      <rect x={26} y={60} width={5} height={38} fill={C.ink2} />
      <rect x={89} y={60} width={5} height={38} fill={C.ink2} />
      <rect x={20} y={96} width={17} height={5} rx={2} fill={C.ink2} />
      <rect x={83} y={96} width={17} height={5} rx={2} fill={C.ink2} />
      <rect x={18} y={46} width={84} height={17} rx={4} fill={C.accent} />
      {[33, 51, 69, 87].map((x) => (
        <path key={x} d={`M${x} 46h9l-8 17h-9Z`} fill={C.ink} />
      ))}
      <rect x={56} y={37} width={8} height={9} rx={1.5} fill={C.ink2} />
      <circle className="i-pulse" style={m({ s: 1.35, t: 1.4 })} cx={60} cy={32} r={10} fill={C.accent} fillOpacity={0.3} />
      <circle className="i-blink" style={m({ t: 1.4 })} cx={60} cy={32} r={6} fill={C.accent} />
      <g className="e-pop" style={m({ d: 0.2 })}>
        <path d="M6 101 14.5 70h3l8.5 31Z" fill={C.accentDeep} />
        <path d="M11 83h11l1.8 6.5H9.2Z" fill={C.paper} />
        <rect x={3} y={99} width={26} height={5} rx={2.5} fill={C.ink2} />
      </g>
      <Sparkle x={106} y={24} size={3.5} d={0.6} />
    </g>
  );
}

/** Nichts zu tun: Tasse mit aufsteigendem Dampf und Herz */
export function Pause() {
  return (
    <g>
      <ellipse cx={58} cy={100} rx={40} ry={6} fill={C.light} />
      <g fill="none" stroke={C.mute} strokeWidth={2.6} strokeLinecap="round">
        <path className="i-steam" style={m({ t: 3 })} d="M46 44c-3-3.5-3-6.5 0-10s3-6.5 0-10" />
        <path className="i-steam" style={m({ t: 3, d: 1.4 })} d="M70 44c-3-3.5-3-6.5 0-10s3-6.5 0-10" />
      </g>
      <path
        className="i-steam"
        style={m({ t: 3, d: 0.7 })}
        d="M58 40c-1.2-1.6-5.5-4-5.5-7.4a3 3 0 0 1 5.5-1.6 3 3 0 0 1 5.5 1.6C63.5 36 59.2 38.4 58 40Z"
        fill={C.bad}
        fillOpacity={0.75}
      />
      <g className="e-rise">
        <path d="M86 60h4a10 10 0 0 1 0 20h-6" fill="none" stroke={C.main} strokeWidth={5.5} />
        <path d="M32 54h52v22c0 14-11 22-26 22s-26-8-26-22Z" fill={C.main} />
        <path d="M58 54h26v22c0 14-11 22-26 22Z" fill={C.deep} />
        <ellipse cx={58} cy={54} rx={26} ry={5.5} fill={C.deep} />
        <ellipse cx={58} cy={54.5} rx={22.5} ry={4} fill={C.skin3} />
        <rect x={40} y={66} width={14} height={3.4} rx={1.7} fill={C.paper} fillOpacity={0.45} />
      </g>
    </g>
  );
}

/** Ersatz, wenn ein Thema (noch) keine eigene Illustration hat: aufgeschlagenes Buch */
export function Thema() {
  return (
    <g>
      <Shadow rx={46} />
      <path d="M12 40v52c18-4 34-2 48 6 14-8 30-10 48-6V40Z" fill={C.deep} />
      <path d="M60 36C48 29 32 28 18 31v56c15-3 29-1 42 6Z" fill={C.paper} />
      <path d="M60 36c12-7 28-8 42-5v56c-15-3-29-1-42 6Z" fill={C.paper2} />
      <g fill={C.tint}>
        <rect x={26} y={44} width={24} height={3.4} rx={1.7} />
        <rect x={26} y={52} width={20} height={3.4} rx={1.7} />
        <rect x={26} y={60} width={24} height={3.4} rx={1.7} />
        <rect x={26} y={68} width={16} height={3.4} rx={1.7} />
      </g>
      <rect x={70} y={44} width={22} height={18} rx={3} fill={C.light} />
      <rect x={70} y={68} width={20} height={3.4} rx={1.7} fill={C.paper} />
      <path className="i-sway" style={m({ o: 'center top', r: 4 })} d="M84 31v24l4-3.5 4 3.5V30Z" fill={C.accent} />
      <Sparkle x={60} y={16} size={5} />
      <Sparkle x={104} y={20} size={3.5} d={1} />
      <Sparkle x={14} y={22} size={3} d={1.8} />
    </g>
  );
}

/** Kann-Liste: Liste mit Haken, daneben jemand, der sich freut („Kann ich!“) */
export function KannListe() {
  const rows = [
    { y: 44, w: [24, 16], state: 'done' },
    { y: 58, w: [19, 22], state: 'done' },
    { y: 72, w: [25, 12], state: 'now' },
    { y: 86, w: [17, 14], state: 'open' },
  ] as const;
  return (
    <g>
      <Shadow rx={50} />
      <rect x={10} y={18} width={54} height={80} rx={7} fill={C.paper} />
      <path d="M10 25a7 7 0 0 1 7-7h40a7 7 0 0 1 7 7v7H10Z" fill={C.main} />
      <rect x={17} y={23.3} width={22} height={3.6} rx={1.8} fill={C.paper} fillOpacity={0.85} />
      {rows.map((r, i) => (
        <g key={r.y}>
          <circle cx={20} cy={r.y} r={4.8} fill={r.state === 'done' ? C.good : C.tint} />
          {r.state === 'done' && (
            <path
              d={`M17.7 ${r.y}l1.6 1.7 3.1-3.5`}
              fill="none"
              stroke="#fff"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {r.state === 'now' && (
            <path
              className="i-redraw"
              style={m({ t: 4, d: 0.4 })}
              pathLength={1}
              d={`M17.7 ${r.y}l1.6 1.7 3.1-3.5`}
              fill="none"
              stroke={C.good}
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x={29} y={r.y - 3.8} width={r.w[0]} height={3.4} rx={1.7} fill={C.paper2} />
          <rect x={29} y={r.y + 1.4} width={r.w[1]} height={2.8} rx={1.4} fill={C.paper2} fillOpacity={0.7} />
          {i < 3 && <rect x={14} y={r.y + 6.6} width={44} height={0.8} fill={C.paper2} fillOpacity={0.6} />}
        </g>
      ))}
      <path d="M70 105c0-14 8.5-22.5 20-22.5S110 91 110 105Z" fill={C.main} />
      <path d="M85.5 82.5h9v4a4.5 4.5 0 0 1-9 0Z" fill={C.skin3} />
      <g className="i-sway" style={m({ r: 9, t: 2.6 })}>
        <circle cx={103} cy={90} r={30} fill="none" />
        <path d="M103 90 109 66" stroke={C.main} strokeWidth={7.5} strokeLinecap="round" />
        <circle cx={109.6} cy={62.5} r={4.6} fill={C.skin3} />
      </g>
      <circle cx={90} cy={70.5} r={10.5} fill={C.skin3} />
      <path
        d="M79.7 69.8c-1.1-9.1 4.5-14.1 10.9-14.1 6.8 0 11.5 4.6 10.6 11.2-2.9-4.1-8.2-5.8-13.3-4.7-3.4.7-6.3 3.3-8.2 7.6Z"
        fill={C.ink}
      />
      <path d="M86 74.5q4 3.4 8 0" fill="none" stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
      <g className="e-pop" style={m({ d: 0.3, o: 'center bottom' })}>
        <g className="i-float" style={m({ t: 4 })}>
          <rect x={62} y={30} width={42} height={16} rx={8} fill={C.accent} />
          <path d="M83 45.5 86.5 52 89.5 45.5Z" fill={C.accent} />
          <text x={83} y={40.7} textAnchor="middle" fontSize={7.6} fontWeight={800} fill={C.ink}>
            Kann ich!
          </text>
        </g>
      </g>
      <Sparkle x={70} y={16} size={4.5} d={0.4} />
      <Sparkle x={114} y={40} size={3.2} d={1.3} />
    </g>
  );
}
