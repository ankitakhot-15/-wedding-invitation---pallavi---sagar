import React, { useEffect, useRef, useState } from 'react';
import { Hand } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

interface MuhurthamScratchCardProps {
  countdown: CountdownTime;
  onRevealed: () => void;
}

export const MuhurthamScratchCard: React.FC<MuhurthamScratchCardProps> = ({
  countdown,
  onRevealed,
}) => {
  const [revealed, setRevealed] = useState(false);
  const [startedScratching, setStartedScratching] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(false);
  const startedRef = useRef(false);

  const paintGoldFoil = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || revealedRef.current) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
    const h = Math.max(160, Math.floor(rect.height));

    if (canvas.width === w && canvas.height === h && startedRef.current) return;
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';

    // Brushed antique-gold metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#E8C266');
    grad.addColorStop(0.28, '#F6DA8D');
    grad.addColorStop(0.55, '#CFA03B');
    grad.addColorStop(0.82, '#E6BC5A');
    grad.addColorStop(1, '#B38022');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic horizontal brush sheen lines
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.14)';
    ctx.lineWidth = 1;
    for (let y = 4; y < h; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Fine shimmering gold dust grain
    const specks = Math.floor((w * h) / 240);
    for (let i = 0; i < specks; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = 1 + Math.random() * 1.8;
      ctx.fillStyle =
        i % 2 === 0
          ? `rgba(255, 250, 230, ${0.14 + Math.random() * 0.22})`
          : `rgba(122, 34, 48, ${0.06 + Math.random() * 0.1})`;
      ctx.fillRect(sx, sy, sr, sr);
    }

    // Delicate inner heirloom frame lines
    ctx.strokeStyle = 'rgba(122, 34, 48, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(14, 14, w - 28, h - 28);
  };

  useEffect(() => {
    paintGoldFoil();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (!startedRef.current && !revealedRef.current) {
        paintGoldFoil();
      }
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const brush = Math.max(26, Math.min(44, canvas.width * 0.095));

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.beginPath();
    ctx.arc(x, y, brush, 0, Math.PI * 2);
    ctx.fill();

    if (lastPosRef.current) {
      ctx.lineWidth = brush * 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    lastPosRef.current = { x, y };
  };

  const checkClearedRatio = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total++;
      if (data[i] < 45) cleared++;
    }
    if (total > 0 && cleared / total >= 0.34) {
      revealedRef.current = true;
      setRevealed(true);
      onRevealed();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-6 max-w-lg overflow-hidden rounded-2xl border-2 border-[#D3A03E]/85 bg-[#4B101A]/90 px-4 py-6 sm:px-7 sm:py-7 shadow-[0_14px_40px_rgba(0,0,0,0.38)] select-none"
    >
      {/* Underlying Revealed Date, Time & Live Countdown */}
      <div className="relative z-0">
        <p className="font-display-serif text-xl sm:text-2xl font-semibold text-[#FFF8EA]">
          {WEDDING_CONFIG.weddingDateEn}
        </p>
        <p className="mt-1 text-sm sm:text-base font-medium text-[#F5D692]">
          Muhurtham: {WEDDING_CONFIG.muhurthamEn} ({WEDDING_CONFIG.muhurthamNoteEn})
        </p>
        <p className="mt-0.5 text-xs sm:text-sm text-[#E5C890]">
          {WEDDING_CONFIG.venueNameEn}, {WEDDING_CONFIG.venueAddressEn}
        </p>

        {countdown.passed ? (
          <p className="mt-5 font-display-serif italic text-2xl sm:text-3xl text-[#FFF8EA]">
            The auspicious Muhurtham celebrations have begun!
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md mx-auto">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl border border-[#D3A03E]/50 bg-white/[0.08] py-3.5 px-1.5 sm:py-4 sm:px-2"
              >
                <div className="font-editorial-head text-2xl sm:text-4xl leading-none text-white tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-1.5 text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#E8CA90]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Antique-Gold Scratch-Off Foil Layer */}
      {!revealed && (
        <>
          <canvas
            ref={canvasRef}
            aria-label="Scratch to reveal the wedding date, time, and countdown"
            onPointerDown={(e) => {
              startedRef.current = true;
              setStartedScratching(true);
              drawingRef.current = true;
              lastPosRef.current = null;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              if (!drawingRef.current) return;
              drawingRef.current = false;
              lastPosRef.current = null;
              checkClearedRatio();
            }}
            onPointerCancel={() => {
              drawingRef.current = false;
              lastPosRef.current = null;
            }}
            className="absolute inset-0 z-20 h-full w-full touch-none cursor-grab active:cursor-grabbing"
          />

          {/* Tactile Scratch Prompt Overlay */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-2.5 px-5 text-center transition-opacity duration-300 ${
              startedScratching ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-dashed border-[#5A1822]/75 bg-[#5A1822]/15">
              <Hand className="h-6 w-6 sm:h-7 sm:w-7 text-[#5A1822] animate-coach-swipe" />
            </div>
            <div>
              <p className="font-display-serif italic text-xl sm:text-2xl font-semibold text-[#4A121B]">
                Scratch to Reveal Date &amp; Time
              </p>
              <p className="mt-0.5 text-xs tracking-widest uppercase font-medium text-[#5A1822]/90">
                Drag across the golden seal to unveil
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
