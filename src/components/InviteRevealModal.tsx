// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";
// import { AnimatePresence, motion } from "motion/react";
// import { ArrowLeft, Calendar, Clock, Hand, MapPin, X } from "lucide-react";
// import { CeremonyEvent, WEDDING_CONFIG } from "../data/weddingData";
// import { ButterflyMark, DholIllustration } from "./MarathiOrnament";
// import { CeremonyAnimatedVideo } from "./CeremonyAnimatedVideo";

// interface InviteRevealModalProps {
//   event: CeremonyEvent | null;
//   onClose: () => void;
//   onRevealed: (eventKey: CeremonyEvent["key"]) => void;
// }

// interface FlyingButterfly {
//   id: number;
//   startX: number;
//   startY: number;
//   dx: number;
//   dy: number;
//   rot: number;
//   scale: number;
//   delay: number;
//   primary: string;
//   accent: string;
// }

// const BUTTERFLY_COLORS: Array<[string, string]> = [
//   ["#E5B24A", "#9A3340"],
//   ["#E27A9E", "#F4D58D"],
//   ["#D3A03E", "#C9456F"],
//   ["#F0A8BE", "#A98A46"],
// ];

// export const InviteRevealModal: React.FC<InviteRevealModalProps> = ({
//   event,
//   onClose,
//   onRevealed,
// }) => {
//   const [revealed, setRevealed] = useState(false);
//   const [coachDismissed, setCoachDismissed] = useState(false);
//   const [dholHits, setDholHits] = useState(0);
//   const [dholRecoiling, setDholRecoiling] = useState(false);
//   const [butterflies, setButterflies] = useState<FlyingButterfly[]>([]);

//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const stageRef = useRef<HTMLDivElement | null>(null);
//   const overlayRef = useRef<HTMLDivElement | null>(null);
//   const drawingRef = useRef(false);
//   const lastPosRef = useRef<{ x: number; y: number } | null>(null);
//   const revealedRef = useRef(false);

//   const completeReveal = useCallback(() => {
//     if (revealedRef.current) return;
//     revealedRef.current = true;
//     setRevealed(true);
//     if (event) {
//       onRevealed(event.key);
//     }
//   }, [event, onRevealed]);

//   // Lock background page scroll and reset modal scroll position to top whenever opened
//   useEffect(() => {
//     if (!event) return;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     if (overlayRef.current) {
//       overlayRef.current.scrollTop = 0;
//     }
//     return () => {
//       document.body.style.overflow = prevOverflow;
//     };
//   }, [event]);

//   useEffect(() => {
//     if (!event) return;
//     revealedRef.current = false;
//     setRevealed(false);
//     setCoachDismissed(false);
//     setDholHits(0);
//     setDholRecoiling(false);
//     setButterflies([]);
//     drawingRef.current = false;
//     lastPosRef.current = null;
//   }, [event]);

//   useEffect(() => {
//     if (!event) return;
//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape") onClose();
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [event, onClose]);

//   useEffect(() => {
//     if (!event || revealed) return;
//     const mode = event.reveal.mode;
//     if (mode !== "wipe-turmeric" && mode !== "wipe-henna") return;

//     const canvas = canvasRef.current;
//     const stage = stageRef.current;
//     if (!canvas || !stage) return;

//     const rect = stage.getBoundingClientRect();
//     const w = Math.max(240, Math.floor(rect.width));
//     const h = Math.max(300, Math.floor(rect.height));
//     canvas.width = w;
//     canvas.height = h;

//     const ctx = canvas.getContext("2d", { willReadFrequently: true });
//     if (!ctx) return;

//     ctx.globalCompositeOperation = "source-over";
//     const grad = ctx.createLinearGradient(0, 0, w, h);
//     if (mode === "wipe-henna") {
//       grad.addColorStop(0, "#6B4A22");
//       grad.addColorStop(0.5, "#523415");
//       grad.addColorStop(1, "#3D240C");
//     } else {
//       grad.addColorStop(0, "#E8B63E");
//       grad.addColorStop(0.5, "#D79820");
//       grad.addColorStop(1, "#C57F12");
//     }
//     ctx.fillStyle = grad;
//     ctx.fillRect(0, 0, w, h);

//     const specks = Math.floor((w * h) / 280);
//     for (let i = 0; i < specks; i++) {
//       const sx = Math.random() * w;
//       const sy = Math.random() * h;
//       const sr = 1 + Math.random() * 2;
//       ctx.fillStyle =
//         mode === "wipe-henna"
//           ? `rgba(142, 102, 48, ${0.12 + Math.random() * 0.22})`
//           : `rgba(255, 232, 152, ${0.14 + Math.random() * 0.24})`;
//       ctx.fillRect(sx, sy, sr, sr);
//     }

//     ctx.strokeStyle =
//       mode === "wipe-henna"
//         ? "rgba(232, 198, 126, 0.35)"
//         : "rgba(122, 34, 48, 0.22)";
//     ctx.lineWidth = 1.5;
//     ctx.strokeRect(14, 14, w - 28, h - 28);
//   }, [event, revealed]);

//   const scratchAt = (clientX: number, clientY: number) => {
//     const canvas = canvasRef.current;
//     if (!canvas || revealedRef.current) return;
//     const ctx = canvas.getContext("2d", { willReadFrequently: true });
//     if (!ctx) return;

//     const rect = canvas.getBoundingClientRect();
//     const x = ((clientX - rect.left) / rect.width) * canvas.width;
//     const y = ((clientY - rect.top) / rect.height) * canvas.height;
//     const brush = Math.max(24, canvas.width * 0.13);

//     ctx.globalCompositeOperation = "destination-out";
//     ctx.fillStyle = "rgba(0,0,0,1)";
//     ctx.strokeStyle = "rgba(0,0,0,1)";
//     ctx.beginPath();
//     ctx.arc(x, y, brush, 0, Math.PI * 2);
//     ctx.fill();

//     if (lastPosRef.current) {
//       ctx.lineWidth = brush * 2;
//       ctx.lineCap = "round";
//       ctx.lineJoin = "round";
//       ctx.beginPath();
//       ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
//       ctx.lineTo(x, y);
//       ctx.stroke();
//     }
//     lastPosRef.current = { x, y };
//   };

//   const evaluateClearedFraction = () => {
//     const canvas = canvasRef.current;
//     if (!canvas || revealedRef.current) return;
//     const ctx = canvas.getContext("2d", { willReadFrequently: true });
//     if (!ctx) return;

