import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vy: number;
  sway: number;
  phase: number;
  vPhase: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
  burst: boolean;
}

interface PetalCanvasProps {
  burstKey: number;
  active: boolean;
}

const PETAL_PALETTE = ['#D97A92', '#E8A4B4', '#E5A93B', '#F3C969', '#C9456F'];

export const PetalCanvas: React.FC<PetalCanvasProps> = ({ burstKey, active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<Petal[]>([]);

  const spawnPetal = (w: number, h: number, burst: boolean): Petal => ({
    x: burst ? w * (0.25 + Math.random() * 0.5) : Math.random() * w,
    y: burst ? -18 - Math.random() * 50 : Math.random() * h,
    rx: 5 + Math.random() * 5,
    ry: 3 + Math.random() * 3.5,
    vy: (0.45 + Math.random() * 0.65) * (burst ? 2.1 : 1),
    sway: 14 + Math.random() * 28,
    phase: Math.random() * Math.PI * 2,
    vPhase: 0.01 + Math.random() * 0.014,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.035,
    color: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)],
    alpha: 0.28 + Math.random() * 0.26,
    burst,
  });

  useEffect(() => {
    if (!active || burstKey === 0) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 12; i++) {
      petalsRef.current.push(spawnPetal(w, h, true));
    }
  }, [burstKey, active]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const baseCount = window.innerWidth < 640 ? 6 : 10;
    if (petalsRef.current.length === 0) {
      for (let i = 0; i < baseCount; i++) {
        petalsRef.current.push(spawnPetal(window.innerWidth, window.innerHeight, false));
      }
    }

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = petalsRef.current.length - 1; i >= 0; i--) {
        const p = petalsRef.current[i];
        p.y += p.vy;
        p.phase += p.vPhase;
        p.rot += p.vRot;

        const drawX = p.x + Math.sin(p.phase) * p.sway;
        ctx.save();
        ctx.translate(drawX, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.ry);
        ctx.bezierCurveTo(p.rx, -p.ry * 0.9, p.rx, p.ry * 0.9, 0, p.ry);
        ctx.bezierCurveTo(-p.rx, p.ry * 0.9, -p.rx, -p.ry * 0.9, 0, -p.ry);
        ctx.fill();
        ctx.restore();

        if (p.y > h + 28) {
          if (p.burst) {
            petalsRef.current.splice(i, 1);
          } else {
            p.y = -20;
            p.x = Math.random() * w;
            p.phase = Math.random() * Math.PI * 2;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
};
