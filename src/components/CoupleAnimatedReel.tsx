import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';

interface CoupleAnimatedReelProps {
  active: boolean;
  onScrollDown: () => void;
}

interface ReelScene {
  id: string;
  src: string;
  alt: string;
  kicker: string;
  captionEn: string;
  durationMs: number;
  startScale: number;
  endScale: number;
  startX: string;
  endX: string;
  objectPos: string;
}

const REEL_SCENES: ReelScene[] = [
  {
    id: 'groom',
    src: '/src/assets/images/ghibli_hero_groom_1795444171188.jpg',
    alt: 'Studio Ghibli animated groom Sagar welcoming guests with warm Namaste in temple mandap',
    kicker: 'Groom Welcome',
    captionEn: 'Sagar · Warm Welcome',
    durationMs: 4200,
    startScale: 1.03,
    endScale: 1.11,
    startX: '-1%',
    endX: '1%',
    objectPos: 'object-[50%_20%]',
  },
  {
    id: 'bride',
    src: '/src/assets/images/ghibli_hero_bride_1795444170803.jpg',
    alt: 'Studio Ghibli animated bride Pallavi welcoming guests with warm Namaste in temple mandap',
    kicker: 'Bride Welcome',
    captionEn: 'Pallavi · Warm Welcome',
    durationMs: 4200,
    startScale: 1.03,
    endScale: 1.11,
    startX: '1%',
    endX: '-1%',
    objectPos: 'object-[50%_20%]',
  },
  {
    id: 'couple',
    src: '/src/assets/images/ghibli_hero_couple_1795444168668.jpg',
    alt: 'Studio Ghibli animated bride Pallavi and groom Sagar holding hands under the floral wedding arch',
    kicker: 'Two Souls, One Bond',
    captionEn: 'With Divine Blessings · Pallavi & Sagar',
    durationMs: 6000,
    startScale: 1.03,
    endScale: 1.09,
    startX: '0%',
    endX: '0%',
    objectPos: 'object-[50%_22%]',
  },
];

/**
 * Golden diya sparkles & falling lotus/rose petals rendered directly
 * over the animated hero reel scenes.
 */
const ReelAtmosphereCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 28 }, (_, idx) => {
      const isPetal = idx % 3 === 0;
      return {
        x: Math.random() * (canvas.width || 600),
        y: Math.random() * (canvas.height || 700),
        r: isPetal ? 4 + Math.random() * 4 : 1.5 + Math.random() * 2.8,
        vy: isPetal ? 0.55 + Math.random() * 0.7 : -(0.28 + Math.random() * 0.55),
        vx: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        alpha: 0.3 + Math.random() * 0.5,
        isPetal,
        color: isPetal ? (idx % 2 === 0 ? '#E87BA2' : '#F3A85A') : '#FDE68A',
      };
    });

    const tick = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.phase += 0.025;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * (p.isPetal ? 0.65 : 0.2);
        p.rot += 0.025;

        if (p.isPetal && p.y > h + 16) {
          p.y = -14;
          p.x = Math.random() * w;
        } else if (!p.isPetal && p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.phase * 1.4));
        if (p.isPetal) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#F5C451';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
};

export const CoupleAnimatedReel: React.FC<CoupleAnimatedReelProps> = ({
  active,
  onScrollDown,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    setSceneIdx(0);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const scene = REEL_SCENES[sceneIdx];
    if (!scene) return;
    const timer = window.setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % REEL_SCENES.length);
    }, scene.durationMs);
    return () => window.clearTimeout(timer);
  }, [active, sceneIdx]);

  const currentScene = REEL_SCENES[sceneIdx];

  return (
    <section
      id="welcome"
      className="relative min-h-[82svh] sm:min-h-[84vh] lg:max-h-[900px] w-full overflow-hidden flex flex-col justify-end bg-[#1D0B05]"
    >
      {/* Animated 3-Scene Cinematic Backdrop featuring Couple Photo & Heritage Mandap */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentScene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 overflow-hidden"
        >
          <motion.img
            src={currentScene.src}
            alt={currentScene.alt}
            referrerPolicy="no-referrer"
            initial={{ scale: currentScene.startScale, x: currentScene.startX }}
            animate={{ scale: currentScene.endScale, x: currentScene.endX }}
            transition={{
              duration: currentScene.durationMs / 1000 + 1.2,
              ease: 'easeOut',
            }}
            className={`h-full w-full object-cover ${currentScene.objectPos} select-none`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Warm golden sunbeam shimmer overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            'radial-gradient(ellipse 68% 45% at 50% 28%, rgba(255, 232, 170, 0.16) 0%, transparent 70%)',
        }}
      />

      {/* Live falling petals & glowing golden diya motes */}
      <ReelAtmosphereCanvas active={active} />

      {/* Measured contrast scrim at bottom & subtle top vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#160803]/95 via-[#1C0A04]/45 to-[#160803]/30"
      />

      {/* Top 3-Act Subtle Progress Indicator */}
      <div className="absolute top-3.5 inset-x-4 sm:top-6 sm:inset-x-6 z-20 flex items-center justify-center">
        <div className="flex items-center gap-1.5 w-32 sm:w-48">
          {REEL_SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSceneIdx(idx)}
              aria-label={`View ${s.kicker}`}
              className="group relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25 cursor-pointer"
            >
              <span
                className={`block h-full rounded-full transition-all duration-500 ${
                  idx < sceneIdx
                    ? 'w-full bg-[#F6DFA8]'
                    : idx === sceneIdx
                      ? 'w-full bg-[#D3A03E]'
                      : 'w-0 bg-[#F6DFA8]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Cinematic Title, Event Summary & Scroll Cue */}
      <div className="relative z-20 mx-auto w-full max-w-3xl px-4 sm:px-6 pb-8 pt-20 sm:pb-14 sm:pt-28 text-center text-[#FAF4E6]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#F4D284]">
              {currentScene.captionEn}
            </p>
          </motion.div>
        </AnimatePresence>

        <h1 className="mt-2 font-display-serif italic text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FFF8EA] [text-wrap:balance] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
        </h1>
        <p className="mt-1.5 font-display-serif italic text-lg sm:text-2xl text-[#F5D692] drop-shadow">
          Joyfully Inviting You &amp; Your Family
        </p>

        <p className="mt-4 sm:mt-5 text-[11px] sm:text-sm tracking-[0.18em] uppercase text-[#F1DCB0]">
          Wedding Ceremony
        </p>

        <p className="mt-1.5 text-xs sm:text-base text-[#EBD6AC] max-w-xl mx-auto leading-relaxed">
          {WEDDING_CONFIG.weddingDateEn} · {WEDDING_CONFIG.venueNameEn}, {WEDDING_CONFIG.cityEn}
        </p>

        <div className="mt-6 sm:mt-7 flex justify-center">
          <button
            type="button"
            onClick={onScrollDown}
            className="inline-flex items-center gap-2.5 rounded-lg border border-[#F6DFA8]/75 bg-[#200E06]/70 backdrop-blur-sm px-5 py-2.5 sm:px-6 text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#F6DFA8] hover:bg-[#35180B] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Scroll Down</span>
            <ChevronDown className="w-4 h-4 animate-soft-bob" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