//     const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
//     let cleared = 0;
//     let total = 0;
//     for (let i = 3; i < data.length; i += 32) {
//       total++;
//       if (data[i] < 45) cleared++;
//     }
//     if (total > 0 && cleared / total > 0.38) {
//       completeReveal();
//     }
//   };

//   const handleDholTap = () => {
//     if (revealedRef.current) return;
//     setCoachDismissed(true);
//     setDholRecoiling(true);
//     window.setTimeout(() => setDholRecoiling(false), 200);
//     const next = dholHits + 1;
//     setDholHits(next);
//     if (next >= 2) {
//       window.setTimeout(() => completeReveal(), 320);
//     }
//   };

//   const handleButterflyRelease = () => {
//     if (revealedRef.current || butterflies.length > 0) return;
//     setCoachDismissed(true);

//     const flock: FlyingButterfly[] = Array.from({ length: 16 }, (_, idx) => {
//       const angle = (idx / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
//       const dist = 190 + Math.random() * 180;
//       const [primary, accent] = BUTTERFLY_COLORS[idx % BUTTERFLY_COLORS.length];
//       return {
//         id: idx,
//         startX: (Math.random() - 0.5) * 56,
//         startY: (Math.random() - 0.5) * 56,
//         dx: Math.cos(angle) * dist,
//         dy: Math.sin(angle) * dist - 90,
//         rot: (Math.random() - 0.5) * 70,
//         scale: 0.7 + Math.random() * 0.6,
//         delay: idx * 0.03,
//         primary,
//         accent,
//       };
//     });

//     setButterflies(flock);
//     window.setTimeout(() => completeReveal(), 850);
//   };

//   const isWipeMode =
//     event?.reveal.mode === "wipe-turmeric" ||
//     event?.reveal.mode === "wipe-henna";

//   if (typeof document === "undefined") return null;

//   return createPortal(
//     <AnimatePresence>
//       {event && (
//         <motion.div
//           ref={overlayRef}
//           key="invite-reveal-modal"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.25 }}
//           onClick={onClose}
//           className="fixed inset-0 z-[100] h-dvh w-full overflow-y-auto md:overflow-hidden overscroll-contain bg-[#140704]/95 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-label={`${event.nameEn} interactive invitation`}
//         >
//           <div className="min-h-full w-full md:h-full flex flex-col px-3 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-8">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.98, y: 8 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.98, y: 8 }}
//               transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
//               onClick={(e) => e.stopPropagation()}
//               className="mx-auto flex w-full max-w-[440px] flex-1 min-h-0 flex-col md:max-w-none"
//             >
//               {/* Always-Visible Top Action Header */}
//               <div className="mb-3 sm:mb-4 flex w-full shrink-0 items-center justify-between gap-2">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2D184]/65 bg-[#2A140A]/95 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#3F1E0E] transition-colors whitespace-nowrap cursor-pointer"
//                 >
//                   <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
//                   <span>Back</span>
//                 </button>
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   aria-label="Close invitation"
//                   className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2D184]/55 bg-[#2A140A]/95 text-[#FAF4E6] hover:bg-[#421F10] transition-colors cursor-pointer"
//                 >
//                   <X className="w-4 h-4" aria-hidden="true" />
//                 </button>
//               </div>

//               {/* Full-Screen 2-Column Layout on Tablet/Desktop, Centered Stack on Mobile */}
//               <div className="grid w-full flex-1 min-h-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(360px,46%)_1fr] gap-4 sm:gap-6 lg:gap-8 items-stretch">
//                 {/* Left: Animated Ceremony Film + Tactile Reveal Stage */}
//                 <div
//                   ref={stageRef}
//                   className="relative aspect-[3/4] md:aspect-auto md:h-full md:min-h-[420px] w-full overflow-hidden rounded-2xl border-2 border-[#D3A03E] bg-[#1D0B05] shadow-[0_20px_60px_rgba(0,0,0,0.7)] select-none"
//                 >
//                   <CeremonyAnimatedVideo event={event} isRevealed={revealed} />

//                   {/* LAYER 1: Turmeric / Henna Scratch-Off Canvas */}
//                   {!revealed && isWipeMode && (
//                     <>
//                       <canvas
//                         ref={canvasRef}
//                         onPointerDown={(e) => {
//                           setCoachDismissed(true);
//                           drawingRef.current = true;
//                           lastPosRef.current = null;
//                           e.currentTarget.setPointerCapture(e.pointerId);
//                           scratchAt(e.clientX, e.clientY);
//                         }}
//                         onPointerMove={(e) => {
//                           if (!drawingRef.current) return;
//                           scratchAt(e.clientX, e.clientY);
//                         }}
//                         onPointerUp={() => {
//                           if (!drawingRef.current) return;
//                           drawingRef.current = false;
//                           lastPosRef.current = null;
//                           evaluateClearedFraction();
//                         }}
//                         onPointerCancel={() => {
//                           drawingRef.current = false;
//                           lastPosRef.current = null;
//                         }}
//                         className="absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing z-20"
//                       />

//                       <div
//                         className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 px-6 text-center transition-opacity duration-300 ${
//                           coachDismissed ? "opacity-0" : "opacity-100"
//                         }`}
//                       >
//                         <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-white/80 bg-black/20">
//                           <Hand
//                             className="h-9 w-9 text-white animate-coach-swipe"
//                             aria-hidden="true"
//                           />
//                         </div>
//                         <div>
//                           <p className="font-display-serif italic text-2xl font-semibold text-white drop-shadow">
//                             {event.reveal.coachTitle}
//                           </p>
//                           <p className="mt-1 text-xs tracking-widest uppercase text-white/90 drop-shadow">
//                             {event.reveal.coachSub}
//                           </p>
//                         </div>
//                       </div>
//                     </>
//                   )}

//                   {/* LAYER 2: Interactive Dhol Tap Stage (Sangeet) */}
//                   {!revealed && event.reveal.mode === "tap-dhol" && (
//                     <div
//                       className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-5 text-center"
//                       style={{
//                         background:
//                           "radial-gradient(115% 85% at 50% 35%, #84202C 0%, #3F0D14 72%, #24060A 100%)",
//                       }}
//                     >
//                       <button
//                         type="button"
//                         onClick={handleDholTap}
//                         aria-label="Play the dhol"
//                         className={`relative rounded-3xl p-3 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F6DFA8] ${
//                           dholRecoiling ? "scale-90" : "hover:scale-105"
//                         }`}
//                       >
//                         <span
//                           aria-hidden="true"
//                           className="pointer-events-none absolute inset-0 rounded-full bg-[#F5C662]/20 blur-2xl"
//                         />
//                         <DholIllustration className="relative w-40 h-28 sm:w-44 sm:h-32 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
//                       </button>

