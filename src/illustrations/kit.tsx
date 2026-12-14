/**
 * Baukasten für Illustrationen: Farben, Animations-Parameter und wiederkehrende Teile.
 *
 * Stil: flache Vektorgrafik, runde Ecken, keine Konturen. Drei Töne der Teilfarbe (light, main, deep),
 * dazu Papier, Tinte und Gelb als Akzent. Zeichenfläche 120 × 120, Boden bei y ≈ 104.
 */
import type { CSSProperties, ReactNode } from 'react';

/** Farben als CSS-Variablen (siehe illustrations.css). Hell und dunkel passen sich selbst an. */
export const C = {
  main: 'var(--ill-main)',
  deep: 'var(--ill-deep)',
  light: 'var(--ill-light)',
  tint: 'var(--ill-tint)',
  bg: 'var(--ill-bg)',
  paper: 'var(--ill-paper)',
  paper2: 'var(--ill-paper-2)',
  mute: 'var(--ill-mute)',
  ink: 'var(--ill-ink)',
  ink2: 'var(--ill-ink-2)',
  line: 'var(--ill-line)',
  accent: 'var(--ill-accent)',
  accentDeep: 'var(--ill-accent-deep)',
  good: 'var(--ill-good)',
  bad: 'var(--ill-bad)',
  shadow: 'var(--ill-shadow)',
  skin1: 'var(--ill-skin-1)',
  skin2: 'var(--ill-skin-2)',
  skin3: 'var(--ill-skin-3)',
  p1: 'var(--ill-p1)',
  p2: 'var(--ill-p2)',
  p3: 'var(--ill-p3)',
} as const;

/**
 * Parameter für eine Animation am Element.
 * d = Verzögerung (s), t = Dauer (s), o = Drehpunkt, dx/dy = Weg (Einheiten), r = Winkel (Grad), s = Skalierung
 */
export function m(p: { d?: number; t?: number; o?: string; dx?: number; dy?: number; r?: number; s?: number }): CSSProperties {
  const v: Record<string, string> = {};
  if (p.d !== undefined) v['--d'] = `${p.d}s`;
  if (p.t !== undefined) v['--t'] = `${p.t}s`;
  if (p.o) v['--o'] = p.o;
  if (p.dx !== undefined) v['--dx'] = `${p.dx}px`;
  if (p.dy !== undefined) v['--dy'] = `${p.dy}px`;
  if (p.r !== undefined) v['--r'] = `${p.r}deg`;
  if (p.s !== undefined) v['--s'] = String(p.s);
  return v as CSSProperties;
}

/** Weicher Schatten auf dem Boden */
export function Shadow({ cx = 60, cy = 106, rx = 36, ry = 4.5 }: { cx?: number; cy?: number; rx?: number; ry?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.shadow} />;
}

/** Vierzackiger Funkelstern */
export function Sparkle({
  x,
  y,
  size = 5,
  d = 0,
  color = C.accent,
}: {
  x: number;
  y: number;
  size?: number;
  d?: number;
  color?: string;
}) {
  const s = size;
  const k = s * 0.28;
  return (
    <path
      className="i-twinkle"
      style={m({ d })}
      d={`M${x} ${y - s}Q${x + k} ${y - k} ${x + s} ${y}Q${x + k} ${y + k} ${x} ${y + s}Q${x - k} ${y + k} ${x - s} ${y}Q${x - k} ${y - k} ${x} ${y - s}Z`}
      fill={color}
    />
  );
}

