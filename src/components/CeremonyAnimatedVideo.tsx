import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CeremonyEvent, WEDDING_CONFIG } from '../data/weddingData';

interface CeremonyAnimatedVideoProps {
  event: CeremonyEvent;
  isRevealed: boolean;
}

interface CeremonyShot {
  id: string;
  source: 'action' | 'celebration' | 'card';
  durationMs: number;
  startScale: number;
  endScale: number;
  startX: string;
  endX: string;
  startY: string;
  endY: string;
  captionIndex: 0 | 1 | 2;
}

const WEDDING_SHOTS: CeremonyShot[] = [
  {
    id: 'varmala',
    source: 'celebration',
    durationMs: 3800,
    startScale: 1.07,
    endScale: 1.15,
    startX: '-1.2%',
    endX: '1.2%',
    startY: '0%',
    endY: '-1.5%',
    captionIndex: 0,
  },
  {
    id: 'pheras',
    source: 'action',
    durationMs: 4000,
    startScale: 1.07,
    endScale: 1.16,
    startX: '1.5%',
    endX: '-1.5%',
    startY: '0.5%',
    endY: '-1.5%',
    captionIndex: 1,
  },
  {
    id: 'keepsake',
    source: 'card',
    durationMs: 3200,
    startScale: 1.0,
    endScale: 1.04,
    startX: '0%',
    endX: '0%',
    startY: '0%',
    endY: '0%',
    captionIndex: 2,
  },
];

const CELEBRATION_ACTION_SHOTS: CeremonyShot[] = [
  {
    id: 'action-primary',
    source: 'action',
    durationMs: 3800,
    startScale: 1.07,
    endScale: 1.16,
    startX: '-1.4%',
    endX: '1.4%',
    startY: '0%',
    endY: '-1.5%',
    captionIndex: 0,
  },
  {
    id: 'celebration-second',
    source: 'celebration',
    durationMs: 3800,
    startScale: 1.07,
    endScale: 1.16,
    startX: '1.5%',
    endX: '-1.5%',
    startY: '-0.5%',
    endY: '-2%',
    captionIndex: 1,
  },
  {
    id: 'keepsake',
    source: 'card',
    durationMs: 3200,
    startScale: 1.0,
    endScale: 1.04,
    startX: '0%',
    endX: '0%',
    startY: '0%',
    endY: '0%',
    captionIndex: 2,
  },
];

const SHOTS_BY_CEREMONY: Record<CeremonyEvent['key'], CeremonyShot[]> = {
  haldi: CELEBRATION_ACTION_SHOTS,
  mehendi: CELEBRATION_ACTION_SHOTS,
  sangeet: CELEBRATION_ACTION_SHOTS,
  wedding: WEDDING_SHOTS,
};

/**
 * Live animated SVG henna vine & lotus motif that actively draws itself stroke-by-stroke
 * during the Mehendi film so guests literally watch Mehendi artwork being drawn.
 */