//                       <div>
//                         <p className="font-display-serif italic text-2xl text-[#F6DFA8]">
//                           {dholHits === 0
//                             ? event.reveal.coachTitle
//                             : "One more beat!"}
//                         </p>
//                         <p className="mt-1 text-xs tracking-widest uppercase text-[#E8CFA1]">
//                           {event.reveal.coachSub}
//                         </p>
//                       </div>

//                       <div
//                         className="flex items-center gap-3"
//                         aria-label={`Dhol beats: ${dholHits} of 2`}
//                       >
//                         {[0, 1].map((idx) => (
//                           <span
//                             key={idx}
//                             className={`h-3 w-3 rounded-full transition-all duration-200 ${
//                               dholHits > idx
//                                 ? "bg-[#D3A03E] scale-125 shadow-[0_0_12px_#F6DFA8]"
//                                 : "bg-white/25"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* LAYER 3: Butterfly Release Stage (Wedding Ceremony) */}
//                   {!revealed && event.reveal.mode === "butterfly" && (
//                     <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-5 text-center bg-[#FAF4E6]/85 backdrop-blur-md">
//                       <button
//                         type="button"
//                         onClick={handleButterflyRelease}
//                         aria-label="Set the butterflies free"
//                         className="group relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D3A03E]/70 bg-[#FFFCF3]/90 shadow-[0_14px_34px_rgba(122,34,48,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
//                       >
//                         <ButterflyMark className="w-14 h-12 butterfly-wings" />
//                       </button>

//                       <div
//                         className={
//                           butterflies.length > 0
//                             ? "opacity-0 transition-opacity duration-300"
//                             : ""
//                         }
//                       >
//                         <p className="font-display-serif italic text-2xl font-semibold text-[#7A2230]">
//                           {event.reveal.coachTitle}
//                         </p>
//                         <p className="mt-1 text-xs tracking-widest uppercase text-[#8A7355]">
//                           {event.reveal.coachSub}
//                         </p>
//                       </div>

//                       {butterflies.map((b) => (
//                         <motion.div
//                           key={b.id}
//                           initial={{
//                             x: b.startX,
//                             y: b.startY,
//                             opacity: 0,
//                             scale: 0.4,
//                             rotate: 0,
//                           }}
//                           animate={{
//                             x: b.dx,
//                             y: b.dy,
//                             opacity: [0, 1, 1, 0],
//                             scale: b.scale,
//                             rotate: b.rot,
//                           }}
//                           transition={{
//                             duration: 0.9,
//                             delay: b.delay,
//                             ease: [0.16, 1, 0.3, 1],
//                           }}
//                           className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
//                         >
//                           <ButterflyMark
//                             className="w-12 h-10 butterfly-wings"
//                             primaryColor={b.primary}
//                             accentColor={b.accent}
//                           />
//                         </motion.div>
//                       ))}
//                     </div>
//                   )}

//                   {!revealed && (
//                     <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 text-center px-2">
//                       <span className="text-[11px] font-medium tracking-widest uppercase text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
//                         {event.reveal.hint}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Right (Tablet/Desktop) / Below (Mobile): Ceremony Details Panel */}
//                 <div className="flex h-full flex-col justify-between overflow-y-auto rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] p-5 sm:p-8 lg:p-10 text-[#4A3524] shadow-2xl">
//                   <div>
//                     <p className="text-[11px] lg:text-xs tracking-[0.24em] uppercase text-[#A98A46]">
//                       Ceremony Invitation Details
//                     </p>
//                     <h3 className="mt-1 font-display-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#7A2230] leading-tight">
//                       {event.nameEn}
//                     </h3>
//                     <p className="mt-1 text-sm lg:text-base font-medium text-[#9A3340]">
//                       {event.subtitleEn}
//                     </p>

//                     <p className="mt-3 font-display-serif italic text-base lg:text-xl text-[#5E4633]">
//                       “{event.quote}”
//                     </p>

//                     <div className="my-5 gold-divider" aria-hidden="true" />

//                     <div className="space-y-4 text-sm lg:text-base">
//                       <div className="flex items-start gap-3">
//                         <Calendar
//                           className="w-4 h-4 lg:w-5 lg:h-5 text-[#A98A46] shrink-0 mt-0.5"
//                           aria-hidden="true"
//                         />
//                         <div>
//                           <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">
//                             Date
//                           </p>
//                           <p className="font-semibold text-[#4A3524]">
//                             {event.fullDateEn}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-start gap-3">
//                         <Clock
//                           className="w-4 h-4 lg:w-5 lg:h-5 text-[#A98A46] shrink-0 mt-0.5"
//                           aria-hidden="true"
//                         />
//                         <div>
//                           <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">
//                             Time
//                           </p>
//                           <p className="font-semibold text-[#4A3524] tabular-nums">
//                             {event.timeText}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-start gap-3">
//                         <MapPin
//                           className="w-4 h-4 lg:w-5 lg:h-5 text-[#9A3340] shrink-0 mt-0.5"
//                           aria-hidden="true"
//                         />
//                         <div>
//                           <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">
//                             Location
//                           </p>
//                           <p className="font-semibold text-[#4A3524] leading-snug">
//                             {event.venueLine}
//                           </p>
//                           <p className="text-xs lg:text-sm text-[#7A6147] mt-0.5">
//                             {event.venueSubLine}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mt-6 pt-5 border-t border-[#E9DCC0] flex flex-wrap gap-3">
//                     <a
//                       href={event.mapUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-xs sm:text-sm lg:text-base font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
//                     >
//                       <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
//                       <span>Open Location Map</span>
//                     </a>
//                     <button
//                       type="button"
//                       onClick={onClose}
//                       className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D3A03E] bg-[#FAF4E6] px-5 py-3 text-xs sm:text-sm lg:text-base font-medium text-[#4A3524] hover:bg-[#EFE2C6] transition-colors whitespace-nowrap cursor-pointer"
//                     >
//                       <ArrowLeft
//                         className="w-4 h-4 shrink-0"
//                         aria-hidden="true"
//                       />
//                       <span>Back</span>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>,
//     document.body,
//   );
// };
// import React, { useCallback, useEffect, useRef, useState } from 'react';
// import { createPortal } from 'react-dom';
// import { AnimatePresence, motion } from 'motion/react';
// import { ArrowLeft, Calendar, Clock, Hand, MapPin, X } from 'lucide-react';
// import { CeremonyEvent, WEDDING_CONFIG } from '../data/weddingData';
// import { ButterflyMark, DholIllustration } from './MarathiOrnament';
// import { CeremonyAnimatedVideo } from './CeremonyAnimatedVideo';

