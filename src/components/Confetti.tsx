import { useEffect, useRef } from 'react';
import { create } from 'zustand';
import { useSettings } from '@/stores/settings';

interface ConfettiState {
  burst: number;
  fire: () => void;
}

export const useConfetti = create<ConfettiState>()((set, get) => ({
  burst: 0,
  fire: () => set({ burst: get().burst + 1 }),
}));

export const celebrate = () => useConfetti.getState().fire();

const COLORS = ['#f47230', '#257de0', '#00b894', '#9887ef', '#fbb315'];

/** Kleiner, leichter Konfetti-Effekt (Canvas). Aus im Fokus-Modus und bei reduzierter Bewegung. */
export function ConfettiLayer() {
  const burst = useConfetti((s) => s.burst);
  const ref = useRef<HTMLCanvasElement>(null);
  const learnMode = useSettings((s) => s.learnMode);
  const motionPref = useSettings((s) => s.motion);

  useEffect(() => {
    if (burst === 0) return;
    const reduced =
      learnMode === 'fokus' ||
      motionPref === 'reduziert' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const W = window.innerWidth;
    const H = window.innerHeight;
    const parts = Array.from({ length: 90 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 120,
      y: H * 0.42,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 12 - 4,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      w: 6 + Math.random() * 6,
      h: 3 + Math.random() * 4,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    let frame = 0;
    let raf = 0;
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.vy += 0.32;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - frame / 110);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (frame < 110) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [burst, learnMode, motionPref]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[70] h-full w-full" aria-hidden />;
}