/** Zahnrad mit 8 Zähnen */
export function Gear({
  cx,
  cy,
  r,
  color = C.deep,
  hole = C.paper,
  className = 'i-spin',
  style,
}: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
  hole?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const tw = r * 0.42;
  const th = r * 0.34;
  return (
    <g className={className} style={style}>
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={cx - tw / 2}
          y={cy - r - th + 1}
          width={tw}
          height={th + 2}
          rx={1.2}
          fill={color}
          transform={`rotate(${i * 45} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <circle cx={cx} cy={cy} r={r * 0.4} fill={hole} />
    </g>
  );
}

/** Fenster einer Anwendung mit Titelleiste */
export function AppWindow({
  x,
  y,
  w,
  h,
  body = C.paper,
  bar = C.main,
  dots = C.paper,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  body?: string;
  bar?: string;
  dots?: string;
  children?: ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={body} />
      <path d={`M${x} ${y + 6}a6 6 0 0 1 6 -6h${w - 12}a6 6 0 0 1 6 6v4h${-w}z`} fill={bar} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 6 + i * 5} cy={y + 5} r={1.5} fill={dots} />
      ))}
      {children}
    </g>
  );
}

/** Weicher, organischer Hintergrund-Fleck */
export function Backdrop() {
  return (
    <path
      d="M61 9c19.5 0 37.6 8.4 46 25.4 8.3 16.8 5.6 39.5-5.6 54.2C90 103.5 72.4 110 55.6 109c-17.2-1-33.6-9.5-42.2-24.4C4.6 69.5 5.4 48.3 14.7 32.6 24 17 41.2 9 61 9Z"
      fill={C.bg}
    />
  );
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Zwei kreisende Pfeile (Wiederholen, Synchronisieren, Backup) */
export function SyncRing({
  cx,
  cy,
  r,
  color = C.light,
  width = 4,
  className = 'i-spin',
  style,
}: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
  width?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const pt = (deg: number, rr = r) => {
    const a = (deg * Math.PI) / 180;
    return [r2(cx + rr * Math.cos(a)), r2(cy + rr * Math.sin(a))];
  };
  const arc = (a0: number, a1: number) => {
    const [x0, y0] = pt(a0);
    const [x1, y1] = pt(a1);
    return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  /** Pfeilspitze am Winkel a, zeigt im Uhrzeigersinn */
  const head = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    const t = [-Math.sin(a), Math.cos(a)];
    const n = [Math.cos(a), Math.sin(a)];
    const [ex, ey] = pt(deg);
    const s = width * 1.5;
    const tip = [r2(ex + t[0] * s * 1.4), r2(ey + t[1] * s * 1.4)];
    const b1 = [r2(ex - t[0] * s * 0.2 + n[0] * s), r2(ey - t[1] * s * 0.2 + n[1] * s)];
    const b2 = [r2(ex - t[0] * s * 0.2 - n[0] * s), r2(ey - t[1] * s * 0.2 - n[1] * s)];
    return `M${b1[0]} ${b1[1]}L${tip[0]} ${tip[1]}L${b2[0]} ${b2[1]}Z`;
  };
  return (
    <g className={className} style={style}>
      <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round">
        <path d={arc(205, 330)} />
        <path d={arc(25, 150)} />
      </g>
      <g fill={color} stroke={color} strokeWidth={width * 0.35} strokeLinejoin="round">
        <path d={head(330)} />
        <path d={head(150)} />
      </g>
    </g>
  );
}

/** Bleistift, waagerecht gezeichnet (Spitze links bei x/y), über angle gedreht */
export function Pencil({
  x,
  y,
  len = 36,
  angle = -45,
  className,
  style,
}: {
  x: number;
  y: number;
  len?: number;
  angle?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const h = 7;
  return (
    <g className={className} style={style}>
      <g transform={`rotate(${angle} ${x} ${y})`}>
        <path d={`M${x} ${y}L${x + 8} ${y - h / 2}V${y + h / 2}Z`} fill={C.paper2} />
        <path d={`M${x} ${y}L${x + 2.7} ${y - 1.2}V${y + 1.2}Z`} fill={C.ink} />
        <rect x={x + 8} y={y - h / 2} width={len - 16} height={h} fill={C.accent} />
        <rect x={x + 8} y={y - h / 2} width={len - 16} height={h / 2.6} fill="#fff" fillOpacity={0.25} />
        <rect x={x + len - 8} y={y - h / 2} width={3.5} height={h} fill={C.mute} />
        <rect x={x + len - 4.5} y={y - h / 2} width={4.5} height={h} rx={1.8} fill={C.bad} />
      </g>
    </g>
  );
}

/** Fünfzackiger Stern als Pfad */
export function starPath(cx: number, cy: number, r: number, inner = 0.45) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${r2(cx + rr * Math.cos(a))} ${r2(cy + rr * Math.sin(a))}`);
  }
  return `M${pts.join('L')}Z`;
}