// interface InviteRevealModalProps {
//   event: CeremonyEvent | null;
//   onClose: () => void;
//   onRevealed: (eventKey: CeremonyEvent['key']) => void;
// }

// interface FlyingButterfly {
//   id: number;
//   startX: number;
//   startY: number;
//   dx: number;
//   dy: number;
//   rot: number;
//   scale: number;
//   delay: number;
//   primary: string;
//   accent: string;
// }

// const BUTTERFLY_COLORS: Array<[string, string]> = [
//   ['#E5B24A', '#9A3340'],
//   ['#E27A9E', '#F4D58D'],
//   ['#D3A03E', '#C9456F'],
//   ['#F0A8BE', '#A98A46'],
// ];

// export const InviteRevealModal: React.FC<InviteRevealModalProps> = ({
//   event,
//   onClose,
//   onRevealed,
// }) => {
//   const [revealed, setRevealed] = useState(false);
//   const [coachDismissed, setCoachDismissed] = useState(false);
//   const [dholHits, setDholHits] = useState(0);
//   const [dholRecoiling, setDholRecoiling] = useState(false);
//   const [butterflies, setButterflies] = useState<FlyingButterfly[]>([]);

//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const stageRef = useRef<HTMLDivElement | null>(null);
//   const overlayRef = useRef<HTMLDivElement | null>(null);
//   const drawingRef = useRef(false);
//   const lastPosRef = useRef<{ x: number; y: number } | null>(null);
//   const revealedRef = useRef(false);

//   const completeReveal = useCallback(() => {
//     if (revealedRef.current) return;
//     revealedRef.current = true;
//     setRevealed(true);
//     if (event) {
//       onRevealed(event.key);
//     }
//   }, [event, onRevealed]);

//   // Lock background page scroll and reset modal scroll position to top whenever opened
//   useEffect(() => {
//     if (!event) return;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     if (overlayRef.current) {
//       overlayRef.current.scrollTop = 0;
//     }
//     return () => {
//       document.body.style.overflow = prevOverflow;
//     };
//   }, [event]);

//   useEffect(() => {
//     if (!event) return;
//     revealedRef.current = false;
//     setRevealed(false);
//     setCoachDismissed(false);
//     setDholHits(0);
//     setDholRecoiling(false);
//     setButterflies([]);
//     drawingRef.current = false;
//     lastPosRef.current = null;
//   }, [event]);

//   useEffect(() => {
//     if (!event) return;
//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') onClose();
//     };
//     window.addEventListener('keydown', onKeyDown);
//     return () => window.removeEventListener('keydown', onKeyDown);
//   }, [event, onClose]);

//   useEffect(() => {
//     if (!event || revealed) return;
//     const mode = event.reveal.mode;
//     if (mode !== 'wipe-turmeric' && mode !== 'wipe-henna') return;

//     const canvas = canvasRef.current;
//     const stage = stageRef.current;
//     if (!canvas || !stage) return;

//     const rect = stage.getBoundingClientRect();
//     const w = Math.max(240, Math.floor(rect.width));
//     const h = Math.max(300, Math.floor(rect.height));
//     canvas.width = w;
//     canvas.height = h;

//     const ctx = canvas.getContext('2d', { willReadFrequently: true });
//     if (!ctx) return;

//     ctx.globalCompositeOperation = 'source-over';
//     const grad = ctx.createLinearGradient(0, 0, w, h);
//     if (mode === 'wipe-henna') {
//       grad.addColorStop(0, '#6B4A22');
//       grad.addColorStop(0.5, '#523415');
//       grad.addColorStop(1, '#3D240C');
//     } else {
//       grad.addColorStop(0, '#E8B63E');
//       grad.addColorStop(0.5, '#D79820');
//       grad.addColorStop(1, '#C57F12');
//     }
//     ctx.fillStyle = grad;
//     ctx.fillRect(0, 0, w, h);

//     const specks = Math.floor((w * h) / 280);
//     for (let i = 0; i < specks; i++) {
//       const sx = Math.random() * w;
//       const sy = Math.random() * h;
//       const sr = 1 + Math.random() * 2;
//       ctx.fillStyle =
//         mode === 'wipe-henna'
//           ? `rgba(142, 102, 48, ${0.12 + Math.random() * 0.22})`
//           : `rgba(255, 232, 152, ${0.14 + Math.random() * 0.24})`;
//       ctx.fillRect(sx, sy, sr, sr);
//     }

//     ctx.strokeStyle =
//       mode === 'wipe-henna' ? 'rgba(232, 198, 126, 0.35)' : 'rgba(122, 34, 48, 0.22)';
//     ctx.lineWidth = 1.5;
//     ctx.strokeRect(14, 14, w - 28, h - 28);
//   }, [event, revealed]);

//   const scratchAt = (clientX: number, clientY: number) => {
//     const canvas = canvasRef.current;
//     if (!canvas || revealedRef.current) return;
//     const ctx = canvas.getContext('2d', { willReadFrequently: true });
//     if (!ctx) return;

//     const rect = canvas.getBoundingClientRect();
//     const x = ((clientX - rect.left) / rect.width) * canvas.width;
//     const y = ((clientY - rect.top) / rect.height) * canvas.height;
//     const brush = Math.max(24, canvas.width * 0.13);

//     ctx.globalCompositeOperation = 'destination-out';
//     ctx.fillStyle = 'rgba(0,0,0,1)';
//     ctx.strokeStyle = 'rgba(0,0,0,1)';
//     ctx.beginPath();
//     ctx.arc(x, y, brush, 0, Math.PI * 2);
//     ctx.fill();

//     if (lastPosRef.current) {
//       ctx.lineWidth = brush * 2;
//       ctx.lineCap = 'round';
//       ctx.lineJoin = 'round';
//       ctx.beginPath();
//       ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
//       ctx.lineTo(x, y);
//       ctx.stroke();
//     }
//     lastPosRef.current = { x, y };
//   };

