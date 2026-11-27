import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CEREMONY_SCHEDULE, CeremonyEvent } from '../data/weddingData';
import { LotusBlossom } from './MarathiOrnament';

interface CelebrationTimelineProps {
  onSelectEvent: (event: CeremonyEvent) => void;
}

/**
 * Computes a point & tangent angle along the vertical S-curve timeline SVG path
 * (viewBox 0 0 320 880) so the floating Lotus glides gracefully as the guest scrolls.
 */
function sampleSCurve(progress: number): { xPct: number; yPct: number; tiltDeg: number } {
  const t = Math.max(0, Math.min(1, progress));
  const yPct = 8 + t * 84;
  const wave = Math.sin(t * Math.PI * 3);
  const xPct = 50 + wave * 14;
  const derivative = Math.cos(t * Math.PI * 3) * 14 * Math.PI * 3;
  const tiltDeg = Math.max(-22, Math.min(22, derivative * 0.14));
  return { xPct, yPct, tiltDeg };
}

export const CelebrationTimeline: React.FC<CelebrationTimelineProps> = ({ onSelectEvent }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.06);

  useEffect(() => {
    const updatePosition = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height < 40) return;
      const viewportMid = window.innerHeight * 0.52;
      const raw = (viewportMid - rect.top) / rect.height;
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const lotusPos = sampleSCurve(scrollProgress);

  return (
    <section
      id="timeline"
      className="relative py-16 sm:py-24 px-5 sm:px-10 sandal-paper border-y border-[#E9DCC0]"
    >
      <div className="mx-auto max-w-4xl">
        {/* Editorial Heading */}
        <div className="text-center">
          <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
            The Journey of Celebrations
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230] [text-wrap:balance]">
            Celebration Timeline
          </h2>
          <p className="mt-2 font-display-serif italic text-lg sm:text-xl text-[#9A3340]">
            29 – 31 December 2026 · Kolhapur
          </p>
        </div>

        {/* Winding Golden S-Curve + Floating Scroll-Linked Lotus */}
        <div ref={containerRef} className="relative mt-14 sm:mt-16 py-6">
          {/* Winding Antique Gold S-Curve SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 880"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-48 sm:w-64 opacity-85"
          >
            <defs>
              <linearGradient id="goldTrail" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D3A03E" stopOpacity="0.15" />
                <stop offset="15%" stopColor="#D3A03E" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#C9456F" stopOpacity="0.65" />
                <stop offset="85%" stopColor="#D3A03E" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#D3A03E" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M 160 20 C 235 120, 235 200, 160 290 C 85 380, 85 480, 160 570 C 235 660, 235 760, 160 860"
              fill="none"
              stroke="url(#goldTrail)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M 160 20 C 235 120, 235 200, 160 290 C 85 380, 85 480, 160 570 C 235 660, 235 760, 160 860"
              fill="none"
              stroke="#D3A03E"
              strokeOpacity="0.24"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>

          {/* Gliding Scroll-Synced Floating Lotus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 transition-[left,top,transform] duration-150 ease-out"
            style={{
              left: `${lotusPos.xPct}%`,
              top: `${lotusPos.yPct}%`,
              transform: `translate(-50%, -50%) rotate(${lotusPos.tiltDeg.toFixed(1)}deg)`,
            }}
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#E8A4B4]/40 blur-md" />
              <LotusBlossom className="relative w-10 h-10 sm:w-12 sm:h-12 drop-shadow-[0_6px_14px_rgba(122,34,48,0.34)]" />
            </div>
          </div>

          {/* Alternating Ceremony Milestones */}
          <div className="relative z-10 space-y-10 sm:space-y-14">
            {CEREMONY_SCHEDULE.map((ev, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={ev.key}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_92px_1fr] items-center gap-4 sm:gap-6"
                >
                  {/* Left Column */}
                  <div
                    className={`${
                      isLeft ? 'sm:text-right order-2 sm:order-1' : 'hidden sm:flex sm:justify-end order-1'
                    }`}
                  >
                    {isLeft ? (
                      <button
                        type="button"
                        onClick={() => onSelectEvent(ev)}
                        className="group w-full text-center sm:text-right rounded-xl border border-[#E9DCC0] bg-[#FFFCF3]/95 p-5 sm:p-6 shadow-[0_8px_24px_rgba(74,53,36,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3A03E] cursor-pointer"
                      >
                        <p className="text-xs text-[#8A7355] font-medium">
                          <span>{ev.fullDateEn}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{ev.timeText}</span>
                        </p>
                        <h3 className="mt-1.5 font-display-serif text-2xl sm:text-3xl font-semibold text-[#7A2230] group-hover:text-[#9A3340] transition-colors">
                          {ev.nameEn}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#7A5E3B]">
                          {ev.venueLine} · {ev.venueSubLine}
                        </p>
                        <p className="mt-2 text-sm sm:text-base text-[#5E4633] leading-relaxed">
                          {ev.shortLine}
                        </p>
                        <p className="mt-3 text-xs font-medium text-[#9A3340] underline underline-offset-4 decoration-[#D3A03E]/70">
                          Tap to open interactive invite →
                        </p>
                      </button>
                    ) : (
                      <div className="text-right pr-2">
                        <p className="font-editorial-head text-sm text-[#A98A46]">{ev.dayShort}</p>
                        <p className="font-display-serif text-3xl font-semibold text-[#7A2230] tabular-nums">
                          {ev.dateNumber} {ev.monthYear}
                        </p>
                        <p className="text-xs text-[#8A7355] mt-0.5">{ev.subtitleEn}</p>
                      </div>
                    )}
                  </div>

                  {/* Center Date Medallion */}
                  <div className="order-1 sm:order-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      aria-label={`Open ${ev.nameEn} invitation`}
                      className="flex h-16 w-16 sm:h-[74px] sm:w-[74px] flex-col items-center justify-center rounded-full border-2 border-[#D3A03E] bg-[#FFFCF3] text-[#7A2230] shadow-[0_6px_20px_rgba(169,138,70,0.22)] transition-transform duration-200 hover:scale-105 cursor-pointer"
                    >
                      <span className="font-editorial-head text-xl sm:text-2xl leading-none font-semibold tabular-nums">
                        {ev.dateNumber}
                      </span>
                      <span className="mt-0.5 text-[10px] tracking-widest uppercase text-[#A98A46]">
                        {ev.monthYear.split(' ')[0]}
                      </span>
                    </button>
                  </div>

                  {/* Right Column */}
                  <div
                    className={`${
                      !isLeft ? 'sm:text-left order-2 sm:order-3' : 'hidden sm:flex sm:justify-start order-3'
                    }`}
                  >
                    {!isLeft ? (
                      <button
                        type="button"
                        onClick={() => onSelectEvent(ev)}
                        className="group w-full text-center sm:text-left rounded-xl border border-[#E9DCC0] bg-[#FFFCF3]/95 p-5 sm:p-6 shadow-[0_8px_24px_rgba(74,53,36,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3A03E] cursor-pointer"
                      >
                        <p className="text-xs text-[#8A7355] font-medium">
                          <span>{ev.fullDateEn}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{ev.timeText}</span>
                        </p>
                        <h3 className="mt-1.5 font-display-serif text-2xl sm:text-3xl font-semibold text-[#7A2230] group-hover:text-[#9A3340] transition-colors">
                          {ev.nameEn}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#7A5E3B]">
                          {ev.venueLine} · {ev.venueSubLine}
                        </p>
                        <p className="mt-2 text-sm sm:text-base text-[#5E4633] leading-relaxed">
                          {ev.shortLine}
                        </p>
                        <p className="mt-3 text-xs font-medium text-[#9A3340] underline underline-offset-4 decoration-[#D3A03E]/70">
                          Tap to open interactive invite →
                        </p>
                      </button>
                    ) : (
                      <div className="text-left pl-2">
                        <p className="font-editorial-head text-sm text-[#A98A46]">{ev.dayShort}</p>
                        <p className="font-display-serif text-3xl font-semibold text-[#7A2230] tabular-nums">
                          {ev.dateNumber} {ev.monthYear}
                        </p>
                        <p className="text-xs text-[#8A7355] mt-0.5">{ev.subtitleEn}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