const LiveMehendiDrawingOverlay: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 top-7 z-20 flex justify-between px-3 opacity-85"
  >
    <svg viewBox="0 0 96 96" className="w-16 h-16 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
      <motion.path
        d="M10 82 C 18 52, 34 32, 64 22 C 74 18, 82 26, 74 36 C 64 46, 46 42, 48 56 C 50 68, 68 68, 78 54"
        fill="none"
        stroke="#F6DFA8"
        strokeWidth="2.1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0.7] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M28 54 C 18 46, 18 32, 30 28 C 36 38, 36 46, 28 54 Z M50 32 C 44 20, 52 10, 62 14 C 60 24, 56 28, 50 32 Z"
        fill="none"
        stroke="#E9B872"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1] }}
        transition={{ duration: 3.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
    <svg
      viewBox="0 0 96 96"
      className="w-16 h-16 -scale-x-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
    >
      <motion.path
        d="M10 82 C 18 52, 34 32, 64 22 C 74 18, 82 26, 74 36 C 64 46, 46 42, 48 56 C 50 68, 68 68, 78 54"
        fill="none"
        stroke="#F6DFA8"
        strokeWidth="2.1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0.7] }}
        transition={{ duration: 3.4, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M28 54 C 18 46, 18 32, 30 28 C 36 38, 36 46, 28 54 Z M50 32 C 44 20, 52 10, 62 14 C 60 24, 56 28, 50 32 Z"
        fill="none"
        stroke="#E9B872"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1] }}
        transition={{ duration: 3.4, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  </div>
);

/**
 * Ceremony-matched live 60fps HTML5 canvas particle choreography:
 * - Haldi: Bursting golden turmeric powder puffs + showering marigold blossoms
 * - Mehendi: Floating lotus/jasmine petals + rising golden twilight fireflies
 * - Sangeet: Rising musical notes (♪ ♫) + swirling chandelier stardust sparkles
 * - Wedding Ceremony: Showering red rose varmala petals + rising sacred Havan Agni embers
 */
const CeremonyParticleCanvas: React.FC<{ ceremonyKey: CeremonyEvent['key']; active: boolean }> = ({
  ceremonyKey,
  active,
}) => {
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
      canvas.width = Math.max(240, parent.clientWidth);
      canvas.height = Math.max(320, parent.clientHeight);
    };
    resize();
    window.addEventListener('resize', resize);

    const palettes: Record<CeremonyEvent['key'], { petals: string[]; sparks: string }> = {
      haldi: { petals: ['#F8BE1D', '#EE8B18', '#FFE066'], sparks: '#FFE97D' },
      mehendi: { petals: ['#F39EB6', '#FFF5E1', '#95C68A'], sparks: '#FDE89D' },
      sangeet: { petals: ['#F6D47A', '#E27A9E', '#D3A03E'], sparks: '#FFEAA8' },
      wedding: { petals: ['#D43652', '#F7A8BA', '#FFF7E8', '#F2B830'], sparks: '#FFB95A' },
    };

    const { petals, sparks } = palettes[ceremonyKey];
    const particles = Array.from({ length: 34 }, (_, idx) => {
      const isMusicNote = ceremonyKey === 'sangeet' && idx % 5 === 0;
      const isHaldiPuff = ceremonyKey === 'haldi' && idx % 4 === 0;
      const isSpark =
        !isMusicNote && !isHaldiPuff && (ceremonyKey === 'sangeet' ? idx % 3 !== 0 : idx % 2 === 1);
      return {
        x: Math.random() * (canvas.width || 320),
        y: Math.random() * (canvas.height || 420),
        r: isHaldiPuff
          ? 7 + Math.random() * 10
          : isSpark
            ? 1.6 + Math.random() * 2.5
            : 3.8 + Math.random() * 4.4,
        vy: isMusicNote || isSpark
          ? -(0.45 + Math.random() * 0.7)
          : isHaldiPuff
            ? -(0.18 + Math.random() * 0.35)
            : 0.7 + Math.random() * 0.9,
        vx: isHaldiPuff ? (Math.random() - 0.5) * 0.9 : (Math.random() - 0.5) * 0.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        alpha: isHaldiPuff ? 0.16 + Math.random() * 0.2 : 0.38 + Math.random() * 0.55,
        isSpark,
        isMusicNote,
        isHaldiPuff,
        noteChar: idx % 2 === 0 ? '♪' : '♫',
        color: isSpark || isMusicNote ? sparks : petals[idx % petals.length],
      };
    });

    const tick = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.phase += 0.036;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * (p.isSpark || p.isMusicNote ? 0.55 : 0.75);
        p.rot += 0.032;

        if (!p.isSpark && !p.isMusicNote && !p.isHaldiPuff && p.y > h + 16) {
          p.y = -14;
          p.x = Math.random() * w;
        } else if ((p.isSpark || p.isMusicNote || p.isHaldiPuff) && p.y < -18) {
          p.y = h + 14;
          p.x = Math.random() * w;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.5));

        if (p.isMusicNote) {
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#F5C451';
          ctx.shadowBlur = 10;
          ctx.font = `600 ${Math.round(14 + p.r * 1.8)}px serif`;
          ctx.fillText(p.noteChar, p.x, p.y);
        } else if (p.isHaldiPuff) {
          const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
          g.addColorStop(0, 'rgba(255, 214, 58, 0.9)');
          g.addColorStop(1, 'rgba(255, 190, 20, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.isSpark) {
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 9;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.68, 0, 0, Math.PI * 2);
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
  }, [ceremonyKey, active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
};

export const CeremonyAnimatedVideo: React.FC<CeremonyAnimatedVideoProps> = React.memo(
  ({ event, isRevealed }) => {
    const shots = SHOTS_BY_CEREMONY[event.key];
    const [shotIdx, setShotIdx] = useState(0);

    useEffect(() => {
      setShotIdx(0);
    }, [event.key, isRevealed]);

    useEffect(() => {
      if (!isRevealed) return;
      const current = shots[shotIdx] ?? shots[0];
      const timer = window.setTimeout(() => {
        setShotIdx((prev) => (prev + 1) % shots.length);
      }, current.durationMs);
      return () => window.clearTimeout(timer);
    }, [isRevealed, shotIdx, shots]);

    const shot = shots[shotIdx] ?? shots[0];
    const isHeirloomCard = shot.source === 'card';
    const imageSrc =
      shot.source === 'action'
        ? event.videoActionScene
        : shot.source === 'celebration'
          ? event.videoScene
          : event.cardImage;

    const isDancingBeat = isRevealed && event.key === 'sangeet' && !isHeirloomCard;
    const isHaldiPlayful = isRevealed && event.key === 'haldi' && !isHeirloomCard;

    return (
      <div className="relative h-full w-full overflow-hidden bg-[#1D0B05]">
        {/* Animated Multi-Shot Action Layer */}
        <AnimatePresence mode="sync">
          <motion.div
            key={`${event.key}-${shot.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div
              className="h-full w-full"
              animate={
                isDancingBeat
                  ? {
                      rotate: [0, -0.9, 0.9, -0.7, 0.7, 0],
                      y: [0, -4, 0, -4, 0],
                    }
                  : isHaldiPlayful
                    ? {
                        y: [0, -3, 0, -2, 0],
                      }
                    : { rotate: 0, y: 0 }
              }
              transition={
                isDancingBeat
                  ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                  : isHaldiPlayful
                    ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.4 }
              }
            >
              <motion.img
                src={imageSrc}
                alt={`${event.nameEn} animated ceremony film — ${WEDDING_CONFIG.brideEn} and ${WEDDING_CONFIG.groomEn}`}
                referrerPolicy="no-referrer"
                initial={{
                  scale: shot.startScale,
                  x: shot.startX,
                  y: shot.startY,
                }}
                animate={{
                  scale: shot.endScale,
                  x: shot.endX,
                  y: shot.endY,
                }}
                transition={{
                  duration: shot.durationMs / 1000 + 0.8,
                  ease: 'easeInOut',
                }}
                className="h-full w-full object-cover object-[50%_26%] select-none"
              />
            </motion.div>

            {/* Heirloom Card Typography during the Keepsake Finale Shot */}
            {isHeirloomCard &&
              (event.textPosition === 'center-arch' ? (
                <div className="pointer-events-none absolute inset-x-[21%] top-[30%] bottom-[29%] flex flex-col items-center justify-center text-center px-2">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A3340] font-medium">
                    With Divine Blessings
                  </p>
                  <p className="mt-1 font-display-serif italic text-xl font-semibold text-[#7A2230] leading-tight">
                    {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5E4633]">
                    {event.nameEn}
                  </p>
                  <div className="my-1.5 h-px w-16 bg-[#D3A03E]/70" />
                  <p className="text-[11px] font-semibold text-[#4A3524] leading-snug">
                    {event.fullDateEn}
                  </p>
                  <p className="text-[11px] font-medium text-[#7A2230] tabular-nums">
                    {event.timeText}
                  </p>
                </div>
              ) : (
                <div className="pointer-events-none absolute inset-x-[21%] bottom-[8.5%] h-[19%] flex flex-col items-center justify-center text-center px-2">
                  <p
                    className={`font-display-serif italic text-lg sm:text-xl font-semibold leading-tight ${
                      event.darkSurface ? 'text-[#F6DFA8]' : 'text-[#7A2230]'
                    }`}
                  >
                    {event.nameEn}
                  </p>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      event.darkSurface ? 'text-[#FDF7EC]' : 'text-[#5E4633]'
                    }`}
                  >
                    {event.dateNumber} {event.monthYear} · {event.timeText}
                  </p>
                </div>
              ))}
          </motion.div>
        </AnimatePresence>

        {/* Warm Ceremony Glow & Sangeet Rhythmic Chandelier Pulse */}
        <motion.div
          aria-hidden="true"
          animate={
            isDancingBeat
              ? { opacity: [0.16, 0.42, 0.18, 0.4, 0.16] }
              : { opacity: [0.14, 0.3, 0.14] }
          }
          transition={{
            duration: isDancingBeat ? 1.5 : 3.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              event.key === 'sangeet'
                ? 'radial-gradient(ellipse 78% 52% at 50% 16%, rgba(255, 224, 130, 0.52) 0%, transparent 72%)'
                : event.key === 'haldi'
                  ? 'radial-gradient(ellipse 78% 52% at 50% 24%, rgba(255, 214, 64, 0.48) 0%, transparent 72%)'
                  : 'radial-gradient(ellipse 72% 48% at 50% 22%, rgba(255, 236, 178, 0.38) 0%, transparent 72%)',
          }}
        />

        {/* Live Self-Drawing Henna Motif during Mehendi */}
        {isRevealed && event.key === 'mehendi' && !isHeirloomCard && <LiveMehendiDrawingOverlay />}

        {/* Ceremony-Matched Live Particle Animation */}
        <CeremonyParticleCanvas ceremonyKey={event.key} active={true} />

        {/* Quiet Top Story Progress Bars & Bottom Cinematic Subtitle when Revealed */}
        {isRevealed && !isHeirloomCard && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center gap-1.5 px-3.5 pt-3"
            >
              {shots.map((s, idx) => (
                <span
                  key={s.id}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <span
                    className={`block h-full rounded-full transition-all duration-500 ${
                      idx <= shotIdx ? 'w-full bg-[#F6DFA8]' : 'w-0 bg-[#F6DFA8]'
                    }`}
                  />
                </span>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#160803]/92 via-[#160803]/55 to-transparent px-4 pt-12 pb-4 text-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${event.key}-cap-${shot.captionIndex}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-display-serif italic text-xl font-semibold text-[#FFF8EA] drop-shadow">
                    {event.nameEn}
                  </p>
                  <p className="mt-1 text-xs text-[#F1DCB0] drop-shadow">
                    {event.videoCaptions[shot.captionIndex]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    );
  }
);