//   const evaluateClearedFraction = () => {
//     const canvas = canvasRef.current;
//     if (!canvas || revealedRef.current) return;
//     const ctx = canvas.getContext('2d', { willReadFrequently: true });
//     if (!ctx) return;

//     const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
//     let cleared = 0;
//     let total = 0;
//     for (let i = 3; i < data.length; i += 32) {
//       total++;
//       if (data[i] < 45) cleared++;
//     }
//     if (total > 0 && cleared / total > 0.38) {
//       completeReveal();
//     }
//   };

//   const handleDholTap = () => {
//     if (revealedRef.current) return;
//     setCoachDismissed(true);
//     setDholRecoiling(true);
//     window.setTimeout(() => setDholRecoiling(false), 200);
//     const next = dholHits + 1;
//     setDholHits(next);
//     if (next >= 2) {
//       window.setTimeout(() => completeReveal(), 320);
//     }
//   };

//   const handleButterflyRelease = () => {
//     if (revealedRef.current || butterflies.length > 0) return;
//     setCoachDismissed(true);

//     const flock: FlyingButterfly[] = Array.from({ length: 16 }, (_, idx) => {
//       const angle = (idx / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
//       const dist = 190 + Math.random() * 180;
//       const [primary, accent] = BUTTERFLY_COLORS[idx % BUTTERFLY_COLORS.length];
//       return {
//         id: idx,
//         startX: (Math.random() - 0.5) * 56,
//         startY: (Math.random() - 0.5) * 56,
//         dx: Math.cos(angle) * dist,
//         dy: Math.sin(angle) * dist - 90,
//         rot: (Math.random() - 0.5) * 70,
//         scale: 0.7 + Math.random() * 0.6,
//         delay: idx * 0.03,
//         primary,
//         accent,
//       };
//     });

//     setButterflies(flock);
//     window.setTimeout(() => completeReveal(), 850);
//   };

//   const isWipeMode =
//     event?.reveal.mode === 'wipe-turmeric' || event?.reveal.mode === 'wipe-henna';

//   if (typeof document === 'undefined') return null;

//   return createPortal(
//     <AnimatePresence>
//       {event && (
//         <motion.div
//           ref={overlayRef}
//           key="invite-reveal-modal"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.25 }}
//           onClick={onClose}
//           className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-[#140704]/90 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-label={`${event.nameEn} interactive invitation`}
//         >
//           <div className="min-h-full w-full flex items-start sm:items-center justify-center px-3 py-4 sm:px-6 sm:py-8">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.96, y: 12 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.96, y: 12 }}
//               transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
//               onClick={(e) => e.stopPropagation()}
//               className="mx-auto w-full max-w-[400px] md:max-w-[740px]"
//             >
//               {/* Always-Visible Top Action Header */}
//               <div className="mb-3 flex items-center justify-between gap-2">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2D184]/65 bg-[#2A140A]/95 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#3F1E0E] transition-colors whitespace-nowrap cursor-pointer"
//                 >
//                   <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
//                   <span>Back</span>
//                 </button>
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   aria-label="Close invitation"
//                   className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2D184]/55 bg-[#2A140A]/95 text-[#FAF4E6] hover:bg-[#421F10] transition-colors cursor-pointer"
//                 >
//                   <X className="w-4 h-4" aria-hidden="true" />
//                 </button>
//               </div>

//               {/* Clean 2-Column Layout on Tablet/Desktop, Centered Stack on Mobile */}
//               <div className="grid grid-cols-1 md:grid-cols-[310px_1fr] gap-4 items-stretch">
//                 {/* Left: 3:4 Portrait Animated Ceremony Film + Tactile Reveal Stage */}
//                 <div
//                   ref={stageRef}
//                   className="relative aspect-[3/4] w-full max-w-[330px] mx-auto md:max-w-none overflow-hidden rounded-2xl border-2 border-[#D3A03E] bg-[#1D0B05] shadow-[0_20px_60px_rgba(0,0,0,0.7)] select-none"
//                 >
//                   <CeremonyAnimatedVideo event={event} isRevealed={revealed} />

//                   {/* LAYER 1: Turmeric / Henna Scratch-Off Canvas */}
//                   {!revealed && isWipeMode && (
//                     <>
//                       <canvas
//                         ref={canvasRef}
//                         onPointerDown={(e) => {
//                           setCoachDismissed(true);
//                           drawingRef.current = true;
//                           lastPosRef.current = null;
//                           e.currentTarget.setPointerCapture(e.pointerId);
//                           scratchAt(e.clientX, e.clientY);
//                         }}
//                         onPointerMove={(e) => {
//                           if (!drawingRef.current) return;
//                           scratchAt(e.clientX, e.clientY);
//                         }}
//                         onPointerUp={() => {
//                           if (!drawingRef.current) return;
//                           drawingRef.current = false;
//                           lastPosRef.current = null;
//                           evaluateClearedFraction();
//                         }}
//                         onPointerCancel={() => {
//                           drawingRef.current = false;
//                           lastPosRef.current = null;
//                         }}
//                         className="absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing z-20"
//                       />

//                       <div
//                         className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 px-6 text-center transition-opacity duration-300 ${
//                           coachDismissed ? 'opacity-0' : 'opacity-100'
//                         }`}
//                       >
//                         <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-white/80 bg-black/20">
//                           <Hand className="h-9 w-9 text-white animate-coach-swipe" aria-hidden="true" />
//                         </div>
//                         <div>
//                           <p className="font-display-serif italic text-2xl font-semibold text-white drop-shadow">
//                             {event.reveal.coachTitle}
//                           </p>
//                           <p className="mt-1 text-xs tracking-widest uppercase text-white/90 drop-shadow">
//                             {event.reveal.coachSub}
//                           </p>
//                         </div>
//                       </div>
//                     </>
//                   )}

