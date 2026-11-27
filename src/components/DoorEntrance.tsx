import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DoorOpen } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';

interface DoorEntranceProps {
  isOpen: boolean;
  onOpenComplete: () => void;
  onStartOpening: () => void;
}

export const DoorEntrance: React.FC<DoorEntranceProps> = ({
  isOpen,
  onOpenComplete,
  onStartOpening,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  // Lock background page scrolling while palace doors are closed so no scrollbar peeks on the side
  useEffect(() => {
    if (isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartOpening();
    window.setTimeout(() => {
      onOpenComplete();
    }, 1350);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="door-entrance"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 h-full w-full flex items-center justify-center overflow-hidden bg-[#1D0509] door-stage pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation entrance"
        >
          {/* Centered responsive doorway frame so carved arch & lotus panels look balanced on all viewports */}
          <div className="relative h-full w-full max-w-[980px] mx-auto overflow-hidden door-stage shadow-[0_0_90px_rgba(0,0,0,0.85)]">
            {/* Golden light flash that blooms as doors part */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={isOpening ? { opacity: [0, 0.78, 0] } : { opacity: 0 }}
              transition={{ duration: 1.25, times: [0, 0.35, 1], ease: 'easeOut' }}
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255, 245, 214, 0.96) 0%, rgba(227, 184, 103, 0.52) 42%, rgba(58, 12, 20, 0) 80%)',
              }}
            />

            {/* Left Carved Palace Door */}
            <motion.div
              initial={{ rotateY: 0, scale: 1, x: 0 }}
              animate={
                isOpening
                  ? { rotateY: -112, scale: 1.16, x: '-14%' }
                  : { rotateY: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpen}
              className="door-panel-left absolute top-0 left-0 w-1/2 h-full overflow-hidden cursor-pointer border-r border-[#D4A24C]/75 shadow-[14px_0_44px_rgba(0,0,0,0.68)] bg-[#2D0A10]"
            >
              <img
                src="/src/assets/images/royal_palace_doors_1795152702162.jpg"
                alt="Carved heritage wooden palace entrance left door"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-center select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#1A0408]/45 via-transparent to-[#1A0408]/25 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#C5933E]/30 via-[#F2D184]/95 to-[#C5933E]/30 pointer-events-none"
              />
            </motion.div>

            {/* Right Carved Palace Door */}
            <motion.div
              initial={{ rotateY: 0, scale: 1, x: 0 }}
              animate={
                isOpening
                  ? { rotateY: 112, scale: 1.16, x: '14%' }
                  : { rotateY: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpen}
              className="door-panel-right absolute top-0 right-0 w-1/2 h-full overflow-hidden cursor-pointer border-l border-[#D4A24C]/75 shadow-[-14px_0_44px_rgba(0,0,0,0.68)] bg-[#2D0A10]"
            >
              <img
                src="/src/assets/images/royal_palace_doors_1795152702162.jpg"
                alt="Carved heritage wooden palace entrance right door"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-center -translate-x-1/2 select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-l from-[#1A0408]/45 via-transparent to-[#1A0408]/25 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#C5933E]/30 via-[#F2D184]/95 to-[#C5933E]/30 pointer-events-none"
              />
            </motion.div>

            {/* Subtle bottom vignette so the name plate always stands out cleanly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#160306]/85 via-[#160306]/35 to-transparent z-10"
            />

            {/* Top Paithani Silk Lintel Strip */}
            <motion.div
              aria-hidden="true"
              animate={isOpening ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="paithani-border-strip absolute top-0 left-0 right-0 z-20"
            />

            {/* Responsive Overlay Column */}
            <div className="relative z-20 flex h-full w-full flex-col items-center justify-between px-4 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pt-12 sm:pb-10 pointer-events-none">
              <div aria-hidden="true" className="h-4 sm:h-8 shrink-0" />

              {/* Center Brass Latch Ring */}
              <motion.button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                aria-label="Open wedding invitation doors"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={isOpening ? { opacity: 0, scale: 0.72 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto relative flex h-16 w-16 sm:h-22 sm:w-22 items-center justify-center rounded-full border-2 border-[#F2D184]/85 bg-[#2A080E]/65 backdrop-blur-xs text-[#F2D184] shadow-[0_0_32px_rgba(212,162,76,0.45)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2D184] active:scale-95 cursor-pointer shrink-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-full border border-[#F2D184]/50 animate-ping [animation-duration:2.6s]"
                />
                <DoorOpen className="w-6 h-6 sm:w-8 sm:h-8 drop-shadow" aria-hidden="true" />
              </motion.button>

              {/* Bottom Bride & Groom Name Plate */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isOpening ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="flex flex-col items-center justify-center text-center shrink-0 max-w-full"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={isOpening}
                  aria-label="Open wedding invitation for Pallavi and Sagar"
                  className="pointer-events-auto inline-flex flex-col items-center rounded-xl border border-[#F2D184]/80 bg-[#23060A]/88 backdrop-blur-md px-7 py-2.5 sm:px-10 sm:py-3 text-[#FDF7EC] shadow-xl transition-colors duration-200 hover:bg-[#3A0B14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D184] cursor-pointer max-w-[92vw]"
                >
                  <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#F6DFA8] leading-tight">
                    {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