//                   {/* LAYER 2: Interactive Dhol Tap Stage (Sangeet) */}
//                   {!revealed && event.reveal.mode === 'tap-dhol' && (
//                     <div
//                       className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-5 text-center"
//                       style={{
//                         background:
//                           'radial-gradient(115% 85% at 50% 35%, #84202C 0%, #3F0D14 72%, #24060A 100%)',
//                       }}
//                     >
//                       <button
//                         type="button"
//                         onClick={handleDholTap}
//                         aria-label="Play the dhol"
//                         className={`relative rounded-3xl p-3 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F6DFA8] ${
//                           dholRecoiling ? 'scale-90' : 'hover:scale-105'
//                         }`}
//                       >
//                         <span
//                           aria-hidden="true"
//                           className="pointer-events-none absolute inset-0 rounded-full bg-[#F5C662]/20 blur-2xl"
//                         />
//                         <DholIllustration className="relative w-40 h-28 sm:w-44 sm:h-32 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
//                       </button>

//                       <div>
//                         <p className="font-display-serif italic text-2xl text-[#F6DFA8]">
//                           {dholHits === 0 ? event.reveal.coachTitle : 'One more beat!'}
//                         </p>
//                         <p className="mt-1 text-xs tracking-widest uppercase text-[#E8CFA1]">
//                           {event.reveal.coachSub}
//                         </p>
//                       </div>

//                       <div className="flex items-center gap-3" aria-label={`Dhol beats: ${dholHits} of 2`}>
//                         {[0, 1].map((idx) => (
//                           <span
//                             key={idx}
//                             className={`h-3 w-3 rounded-full transition-all duration-200 ${
//                               dholHits > idx
//                                 ? 'bg-[#D3A03E] scale-125 shadow-[0_0_12px_#F6DFA8]'
//                                 : 'bg-white/25'
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* LAYER 3: Butterfly Release Stage (Wedding Ceremony) */}
//                   {!revealed && event.reveal.mode === 'butterfly' && (
//                     <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-5 text-center bg-[#FAF4E6]/85 backdrop-blur-md">
//                       <button
//                         type="button"
//                         onClick={handleButterflyRelease}
//                         aria-label="Set the butterflies free"
//                         className="group relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D3A03E]/70 bg-[#FFFCF3]/90 shadow-[0_14px_34px_rgba(122,34,48,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
//                       >
//                         <ButterflyMark className="w-14 h-12 butterfly-wings" />
//                       </button>

//                       <div className={butterflies.length > 0 ? 'opacity-0 transition-opacity duration-300' : ''}>
//                         <p className="font-display-serif italic text-2xl font-semibold text-[#7A2230]">
//                           {event.reveal.coachTitle}
//                         </p>
//                         <p className="mt-1 text-xs tracking-widest uppercase text-[#8A7355]">
//                           {event.reveal.coachSub}
//                         </p>
//                       </div>

//                       {butterflies.map((b) => (
//                         <motion.div
//                           key={b.id}
//                           initial={{ x: b.startX, y: b.startY, opacity: 0, scale: 0.4, rotate: 0 }}
//                           animate={{
//                             x: b.dx,
//                             y: b.dy,
//                             opacity: [0, 1, 1, 0],
//                             scale: b.scale,
//                             rotate: b.rot,
//                           }}
//                           transition={{ duration: 0.9, delay: b.delay, ease: [0.16, 1, 0.3, 1] }}
//                           className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
//                         >
//                           <ButterflyMark
//                             className="w-12 h-10 butterfly-wings"
//                             primaryColor={b.primary}
//                             accentColor={b.accent}
//                           />
//                         </motion.div>
//                       ))}
//                     </div>
//                   )}

//                   {!revealed && (
//                     <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 text-center px-2">
//                       <span className="text-[11px] font-medium tracking-widest uppercase text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
//                         {event.reveal.hint}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Right (Desktop) / Below (Mobile): Ceremony Details Panel */}
//                 <div className="flex flex-col justify-between rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] p-5 sm:p-6 text-[#4A3524] shadow-2xl">
//                   <div>
//                     <p className="text-[11px] tracking-[0.24em] uppercase text-[#A98A46]">
//                       Ceremony Invitation Details
//                     </p>
//                     <h3 className="mt-1 font-display-serif text-2xl sm:text-3xl font-semibold text-[#7A2230] leading-tight">
//                       {event.nameEn}
//                     </h3>
//                     <p className="mt-0.5 text-sm font-medium text-[#9A3340]">
//                       {event.subtitleEn}
//                     </p>

//                     <p className="mt-2.5 font-display-serif italic text-base text-[#5E4633]">
//                       “{event.quote}”
//                     </p>

//                     <div className="my-4 gold-divider" aria-hidden="true" />

//                     <div className="space-y-3 text-sm">
//                       <div className="flex items-start gap-3">
//                         <Calendar className="w-4 h-4 text-[#A98A46] shrink-0 mt-0.5" aria-hidden="true" />
//                         <div>
//                           <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">Date</p>
//                           <p className="font-semibold text-[#4A3524]">{event.fullDateEn}</p>
//                         </div>
//                       </div>

//                       <div className="flex items-start gap-3">
//                         <Clock className="w-4 h-4 text-[#A98A46] shrink-0 mt-0.5" aria-hidden="true" />
//                         <div>
//                           <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">Time</p>
//                           <p className="font-semibold text-[#4A3524] tabular-nums">{event.timeText}</p>
//                         </div>
//                       </div>

//                       <div className="flex items-start gap-3">
//                         <MapPin className="w-4 h-4 text-[#9A3340] shrink-0 mt-0.5" aria-hidden="true" />
//                         <div>
//                           <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">Location</p>
//                           <p className="font-semibold text-[#4A3524] leading-snug">{event.venueLine}</p>
//                           <p className="text-xs text-[#7A6147] mt-0.5">{event.venueSubLine}</p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mt-5 pt-4 border-t border-[#E9DCC0] flex flex-wrap gap-2.5">
//                     <a
//                       href={event.mapUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
//                     >
//                       <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
//                       <span>Open Location Map</span>
//                     </a>
//                     <button
//                       type="button"
//                       onClick={onClose}
//                       className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D3A03E] bg-[#FAF4E6] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#4A3524] hover:bg-[#EFE2C6] transition-colors whitespace-nowrap cursor-pointer"
//                     >
//                       <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
//                       <span>Back</span>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>,
//     document.body
//   );
// };
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Calendar, Clock, Hand, MapPin, X } from "lucide-react";
import { CeremonyEvent, WEDDING_CONFIG } from "../data/weddingData";
import { ButterflyMark, DholIllustration } from "./MarathiOrnament";
import { CeremonyAnimatedVideo } from "./CeremonyAnimatedVideo";

interface InviteRevealModalProps {
  event: CeremonyEvent | null;
  onClose: () => void;
  onRevealed: (eventKey: CeremonyEvent["key"]) => void;
}

interface FlyingButterfly {
  id: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  rot: number;
  scale: number;
  delay: number;
  primary: string;
  accent: string;
}

const BUTTERFLY_COLORS: Array<[string, string]> = [
  ["#E5B24A", "#9A3340"],
  ["#E27A9E", "#F4D58D"],
  ["#D3A03E", "#C9456F"],
  ["#F0A8BE", "#A98A46"],
];

export const InviteRevealModal: React.FC<InviteRevealModalProps> = ({
  event,
  onClose,
  onRevealed,
}) => {
  const [revealed, setRevealed] = useState(false);
  const [coachDismissed, setCoachDismissed] = useState(false);
  const [dholHits, setDholHits] = useState(0);
  const [dholRecoiling, setDholRecoiling] = useState(false);
  const [butterflies, setButterflies] = useState<FlyingButterfly[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(false);

  const completeReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    if (event) {
      onRevealed(event.key);
    }
  }, [event, onRevealed]);

  // Lock background page scroll and reset modal scroll position to top whenever opened
  useEffect(() => {
    if (!event) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (overlayRef.current) {
      overlayRef.current.scrollTop = 0;
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [event]);

  useEffect(() => {
    if (!event) return;
    revealedRef.current = false;
    setRevealed(false);
    setCoachDismissed(false);
    setDholHits(0);
    setDholRecoiling(false);
    setButterflies([]);
    drawingRef.current = false;
    lastPosRef.current = null;
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [event, onClose]);

  useEffect(() => {
    if (!event || revealed) return;
    const mode = event.reveal.mode;
    if (mode !== "wipe-turmeric" && mode !== "wipe-henna") return;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const rect = stage.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
    const h = Math.max(300, Math.floor(rect.height));
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (mode === "wipe-henna") {
      grad.addColorStop(0, "#6B4A22");
      grad.addColorStop(0.5, "#523415");
      grad.addColorStop(1, "#3D240C");
    } else {
      grad.addColorStop(0, "#E8B63E");
      grad.addColorStop(0.5, "#D79820");
      grad.addColorStop(1, "#C57F12");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const specks = Math.floor((w * h) / 280);
    for (let i = 0; i < specks; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = 1 + Math.random() * 2;
      ctx.fillStyle =
        mode === "wipe-henna"
          ? `rgba(142, 102, 48, ${0.12 + Math.random() * 0.22})`
          : `rgba(255, 232, 152, ${0.14 + Math.random() * 0.24})`;
      ctx.fillRect(sx, sy, sr, sr);
    }

    ctx.strokeStyle =
      mode === "wipe-henna"
        ? "rgba(232, 198, 126, 0.35)"
        : "rgba(122, 34, 48, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, w - 28, h - 28);
  }, [event, revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const brush = Math.max(24, canvas.width * 0.13);

    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.beginPath();
    ctx.arc(x, y, brush, 0, Math.PI * 2);
    ctx.fill();

    if (lastPosRef.current) {
      ctx.lineWidth = brush * 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    lastPosRef.current = { x, y };
  };

  const evaluateClearedFraction = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total++;
      if (data[i] < 45) cleared++;
    }
    if (total > 0 && cleared / total > 0.38) {
      completeReveal();
    }
  };

  const handleDholTap = () => {
    if (revealedRef.current) return;
    setCoachDismissed(true);
    setDholRecoiling(true);
    window.setTimeout(() => setDholRecoiling(false), 200);
    const next = dholHits + 1;
    setDholHits(next);
    if (next >= 2) {
      window.setTimeout(() => completeReveal(), 320);
    }
  };

  const handleButterflyRelease = () => {
    if (revealedRef.current || butterflies.length > 0) return;
    setCoachDismissed(true);

    const flock: FlyingButterfly[] = Array.from({ length: 16 }, (_, idx) => {
      const angle = (idx / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 190 + Math.random() * 180;
      const [primary, accent] = BUTTERFLY_COLORS[idx % BUTTERFLY_COLORS.length];
      return {
        id: idx,
        startX: (Math.random() - 0.5) * 56,
        startY: (Math.random() - 0.5) * 56,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 90,
        rot: (Math.random() - 0.5) * 70,
        scale: 0.7 + Math.random() * 0.6,
        delay: idx * 0.03,
        primary,
        accent,
      };
    });

    setButterflies(flock);
    window.setTimeout(() => completeReveal(), 850);
  };

  const isWipeMode =
    event?.reveal.mode === "wipe-turmeric" ||
    event?.reveal.mode === "wipe-henna";

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {event && (
        <motion.div
          ref={overlayRef}
          key="invite-reveal-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] h-dvh w-full overflow-y-auto md:overflow-hidden overscroll-contain bg-[#140704]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${event.nameEn} interactive invitation`}
        >
          <div className="min-h-full w-full md:h-full flex flex-col px-3 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[440px] flex-1 min-h-0 flex-col md:max-w-none"
            >
              {/* Always-Visible Top Action Header */}
              <div className="mb-3 sm:mb-4 flex w-full shrink-0 items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2D184]/65 bg-[#2A140A]/95 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#3F1E0E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close invitation"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2D184]/55 bg-[#2A140A]/95 text-[#FAF4E6] hover:bg-[#421F10] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Full-Screen 2-Column Layout on Tablet/Desktop, Centered Stack on Mobile */}
              <div className="grid w-full flex-1 min-h-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(360px,46%)_1fr] gap-4 sm:gap-6 lg:gap-8 items-stretch">
                {/* Left: Animated Ceremony Film + Tactile Reveal Stage */}
                <div
                  ref={stageRef}
                  className="relative aspect-[3/4] md:aspect-auto md:h-full md:min-h-[420px] w-full overflow-hidden rounded-2xl border-2 border-[#D3A03E] bg-[#1D0B05] shadow-[0_20px_60px_rgba(0,0,0,0.7)] select-none"
                >
                  <CeremonyAnimatedVideo event={event} isRevealed={revealed} />

                  {/* LAYER 1: Turmeric / Henna Scratch-Off Canvas */}
                  {!revealed && isWipeMode && (
                    <>
                      <canvas
                        ref={canvasRef}
                        onPointerDown={(e) => {
                          setCoachDismissed(true);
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
                          evaluateClearedFraction();
                        }}
                        onPointerCancel={() => {
                          drawingRef.current = false;
                          lastPosRef.current = null;
                        }}
                        className="absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing z-20"
                      />

                      <div
                        className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 px-6 text-center transition-opacity duration-300 ${
                          coachDismissed ? "opacity-0" : "opacity-100"
                        }`}
                      >
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-white/80 bg-black/20">
                          <Hand
                            className="h-9 w-9 text-white animate-coach-swipe"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <p className="font-display-serif italic text-2xl font-semibold text-white drop-shadow">
                            {event.reveal.coachTitle}
                          </p>
                          <p className="mt-1 text-xs tracking-widest uppercase text-white/90 drop-shadow">
                            {event.reveal.coachSub}
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {/* LAYER 2: Interactive Dhol Tap Stage (Sangeet) */}
                  {!revealed && event.reveal.mode === "tap-dhol" && (
                    <div
                      className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-5 text-center"
                      style={{
                        background:
                          "radial-gradient(115% 85% at 50% 35%, #84202C 0%, #3F0D14 72%, #24060A 100%)",
                      }}
                    >
                      <button
                        type="button"
                        onClick={handleDholTap}
                        aria-label="Play the dhol"
                        className={`relative rounded-3xl p-3 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F6DFA8] ${
                          dholRecoiling ? "scale-90" : "hover:scale-105"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full bg-[#F5C662]/20 blur-2xl"
                        />
                        <DholIllustration className="relative w-40 h-28 sm:w-44 sm:h-32 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
                      </button>

                      <div>
                        <p className="font-display-serif italic text-2xl text-[#F6DFA8]">
                          {dholHits === 0
                            ? event.reveal.coachTitle
                            : "One more beat!"}
                        </p>
                        <p className="mt-1 text-xs tracking-widest uppercase text-[#E8CFA1]">
                          {event.reveal.coachSub}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-3"
                        aria-label={`Dhol beats: ${dholHits} of 2`}
                      >
                        {[0, 1].map((idx) => (
                          <span
                            key={idx}
                            className={`h-3 w-3 rounded-full transition-all duration-200 ${
                              dholHits > idx
                                ? "bg-[#D3A03E] scale-125 shadow-[0_0_12px_#F6DFA8]"
                                : "bg-white/25"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* LAYER 3: Butterfly Release Stage (Wedding Ceremony) */}
                  {!revealed && event.reveal.mode === "butterfly" && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-5 text-center bg-[#FAF4E6]/85 backdrop-blur-md">
                      <button
                        type="button"
                        onClick={handleButterflyRelease}
                        aria-label="Set the butterflies free"
                        className="group relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D3A03E]/70 bg-[#FFFCF3]/90 shadow-[0_14px_34px_rgba(122,34,48,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <ButterflyMark className="w-14 h-12 butterfly-wings" />
                      </button>

                      <div
                        className={
                          butterflies.length > 0
                            ? "opacity-0 transition-opacity duration-300"
                            : ""
                        }
                      >
                        <p className="font-display-serif italic text-2xl font-semibold text-[#7A2230]">
                          {event.reveal.coachTitle}
                        </p>
                        <p className="mt-1 text-xs tracking-widest uppercase text-[#8A7355]">
                          {event.reveal.coachSub}
                        </p>
                      </div>

                      {butterflies.map((b) => (
                        <motion.div
                          key={b.id}
                          initial={{
                            x: b.startX,
                            y: b.startY,
                            opacity: 0,
                            scale: 0.4,
                            rotate: 0,
                          }}
                          animate={{
                            x: b.dx,
                            y: b.dy,
                            opacity: [0, 1, 1, 0],
                            scale: b.scale,
                            rotate: b.rot,
                          }}
                          transition={{
                            duration: 0.9,
                            delay: b.delay,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                        >
                          <ButterflyMark
                            className="w-12 h-10 butterfly-wings"
                            primaryColor={b.primary}
                            accentColor={b.accent}
                          />
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {!revealed && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 text-center px-2">
                      <span className="text-[11px] font-medium tracking-widest uppercase text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                        {event.reveal.hint}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right (Tablet/Desktop) / Below (Mobile): Ceremony Details Panel */}
                <div className="flex h-full flex-col justify-between overflow-y-auto rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] p-5 sm:p-8 lg:p-10 text-[#4A3524] shadow-2xl">
                  <div>
                    <p className="text-[11px] lg:text-xs tracking-[0.24em] uppercase text-[#A98A46]">
                      Ceremony Invitation Details
                    </p>
                    <h3 className="mt-1 font-display-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#7A2230] leading-tight">
                      {event.nameEn}
                    </h3>
                    <p className="mt-1 text-sm lg:text-base font-medium text-[#9A3340]">
                      {event.subtitleEn}
                    </p>

                    <p className="mt-3 font-display-serif italic text-base lg:text-xl text-[#5E4633]">
                      “{event.quote}”
                    </p>

                    <div className="my-5 gold-divider" aria-hidden="true" />

                    <div className="space-y-4 text-sm lg:text-base">
                      <div className="flex items-start gap-3">
                        <Calendar
                          className="w-4 h-4 lg:w-5 lg:h-5 text-[#A98A46] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">
                            Date
                          </p>
                          <p className="font-semibold text-[#4A3524]">
                            {event.fullDateEn}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock
                          className="w-4 h-4 lg:w-5 lg:h-5 text-[#A98A46] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">
                            Time
                          </p>
                          <p className="font-semibold text-[#4A3524] tabular-nums">
                            {event.timeText}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin
                          className="w-4 h-4 lg:w-5 lg:h-5 text-[#9A3340] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] tracking-widest uppercase text-[#8A7355]">
                            Location
                          </p>
                          <p className="font-semibold text-[#4A3524] leading-snug">
                            {event.venueLine}
                          </p>
                          <p className="text-xs lg:text-sm text-[#7A6147] mt-0.5">
                            {event.venueSubLine}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E9DCC0] flex flex-wrap gap-3">
                    {event.key === "wedding" && (
                      <a
                        href={event.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-xs sm:text-sm lg:text-base font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
                      >
                        <MapPin
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Open Location Map</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={onClose}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D3A03E] bg-[#FAF4E6] px-5 py-3 text-xs sm:text-sm lg:text-base font-medium text-[#4A3524] hover:bg-[#EFE2C6] transition-colors whitespace-nowrap cursor-pointer ${
                        event.key !== "wedding" ? "w-full" : ""
                      }`}
                    >
                      <ArrowLeft
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Back</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
