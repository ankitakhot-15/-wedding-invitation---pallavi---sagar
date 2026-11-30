// // import React, { useCallback, useEffect, useState } from "react";
// // import { motion } from "motion/react";
// // import { Calendar, Clock, MapPin } from "lucide-react";
// // import {
// //   CEREMONY_SCHEDULE,
// //   CeremonyEvent,
// //   WEDDING_CONFIG,
// // } from "../data/weddingData";
// // import {
// //   BrideCrestIcon,
// //   GroomCrestIcon,
// //   KalashCrest,
// //   LotusDivider,
// // } from "./MarathiOrnament";
// // import { CoupleAnimatedReel } from "./CoupleAnimatedReel";
// // import { CelebrationTimeline } from "./CelebrationTimeline";
// // import { InviteRevealModal } from "./InviteRevealModal";
// // import { MuhurthamScratchCard } from "./MuhurthamScratchCard";

// // interface WeddingInteriorProps {
// //   doorOpen: boolean;
// //   onCelebrateBurst: () => void;
// // }

// // type TeamChoice = "bride" | "groom" | null;

// // interface CountdownTime {
// //   days: number;
// //   hours: number;
// //   minutes: number;
// //   seconds: number;
// //   passed: boolean;
// // }

// // function computeCountdown(): CountdownTime {
// //   const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
// //   const now = Date.now();
// //   const diff = target - now;

// //   if (diff <= 0) {
// //     return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
// //   }

// //   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
// //   const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
// //   const minutes = Math.floor((diff / (1000 * 60)) % 60);
// //   const seconds = Math.floor((diff / 1000) % 60);

// //   return { days, hours, minutes, seconds, passed: false };
// // }

// // export const WeddingInterior: React.FC<WeddingInteriorProps> = ({
// //   doorOpen,
// //   onCelebrateBurst,
// // }) => {
// //   const [activeEvent, setActiveEvent] = useState<CeremonyEvent | null>(null);
// //   const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
// //   const [team, setTeam] = useState<TeamChoice>(null);
// //   const [countdown, setCountdown] = useState<CountdownTime>(() =>
// //     computeCountdown(),
// //   );

// //   useEffect(() => {
// //     const interval = window.setInterval(() => {
// //       setCountdown(computeCountdown());
// //     }, 1000);
// //     return () => window.clearInterval(interval);
// //   }, []);

// //   const handleSelectTeam = (choice: "bride" | "groom") => {
// //     setTeam(choice);
// //     onCelebrateBurst();
// //   };

// //   const handleEventRevealed = useCallback(
// //     (key: CeremonyEvent["key"]) => {
// //       setRevealedKeys((prev) => ({ ...prev, [key]: true }));
// //       onCelebrateBurst();
// //     },
// //     [onCelebrateBurst],
// //   );

// //   const scrollToSection = (id: string) => {
// //     const el = document.getElementById(id);
// //     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
// //   };

// //   return (
// //     <div className="relative min-h-dvh w-full bg-[#FAF4E6] text-[#4A3524]">
// //       {/* Clean 3-Zone Top Navigation Bar */}
// //       <header
// //         className={`sticky top-0 z-30 w-full border-b border-[#E9DCC0]/85 bg-[#FAF4E6]/92 backdrop-blur-md transition-opacity duration-500 ${
// //           doorOpen ? "opacity-100" : "opacity-0 pointer-events-none"
// //         }`}
// //       >
// //         <div className="flex w-full items-center justify-between gap-8 px-4 sm:px-8 lg:px-12 py-3">
// //           {/* Zone 1: Single-line wordmark */}
// //           <a
// //             href="#welcome"
// //             className="font-display-serif italic text-xl sm:text-2xl font-semibold tracking-tight text-[#7A2230] whitespace-nowrap shrink-0"
// //           >
// //             {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
// //           </a>

// //           {/* Zone 2: 4 single-line editorial links */}
// //           <nav
// //             aria-label="Wedding sections"
// //             className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4633]"
// //           >
// //             <a
// //               href="#couple"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Couple
// //             </a>
// //             <a
// //               href="#timeline"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Timeline
// //             </a>
// //             <a
// //               href="#invites"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Invitations
// //             </a>
// //             <a
// //               href="#venue"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Venue
// //             </a>
// //           </nav>

// //           {/* Zone 3: 1 Primary Action */}
// //           <div className="shrink-0">
// //             <a
// //               href={WEDDING_CONFIG.mapUrl}
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A2230] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
// //               <span>Venue Map</span>
// //             </a>
// //           </div>
// //         </div>
// //       </header>

// //       {/* Main Full-Screen Editorial Canvas */}
// //       <div className="w-full min-h-dvh bg-[#FAF4E6]">
// //         {/* ============================================================
// //             SECTION 1: POST-DOOR ANIMATED COUPLE & MANDAP REEL STAGE
// //            ============================================================ */}
// //         <CoupleAnimatedReel
// //           active={doorOpen}
// //           onScrollDown={() => scrollToSection("couple")}
// //         />

// //         {/* ============================================================
// //             SECTION 2: THE COUPLE MONOGRAPH CARD
// //            ============================================================ */}
// //         <section
// //           id="couple"
// //           className="relative w-full py-12 sm:py-22 px-4 sm:px-10 lg:px-16 sandal-paper"
// //         >
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true, amount: 0.25 }}
// //             transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
// //             className="heirloom-frame mx-auto w-full max-w-4xl rounded-xl bg-[#FFFCF3]/92 px-6 py-10 sm:px-14 sm:py-16 text-center shadow-[0_12px_40px_rgba(74,53,36,0.08)]"
// //           >
// //             <div className="mx-auto h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#D3A03E] shadow-[0_6px_22px_rgba(169,138,70,0.3)] bg-[#3B0B13]">
// //               <img
// //                 src={WEDDING_CONFIG.ganeshImage}
// //                 alt="Auspicious Ganesh Emblem"
// //                 referrerPolicy="no-referrer"
// //                 className="h-full w-full object-cover object-center"
// //               />
// //             </div>
// //             <p className="mt-5 font-display-serif italic text-base sm:text-lg text-[#9A3340]">
// //               {WEDDING_CONFIG.blessingEn}
// //             </p>

// //             <LotusDivider />

// //             <p className="font-body-mukta text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A98A46]">
// //               Two families, two hearts, one beautiful journey
// //             </p>

// //             <div className="mt-6 space-y-2">
// //               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
// //                 {WEDDING_CONFIG.brideFullEn}
// //               </div>
// //               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
// //                 {WEDDING_CONFIG.brideLineageEn}
// //               </p>

// //               <div
// //                 className="flex items-center justify-center gap-4 py-2"
// //                 aria-hidden="true"
// //               >
// //                 <span className="h-px w-16 bg-[#D3A03E]/70" />
// //                 <span className="font-display-serif italic text-3xl text-[#A98A46]">
// //                   &amp;
// //                 </span>
// //                 <span className="h-px w-16 bg-[#D3A03E]/70" />
// //               </div>

// //               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
// //                 {WEDDING_CONFIG.groomFullEn}
// //               </div>
// //               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
// //                 {WEDDING_CONFIG.groomLineageEn}
// //               </p>
// //             </div>

// //             <p className="mx-auto mt-7 max-w-lg font-display-serif italic text-lg sm:text-xl leading-relaxed text-[#5E4633]">
// //               “{WEDDING_CONFIG.inviteMessageEn}”
// //             </p>

// //             <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E9DCC0] border-y border-[#E9DCC0] py-5">
// //               <div className="py-3 sm:py-0 sm:px-4">
// //                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
// //                   When
// //                 </h3>
// //                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
// //                   {WEDDING_CONFIG.weddingDateShortEn}
// //                 </p>
// //                 <p className="text-xs text-[#8A7355]">
// //                   Thursday · {WEDDING_CONFIG.tithiEn}
// //                 </p>
// //               </div>
// //               <div className="py-3 sm:py-0 sm:px-4">
// //                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
// //                   Muhurtham
// //                 </h3>
// //                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524] tabular-nums">
// //                   {WEDDING_CONFIG.muhurthamEn}
// //                 </p>
// //                 <p className="text-xs text-[#8A7355]">
// //                   {WEDDING_CONFIG.muhurthamNoteEn}
// //                 </p>
// //               </div>
// //               <div className="py-3 sm:py-0 sm:px-4">
// //                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
// //                   Where
// //                 </h3>
// //                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
// //                   {WEDDING_CONFIG.venueNameEn}
// //                 </p>
// //                 <p className="text-xs text-[#8A7355]">
// //                   {WEDDING_CONFIG.venueAddressEn}
// //                 </p>
// //               </div>
// //             </div>

// //             <p className="mt-6 font-display-serif italic text-lg text-[#9A3340] tracking-wide">
// //               {WEDDING_CONFIG.hashtag}
// //             </p>
// //           </motion.div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 3: CELEBRATION TIMELINE WITH SCROLLING LOTUS
// //            ============================================================ */}
// //         <CelebrationTimeline onSelectEvent={(ev) => setActiveEvent(ev)} />

// //         {/* ============================================================
// //             SECTION 4: ONE BY ONE — INTERACTIVE INVITATION CARDS
// //            ============================================================ */}
// //         <section
// //           id="invites"
// //           className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 sandal-paper"
// //         >
// //           <div className="mx-auto w-full max-w-7xl">
// //             <div className="text-center">
// //               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
// //                 One by One · Tap Each Card to Explore
// //               </p>
// //               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230] [text-wrap:balance]">
// //                 Our Invitations
// //               </h2>
// //               <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#6D563E]">
// //                 Every celebration hides a tactile keepsake — scratch away henna
// //                 and turmeric, strike the Sangeet dhol, or release golden
// //                 butterflies for the Wedding Muhurtham.
// //               </p>
// //             </div>

// //             <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
// //               {CEREMONY_SCHEDULE.map((ev, index) => {
// //                 const isRevealed = Boolean(revealedKeys[ev.key]);
// //                 return (
// //                   <motion.article
// //                     key={ev.key}
// //                     initial={{ opacity: 0, y: 22 }}
// //                     whileInView={{ opacity: 1, y: 0 }}
// //                     viewport={{ once: true, amount: 0.2 }}
// //                     transition={{
// //                       duration: 0.55,
// //                       delay: index * 0.06,
// //                       ease: [0.22, 1, 0.36, 1],
// //                     }}
// //                     className="group flex flex-col overflow-hidden rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] shadow-[0_14px_36px_rgba(74,53,36,0.12)]"
// //                   >
// //                     {/* Illustrated Artwork Surface */}
// //                     <button
// //                       type="button"
// //                       onClick={() => setActiveEvent(ev)}
// //                       aria-label={`Open interactive ${ev.nameEn} invitation`}
// //                       className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFCF3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2230]"
// //                     >
// //                       <img
// //                         src={ev.cardImage}
// //                         alt={`${ev.nameEn} heirloom wedding card`}
// //                         referrerPolicy="no-referrer"
// //                         className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
// //                       />

// //                       {/* Clean centered crest inside artwork's safe frame */}
// //                       {ev.textPosition === "center-arch" ? (
// //                         <div className="pointer-events-none absolute inset-x-[21%] top-[30%] bottom-[29%] flex flex-col items-center justify-center text-center px-2">
// //                           <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A3340] font-medium">
// //                             With Divine Blessings
// //                           </p>
// //                           <p className="mt-1 font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#7A2230] leading-tight">
// //                             {WEDDING_CONFIG.brideEn} &amp;{" "}
// //                             {WEDDING_CONFIG.groomEn}
// //                           </p>
// //                           <p className="mt-1 text-xs sm:text-sm font-medium text-[#5E4633]">
// //                             {ev.nameEn}
// //                           </p>
// //                           <div className="my-2 h-px w-16 bg-[#D3A03E]/70" />
// //                           <p className="text-[11px] sm:text-xs font-semibold text-[#4A3524]">
// //                             {ev.fullDateEn}
// //                           </p>
// //                           <p className="text-[11px] font-medium text-[#7A2230] tabular-nums">
// //                             {ev.timeText}
// //                           </p>
// //                         </div>
// //                       ) : (
// //                         <div className="pointer-events-none absolute inset-x-[21%] bottom-[8.5%] h-[19%] flex flex-col items-center justify-center text-center px-2">
// //                           <p
// //                             className={`font-display-serif italic text-xl sm:text-2xl font-semibold leading-tight ${
// //                               ev.darkSurface
// //                                 ? "text-[#F6DFA8]"
// //                                 : "text-[#7A2230]"
// //                             }`}
// //                           >
// //                             {ev.nameEn}
// //                           </p>
// //                           <p
// //                             className={`mt-0.5 text-xs sm:text-sm font-medium tabular-nums ${
// //                               ev.darkSurface
// //                                 ? "text-[#FDF7EC]"
// //                                 : "text-[#5E4633]"
// //                             }`}
// //                           >
// //                             {ev.dateNumber} {ev.monthYear} · {ev.timeText}
// //                           </p>
// //                         </div>
// //                       )}

// //                       {/* Top contrast strip showing interactive reveal action */}
// //                       <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1B0C05]/65 to-transparent flex items-start justify-between px-4 pt-3.5">
// //                         <span className="text-xs font-medium tracking-wider uppercase text-[#FFF8EA] drop-shadow">
// //                           0{index + 1}. {ev.nameEn}
// //                         </span>
// //                         {!isRevealed && (
// //                           <span className="text-xs font-medium text-[#F6DFA8] drop-shadow">
// //                             {ev.reveal.actionPrompt} →
// //                           </span>
// //                         )}
// //                       </div>
// //                     </button>

// //                     {/* Immediately Visible Function Date, Time & Place Strip */}
// //                     <div className="flex flex-1 flex-col justify-between border-t border-[#E9DCC0] bg-[#FFFCF3] p-5 sm:p-6">
// //                       <div>
// //                         <div className="flex items-baseline justify-between gap-2">
// //                           <h3 className="font-display-serif text-2xl font-semibold text-[#7A2230]">
// //                             {ev.nameEn}
// //                           </h3>
// //                           <span className="text-xs font-medium text-[#A98A46]">
// //                             {ev.subtitleEn}
// //                           </span>
// //                         </div>

// //                         <div className="mt-3 space-y-2 text-sm text-[#4A3524]">
// //                           <div className="flex items-center gap-2.5">
// //                             <Calendar
// //                               className="w-4 h-4 text-[#A98A46] shrink-0"
// //                               aria-hidden="true"
// //                             />
// //                             <span className="font-semibold">
// //                               {ev.fullDateEn}
// //                             </span>
// //                           </div>
// //                           <div className="flex items-center gap-2.5">
// //                             <Clock
// //                               className="w-4 h-4 text-[#A98A46] shrink-0"
// //                               aria-hidden="true"
// //                             />
// //                             <span className="font-medium tabular-nums">
// //                               {ev.timeText}
// //                             </span>
// //                           </div>
// //                           <div className="flex items-start gap-2.5">
// //                             <MapPin
// //                               className="w-4 h-4 text-[#9A3340] shrink-0 mt-0.5"
// //                               aria-hidden="true"
// //                             />
// //                             <span className="font-medium leading-snug">
// //                               {ev.venueLine} · {ev.venueSubLine}
// //                             </span>
// //                           </div>
// //                         </div>
// //                       </div>

// //                       {!isRevealed && (
// //                         <div className="mt-5 pt-4 border-t border-[#E9DCC0]/80 flex items-center justify-end">
// //                           <button
// //                             type="button"
// //                             onClick={() => setActiveEvent(ev)}
// //                             className="rounded-lg bg-[#7A2230] px-4 py-2 text-xs font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
// //                           >
// //                             {ev.reveal.actionPrompt}
// //                           </button>
// //                         </div>
// //                       )}
// //                     </div>
// //                   </motion.article>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </section>

// //         <div className="gold-divider mx-8" aria-hidden="true" />

// //         {/* ============================================================
// //             SECTION 5: PICK YOUR SIDE — INTERACTIVE TUG-OF-WAR
// //            ============================================================ */}
// //         <section
// //           id="teams"
// //           className="w-full py-16 sm:py-22 px-5 sm:px-10 lg:px-16 sandal-paper text-center"
// //         >
// //           <div className="mx-auto w-full max-w-3xl">
// //             <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
// //               A Little Friendly Rivalry
// //             </p>
// //             <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
// //               Pick Your Side
// //             </h2>
// //             <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#7A6147]">
// //               Whose side are you cheering for? Tap to join the celebration!
// //             </p>

// //             <div className="mt-9 grid grid-cols-[1fr_52px_1fr] sm:grid-cols-[1fr_110px_1fr] items-stretch gap-2 sm:gap-5">
// //               {/* Team Bride */}
// //               <button
// //                 type="button"
// //                 onClick={() => handleSelectTeam("bride")}
// //                 aria-pressed={team === "bride"}
// //                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
// //                   team === "bride"
// //                     ? "border-[#C9456F] -translate-y-0.5 shadow-[0_12px_28px_rgba(201,69,111,0.22)]"
// //                     : "border-[#E9DCC0] hover:border-[#C9456F]/60"
// //                 }`}
// //               >
// //                 <span
// //                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
// //                   style={{
// //                     background:
// //                       "radial-gradient(circle at 38% 32%, #EF7DA6, #C9456F)",
// //                   }}
// //                 >
// //                   <BrideCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
// //                 </span>
// //                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
// //                   Team Bride
// //                 </span>
// //                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#C9456F]">
// //                   {WEDDING_CONFIG.brideEn}
// //                 </span>
// //                 <span className="text-[11px] sm:text-xs font-medium text-[#C9456F] h-4">
// //                   {team === "bride" ? "✓ You are in" : ""}
// //                 </span>
// //               </button>

// //               {/* Center Tug-of-War Rope & Sliding Golden Knot */}
// //               <div
// //                 className="relative flex self-center h-16 items-center justify-center"
// //                 aria-hidden="true"
// //               >
// //                 <span className="absolute -top-2 font-editorial-head text-xs tracking-widest uppercase text-[#A98A46]">
// //                   vs
// //                 </span>
// //                 <span
// //                   className="absolute inset-x-[-6px] top-1/2 h-1 -translate-y-1/2 rounded-full"
// //                   style={{
// //                     background:
// //                       "repeating-linear-gradient(90deg, #C79A3F 0 6px, #A87F24 6px 10px)",
// //                   }}
// //                 />
// //                 <span
// //                   className="absolute top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md transition-[left] duration-500 ease-[cubic-bezier(0.6,0.02,0.3,1)]"
// //                   style={{
// //                     left:
// //                       team === "bride"
// //                         ? "22%"
// //                         : team === "groom"
// //                           ? "78%"
// //                           : "50%",
// //                     background:
// //                       "radial-gradient(circle at 38% 32%, #FFF9E6, #D3A03E 68%, #9A742B)",
// //                   }}
// //                 />
// //               </div>

// //               {/* Team Groom */}
// //               <button
// //                 type="button"
// //                 onClick={() => handleSelectTeam("groom")}
// //                 aria-pressed={team === "groom"}
// //                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
// //                   team === "groom"
// //                     ? "border-[#A98A46] -translate-y-0.5 shadow-[0_12px_28px_rgba(169,138,70,0.28)]"
// //                     : "border-[#E9DCC0] hover:border-[#D3A03E]/70"
// //                 }`}
// //               >
// //                 <span
// //                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
// //                   style={{
// //                     background:
// //                       "radial-gradient(circle at 38% 32%, #EAB348, #A8761A)",
// //                   }}
// //                 >
// //                   <GroomCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
// //                 </span>
// //                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
// //                   Team Groom
// //                 </span>
// //                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#A98A46]">
// //                   {WEDDING_CONFIG.groomEn}
// //                 </span>
// //                 <span className="text-[11px] sm:text-xs font-medium text-[#A98A46] h-4">
// //                   {team === "groom" ? "✓ You are in" : ""}
// //                 </span>
// //               </button>
// //             </div>

// //             <p
// //               role="status"
// //               className={`mt-6 min-h-[28px] font-display-serif italic text-xl transition-opacity duration-300 ${
// //                 team ? "opacity-100" : "opacity-0"
// //               } ${team === "bride" ? "text-[#C9456F]" : "text-[#8C641C]"}`}
// //             >
// //               {team === "bride"
// //                 ? `Welcome to Team ${WEDDING_CONFIG.brideEn}! Keep the Joota Chhupai strategy ready.`
// //                 : team === "groom"
// //                   ? `Welcome to Team ${WEDDING_CONFIG.groomEn}! Bring your finest energy for the Kolhapur Baraat.`
// //                   : ""}
// //             </p>
// //           </div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 6: SCRATCH-TO-REVEAL MUHURTHAM DATE & COUNTDOWN BAND
// //            ============================================================ */}
// //         <section
// //           aria-label="Countdown to the Muhurtham"
// //           className="w-full px-4 sm:px-6 py-14 sm:py-18 text-center text-[#F7E8CA]"
// //           style={{
// //             background: "linear-gradient(180deg, #7A2230 0%, #57131E 100%)",
// //           }}
// //         >
// //           <div className="mx-auto max-w-2xl">
// //             <p className="font-body-mukta text-xs tracking-[0.28em] uppercase text-[#E5B85B]">
// //               Counting Down to the Muhurtham
// //             </p>
// //             <p className="mt-1.5 text-xs sm:text-sm text-[#EBD2A0]">
// //               Scratch the golden seal below to reveal the Wedding Date &amp;
// //               Muhurtham Time
// //             </p>

// //             <MuhurthamScratchCard
// //               countdown={countdown}
// //               onRevealed={onCelebrateBurst}
// //             />

// //             <p className="mt-7 font-display-serif italic text-lg sm:text-xl text-[#F2D8A6]">
// //               “Two souls, one heart, one beautiful journey.”
// //             </p>
// //           </div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 7: THE VENUE & COUPLE PORTRAIT
// //            ============================================================ */}
// //         <section
// //           id="venue"
// //           className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 sandal-paper"
// //         >
// //           <div className="mx-auto w-full max-w-7xl">
// //             <div className="text-center">
// //               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
// //                 Celebrate With Us in {WEDDING_CONFIG.cityEn}
// //               </p>
// //               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
// //                 The Venue &amp; Couple
// //               </h2>
// //             </div>

// //             <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
// //               {/* Left Column: Royal Venue Card */}
// //               <div className="flex flex-col justify-between rounded-2xl border border-[#E9DCC0] bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.08)]">
// //                 <div>
// //                   <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#2B0A10]">
// //                     <img
// //                       src={WEDDING_CONFIG.venueImage}
// //                       alt={`${WEDDING_CONFIG.venueNameEn}, ${WEDDING_CONFIG.venueAddressEn}`}
// //                       referrerPolicy="no-referrer"
// //                       className="h-full w-full object-cover object-center"
// //                     />
// //                     <div
// //                       aria-hidden="true"
// //                       className="absolute inset-0 bg-gradient-to-t from-[#1E0A05]/75 via-transparent to-transparent"
// //                     />
// //                     <div className="absolute bottom-4 left-5 right-5 text-[#FAF4E6]">
// //                       <p className="text-xs tracking-[0.2em] uppercase text-[#F4D284]">
// //                         Wedding Celebrations Held At
// //                       </p>
// //                       <h3 className="mt-0.5 font-display-serif text-2xl sm:text-3xl font-semibold">
// //                         {WEDDING_CONFIG.venueNameEn}
// //                       </h3>
// //                     </div>
// //                   </div>

// //                   <div className="p-6 sm:p-8 space-y-4">
// //                     <div>
// //                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                         Wedding Venue
// //                       </p>
// //                       <p className="mt-0.5 font-display-serif text-xl font-semibold text-[#7A2230]">
// //                         {WEDDING_CONFIG.venueNameEn}
// //                       </p>
// //                       <p className="text-sm text-[#6D563E] mt-0.5">
// //                         {WEDDING_CONFIG.venueAddressEn}
// //                       </p>
// //                     </div>

// //                     <div className="gold-divider" aria-hidden="true" />

// //                     <div>
// //                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                         Home Address (Mehendi, Sangeet &amp; Haldi)
// //                       </p>
// //                       <p className="text-sm font-medium text-[#4A3524] mt-0.5">
// //                         {WEDDING_CONFIG.homeAddressEn}
// //                       </p>
// //                       <a
// //                         href={WEDDING_CONFIG.homeMapUrl}
// //                         target="_blank"
// //                         rel="noopener noreferrer"
// //                         className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7A2230] underline underline-offset-4 decoration-[#D3A03E] hover:text-[#9A3340] transition-colors"
// //                       >
// //                         <MapPin
// //                           className="w-3.5 h-3.5 shrink-0"
// //                           aria-hidden="true"
// //                         />
// //                         <span>Open Home Address on Google Maps</span>
// //                       </a>
// //                     </div>

// //                     <div className="gold-divider" aria-hidden="true" />

// //                     <div className="grid grid-cols-2 gap-4 text-sm">
// //                       <div>
// //                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                           Wedding Day
// //                         </p>
// //                         <p className="mt-0.5 font-medium text-[#4A3524]">
// //                           {WEDDING_CONFIG.weddingDateEn}
// //                         </p>
// //                       </div>
// //                       <div>
// //                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                           Muhurtham
// //                         </p>
// //                         <p className="mt-0.5 font-medium text-[#4A3524] tabular-nums">
// //                           {WEDDING_CONFIG.muhurthamEn} (
// //                           {WEDDING_CONFIG.muhurthamNoteEn})
// //                         </p>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>

// //                 <div className="px-6 pb-7 sm:px-8">
// //                   <a
// //                     href={WEDDING_CONFIG.mapUrl}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
// //                   >
// //                     <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
// //                     <span>Get Wedding Venue Directions</span>
// //                   </a>
// //                 </div>
// //               </div>

// //               {/* Right Column: Royal Couple Portrait Card (Original Uncropped Photo) */}
// //               <div className="flex flex-col justify-between rounded-2xl border border-[#D3A03E]/70 bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.1)]">
// //                 <div className="w-full bg-[#FFFCF3]">
// //                   <img
// //                     src={WEDDING_CONFIG.couplePhoto}
// //                     alt={`${WEDDING_CONFIG.brideEn} and ${WEDDING_CONFIG.groomEn} couple portrait`}
// //                     referrerPolicy="no-referrer"
// //                     className="block w-full h-auto object-contain"
// //                   />
// //                   <div className="border-t border-[#E9DCC0] px-6 pt-5 text-center">
// //                     <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#7A2230]">
// //                       {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
// //                     </p>
// //                     <p className="mt-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A98A46]">
// //                       {WEDDING_CONFIG.weddingDateShortEn} ·{" "}
// //                       {WEDDING_CONFIG.cityEn}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <div className="p-6 sm:p-7 text-center bg-[#FFFCF3]">
// //                   <p className="font-display-serif italic text-lg sm:text-xl text-[#7A2230]">
// //                     Your presence and warm blessings are the most precious gift
// //                     for us.
// //                   </p>
// //                   <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#A98A46]">
// //                     With Warm Regards · {WEDDING_CONFIG.hostsPrimaryEn}
// //                   </p>
// //                   <p className="mt-1 text-xs text-[#7A6147]">
// //                     {WEDDING_CONFIG.hostsFamilyEn}
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 8: DEEP BOTANICAL HERITAGE FOOTER
// //            ============================================================ */}
// //         <footer
// //           className="w-full px-6 py-12 sm:py-14 text-center text-[#CDB98D]"
// //           style={{
// //             background: "linear-gradient(180deg, #2F3A24 0%, #1E2617 100%)",
// //           }}
// //         >
// //           <div className="mx-auto max-w-xl flex flex-col items-center">
// //             <KalashCrest className="w-10 h-10 text-[#E8C67E]" />
// //             <p className="mt-3 font-display-serif italic text-3xl font-semibold text-[#F2D591]">
// //               {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
// //             </p>
// //             <p className="mt-2 text-sm sm:text-base text-[#E6CFA0]">
// //               With Warm Regards — {WEDDING_CONFIG.hostsPrimaryEn}
// //             </p>
// //             <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#9E926D]">
// //               {WEDDING_CONFIG.weddingDateEn} · {WEDDING_CONFIG.cityEn}
// //             </p>
// //           </div>
// //         </footer>
// //       </div>

// //       {/* Interactive Invitation Reveal Lightbox */}
// //       <InviteRevealModal
// //         event={activeEvent}
// //         onClose={() => setActiveEvent(null)}
// //         onRevealed={handleEventRevealed}
// //       />
// //     </div>
// //   );
// // };
// // import React, { useCallback, useEffect, useState } from "react";
// // import { motion } from "motion/react";
// // import { Calendar, Clock, MapPin } from "lucide-react";
// // import {
// //   CEREMONY_SCHEDULE,
// //   CeremonyEvent,
// //   WEDDING_CONFIG,
// // } from "../data/weddingData";
// // import {
// //   BrideCrestIcon,
// //   GroomCrestIcon,
// //   KalashCrest,
// //   LotusDivider,
// // } from "./MarathiOrnament";
// // import { CoupleAnimatedReel } from "./CoupleAnimatedReel";
// // import { CelebrationTimeline } from "./CelebrationTimeline";
// // import { InviteRevealModal } from "./InviteRevealModal";
// // import { MuhurthamScratchCard } from "./MuhurthamScratchCard";

// // interface WeddingInteriorProps {
// //   doorOpen: boolean;
// //   onCelebrateBurst: () => void;
// // }

// // type TeamChoice = "bride" | "groom" | null;

// // interface CountdownTime {
// //   days: number;
// //   hours: number;
// //   minutes: number;
// //   seconds: number;
// //   passed: boolean;
// // }

// // function computeCountdown(): CountdownTime {
// //   const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
// //   const now = Date.now();
// //   const diff = target - now;

// //   if (diff <= 0) {
// //     return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
// //   }

// //   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
// //   const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
// //   const minutes = Math.floor((diff / (1000 * 60)) % 60);
// //   const seconds = Math.floor((diff / 1000) % 60);

// //   return { days, hours, minutes, seconds, passed: false };
// // }

// // export const WeddingInterior: React.FC<WeddingInteriorProps> = ({
// //   doorOpen,
// //   onCelebrateBurst,
// // }) => {
// //   const [activeEvent, setActiveEvent] = useState<CeremonyEvent | null>(null);
// //   const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
// //   const [team, setTeam] = useState<TeamChoice>(null);
// //   const [countdown, setCountdown] = useState<CountdownTime>(() =>
// //     computeCountdown(),
// //   );

// //   useEffect(() => {
// //     const interval = window.setInterval(() => {
// //       setCountdown(computeCountdown());
// //     }, 1000);
// //     return () => window.clearInterval(interval);
// //   }, []);

// //   const handleSelectTeam = (choice: "bride" | "groom") => {
// //     setTeam(choice);
// //     onCelebrateBurst();
// //   };

// //   const handleEventRevealed = useCallback(
// //     (key: CeremonyEvent["key"]) => {
// //       setRevealedKeys((prev) => ({ ...prev, [key]: true }));
// //       onCelebrateBurst();
// //     },
// //     [onCelebrateBurst],
// //   );

// //   const scrollToSection = (id: string) => {
// //     const el = document.getElementById(id);
// //     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
// //   };

// //   return (
// //     <div className="relative min-h-screen w-full bg-[#190E06] text-[#4A3524]">
// //       {/* Clean 3-Zone Top Navigation Bar */}
// //       <header
// //         className={`sticky top-0 z-30 border-b border-[#E9DCC0]/85 bg-[#FAF4E6]/92 backdrop-blur-md transition-opacity duration-500 ${
// //           doorOpen ? "opacity-100" : "opacity-0 pointer-events-none"
// //         }`}
// //       >
// //         <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-8 py-3">
// //           {/* Zone 1: Single-line wordmark */}
// //           <a
// //             href="#welcome"
// //             className="font-display-serif italic text-xl sm:text-2xl font-semibold tracking-tight text-[#7A2230] whitespace-nowrap shrink-0"
// //           >
// //             {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
// //           </a>

// //           {/* Zone 2: 4 single-line editorial links */}
// //           <nav
// //             aria-label="Wedding sections"
// //             className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4633]"
// //           >
// //             <a
// //               href="#couple"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Couple
// //             </a>
// //             <a
// //               href="#timeline"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Timeline
// //             </a>
// //             <a
// //               href="#invites"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Invitations
// //             </a>
// //             <a
// //               href="#venue"
// //               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               Venue
// //             </a>
// //           </nav>

// //           {/* Zone 3: 1 Primary Action */}
// //           <div className="shrink-0">
// //             <a
// //               href={WEDDING_CONFIG.mapUrl}
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A2230] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0"
// //             >
// //               <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
// //               <span>Venue Map</span>
// //             </a>
// //           </div>
// //         </div>
// //       </header>

// //       {/* Main Centered Luxury Editorial Canvas */}
// //       <div className="mx-auto max-w-6xl bg-[#FAF4E6] shadow-[0_0_90px_rgba(0,0,0,0.65)]">
// //         {/* ============================================================
// //             SECTION 1: POST-DOOR ANIMATED COUPLE & MANDAP REEL STAGE
// //            ============================================================ */}
// //         <CoupleAnimatedReel
// //           active={doorOpen}
// //           onScrollDown={() => scrollToSection("couple")}
// //         />

// //         {/* ============================================================
// //             SECTION 2: THE COUPLE MONOGRAPH CARD
// //            ============================================================ */}
// //         <section
// //           id="couple"
// //           className="relative py-12 sm:py-22 px-4 sm:px-10 sandal-paper"
// //         >
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true, amount: 0.25 }}
// //             transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
// //             className="heirloom-frame mx-auto max-w-3xl rounded-xl bg-[#FFFCF3]/92 px-6 py-10 sm:px-14 sm:py-16 text-center shadow-[0_12px_40px_rgba(74,53,36,0.08)]"
// //           >
// //             <div className="mx-auto h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#D3A03E] shadow-[0_6px_22px_rgba(169,138,70,0.3)] bg-[#3B0B13]">
// //               <img
// //                 src={WEDDING_CONFIG.ganeshImage}
// //                 alt="Auspicious Ganesh Emblem"
// //                 referrerPolicy="no-referrer"
// //                 className="h-full w-full object-cover object-center"
// //               />
// //             </div>
// //             <p className="mt-5 font-display-serif italic text-base sm:text-lg text-[#9A3340]">
// //               {WEDDING_CONFIG.blessingEn}
// //             </p>

// //             <LotusDivider />

// //             <p className="font-body-mukta text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A98A46]">
// //               Two families, two hearts, one beautiful journey
// //             </p>

// //             <div className="mt-6 space-y-2">
// //               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
// //                 {WEDDING_CONFIG.brideFullEn}
// //               </div>
// //               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
// //                 {WEDDING_CONFIG.brideLineageEn}
// //               </p>

// //               <div
// //                 className="flex items-center justify-center gap-4 py-2"
// //                 aria-hidden="true"
// //               >
// //                 <span className="h-px w-16 bg-[#D3A03E]/70" />
// //                 <span className="font-display-serif italic text-3xl text-[#A98A46]">
// //                   &amp;
// //                 </span>
// //                 <span className="h-px w-16 bg-[#D3A03E]/70" />
// //               </div>

// //               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
// //                 {WEDDING_CONFIG.groomFullEn}
// //               </div>
// //               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
// //                 {WEDDING_CONFIG.groomLineageEn}
// //               </p>
// //             </div>

// //             <p className="mx-auto mt-7 max-w-lg font-display-serif italic text-lg sm:text-xl leading-relaxed text-[#5E4633]">
// //               “{WEDDING_CONFIG.inviteMessageEn}”
// //             </p>

// //             <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E9DCC0] border-y border-[#E9DCC0] py-5">
// //               <div className="py-3 sm:py-0 sm:px-4">
// //                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
// //                   When
// //                 </h3>
// //                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
// //                   {WEDDING_CONFIG.weddingDateShortEn}
// //                 </p>
// //                 <p className="text-xs text-[#8A7355]">
// //                   Thursday · {WEDDING_CONFIG.tithiEn}
// //                 </p>
// //               </div>
// //               <div className="py-3 sm:py-0 sm:px-4">
// //                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
// //                   Muhurtham
// //                 </h3>
// //                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524] tabular-nums">
// //                   {WEDDING_CONFIG.muhurthamEn}
// //                 </p>
// //                 <p className="text-xs text-[#8A7355]">
// //                   {WEDDING_CONFIG.muhurthamNoteEn}
// //                 </p>
// //               </div>
// //               <div className="py-3 sm:py-0 sm:px-4">
// //                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
// //                   Where
// //                 </h3>
// //                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
// //                   {WEDDING_CONFIG.venueNameEn}
// //                 </p>
// //                 <p className="text-xs text-[#8A7355]">
// //                   {WEDDING_CONFIG.venueAddressEn}
// //                 </p>
// //               </div>
// //             </div>

// //             <p className="mt-6 font-display-serif italic text-lg text-[#9A3340] tracking-wide">
// //               {WEDDING_CONFIG.hashtag}
// //             </p>
// //           </motion.div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 3: CELEBRATION TIMELINE WITH SCROLLING LOTUS
// //            ============================================================ */}
// //         <CelebrationTimeline onSelectEvent={(ev) => setActiveEvent(ev)} />

// //         {/* ============================================================
// //             SECTION 4: ONE BY ONE — INTERACTIVE INVITATION CARDS
// //            ============================================================ */}
// //         <section
// //           id="invites"
// //           className="py-16 sm:py-24 px-5 sm:px-10 sandal-paper"
// //         >
// //           <div className="mx-auto max-w-5xl">
// //             <div className="text-center">
// //               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
// //                 One by One · Tap Each Card to Explore
// //               </p>
// //               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230] [text-wrap:balance]">
// //                 Our Invitations
// //               </h2>
// //               <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#6D563E]">
// //                 Every celebration hides a tactile keepsake — scratch away henna
// //                 and turmeric, strike the Sangeet dhol, or release golden
// //                 butterflies for the Wedding Muhurtham.
// //               </p>
// //             </div>

// //             <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
// //               {CEREMONY_SCHEDULE.map((ev, index) => {
// //                 const isRevealed = Boolean(revealedKeys[ev.key]);
// //                 return (
// //                   <motion.article
// //                     key={ev.key}
// //                     initial={{ opacity: 0, y: 22 }}
// //                     whileInView={{ opacity: 1, y: 0 }}
// //                     viewport={{ once: true, amount: 0.2 }}
// //                     transition={{
// //                       duration: 0.55,
// //                       delay: index * 0.06,
// //                       ease: [0.22, 1, 0.36, 1],
// //                     }}
// //                     className="group flex flex-col overflow-hidden rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] shadow-[0_14px_36px_rgba(74,53,36,0.12)]"
// //                   >
// //                     {/* Illustrated Artwork Surface */}
// //                     <button
// //                       type="button"
// //                       onClick={() => setActiveEvent(ev)}
// //                       aria-label={`Open interactive ${ev.nameEn} invitation`}
// //                       className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFCF3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2230]"
// //                     >
// //                       <img
// //                         src={ev.cardImage}
// //                         alt={`${ev.nameEn} heirloom wedding card`}
// //                         referrerPolicy="no-referrer"
// //                         className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
// //                       />

// //                       {/* Clean centered crest inside artwork's safe frame */}
// //                       {ev.textPosition === "center-arch" ? (
// //                         <div className="pointer-events-none absolute inset-x-[21%] top-[30%] bottom-[29%] flex flex-col items-center justify-center text-center px-2">
// //                           <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A3340] font-medium">
// //                             With Divine Blessings
// //                           </p>
// //                           <p className="mt-1 font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#7A2230] leading-tight">
// //                             {WEDDING_CONFIG.brideEn} &amp;{" "}
// //                             {WEDDING_CONFIG.groomEn}
// //                           </p>
// //                           <p className="mt-1 text-xs sm:text-sm font-medium text-[#5E4633]">
// //                             {ev.nameEn}
// //                           </p>
// //                           <div className="my-2 h-px w-16 bg-[#D3A03E]/70" />
// //                           <p className="text-[11px] sm:text-xs font-semibold text-[#4A3524]">
// //                             {ev.fullDateEn}
// //                           </p>
// //                           <p className="text-[11px] font-medium text-[#7A2230] tabular-nums">
// //                             {ev.timeText}
// //                           </p>
// //                         </div>
// //                       ) : (
// //                         <div className="pointer-events-none absolute inset-x-[21%] bottom-[8.5%] h-[19%] flex flex-col items-center justify-center text-center px-2">
// //                           <p
// //                             className={`font-display-serif italic text-xl sm:text-2xl font-semibold leading-tight ${
// //                               ev.darkSurface
// //                                 ? "text-[#F6DFA8]"
// //                                 : "text-[#7A2230]"
// //                             }`}
// //                           >
// //                             {ev.nameEn}
// //                           </p>
// //                           <p
// //                             className={`mt-0.5 text-xs sm:text-sm font-medium tabular-nums ${
// //                               ev.darkSurface
// //                                 ? "text-[#FDF7EC]"
// //                                 : "text-[#5E4633]"
// //                             }`}
// //                           >
// //                             {ev.dateNumber} {ev.monthYear} · {ev.timeText}
// //                           </p>
// //                         </div>
// //                       )}

// //                       {/* Top contrast strip showing interactive reveal action */}
// //                       <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1B0C05]/65 to-transparent flex items-start justify-between px-4 pt-3.5">
// //                         <span className="text-xs font-medium tracking-wider uppercase text-[#FFF8EA] drop-shadow">
// //                           0{index + 1}. {ev.nameEn}
// //                         </span>
// //                         {!isRevealed && (
// //                           <span className="text-xs font-medium text-[#F6DFA8] drop-shadow">
// //                             {ev.reveal.actionPrompt} →
// //                           </span>
// //                         )}
// //                       </div>
// //                     </button>

// //                     {/* Immediately Visible Function Date, Time & Place Strip */}
// //                     <div className="flex flex-1 flex-col justify-between border-t border-[#E9DCC0] bg-[#FFFCF3] p-5 sm:p-6">
// //                       <div>
// //                         <div className="flex items-baseline justify-between gap-2">
// //                           <h3 className="font-display-serif text-2xl font-semibold text-[#7A2230]">
// //                             {ev.nameEn}
// //                           </h3>
// //                           <span className="text-xs font-medium text-[#A98A46]">
// //                             {ev.subtitleEn}
// //                           </span>
// //                         </div>

// //                         <div className="mt-3 space-y-2 text-sm text-[#4A3524]">
// //                           <div className="flex items-center gap-2.5">
// //                             <Calendar
// //                               className="w-4 h-4 text-[#A98A46] shrink-0"
// //                               aria-hidden="true"
// //                             />
// //                             <span className="font-semibold">
// //                               {ev.fullDateEn}
// //                             </span>
// //                           </div>
// //                           <div className="flex items-center gap-2.5">
// //                             <Clock
// //                               className="w-4 h-4 text-[#A98A46] shrink-0"
// //                               aria-hidden="true"
// //                             />
// //                             <span className="font-medium tabular-nums">
// //                               {ev.timeText}
// //                             </span>
// //                           </div>
// //                           <div className="flex items-start gap-2.5">
// //                             <MapPin
// //                               className="w-4 h-4 text-[#9A3340] shrink-0 mt-0.5"
// //                               aria-hidden="true"
// //                             />
// //                             <span className="font-medium leading-snug">
// //                               {ev.venueLine} · {ev.venueSubLine}
// //                             </span>
// //                           </div>
// //                         </div>
// //                       </div>

// //                       {!isRevealed && (
// //                         <div className="mt-5 pt-4 border-t border-[#E9DCC0]/80 flex items-center justify-end">
// //                           <button
// //                             type="button"
// //                             onClick={() => setActiveEvent(ev)}
// //                             className="rounded-lg bg-[#7A2230] px-4 py-2 text-xs font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
// //                           >
// //                             {ev.reveal.actionPrompt}
// //                           </button>
// //                         </div>
// //                       )}
// //                     </div>
// //                   </motion.article>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </section>

// //         <div className="gold-divider mx-8" aria-hidden="true" />

// //         {/* ============================================================
// //             SECTION 5: PICK YOUR SIDE — INTERACTIVE TUG-OF-WAR
// //            ============================================================ */}
// //         <section
// //           id="teams"
// //           className="py-16 sm:py-22 px-5 sm:px-10 sandal-paper text-center"
// //         >
// //           <div className="mx-auto max-w-2xl">
// //             <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
// //               A Little Friendly Rivalry
// //             </p>
// //             <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
// //               Pick Your Side
// //             </h2>
// //             <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#7A6147]">
// //               Whose side are you cheering for? Tap to join the celebration!
// //             </p>

// //             <div className="mt-9 grid grid-cols-[1fr_52px_1fr] sm:grid-cols-[1fr_110px_1fr] items-stretch gap-2 sm:gap-5">
// //               {/* Team Bride */}
// //               <button
// //                 type="button"
// //                 onClick={() => handleSelectTeam("bride")}
// //                 aria-pressed={team === "bride"}
// //                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
// //                   team === "bride"
// //                     ? "border-[#C9456F] -translate-y-0.5 shadow-[0_12px_28px_rgba(201,69,111,0.22)]"
// //                     : "border-[#E9DCC0] hover:border-[#C9456F]/60"
// //                 }`}
// //               >
// //                 <span
// //                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
// //                   style={{
// //                     background:
// //                       "radial-gradient(circle at 38% 32%, #EF7DA6, #C9456F)",
// //                   }}
// //                 >
// //                   <BrideCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
// //                 </span>
// //                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
// //                   Team Bride
// //                 </span>
// //                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#C9456F]">
// //                   {WEDDING_CONFIG.brideEn}
// //                 </span>
// //                 <span className="text-[11px] sm:text-xs font-medium text-[#C9456F] h-4">
// //                   {team === "bride" ? "✓ You are in" : ""}
// //                 </span>
// //               </button>

// //               {/* Center Tug-of-War Rope & Sliding Golden Knot */}
// //               <div
// //                 className="relative flex self-center h-16 items-center justify-center"
// //                 aria-hidden="true"
// //               >
// //                 <span className="absolute -top-2 font-editorial-head text-xs tracking-widest uppercase text-[#A98A46]">
// //                   vs
// //                 </span>
// //                 <span
// //                   className="absolute inset-x-[-6px] top-1/2 h-1 -translate-y-1/2 rounded-full"
// //                   style={{
// //                     background:
// //                       "repeating-linear-gradient(90deg, #C79A3F 0 6px, #A87F24 6px 10px)",
// //                   }}
// //                 />
// //                 <span
// //                   className="absolute top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md transition-[left] duration-500 ease-[cubic-bezier(0.6,0.02,0.3,1)]"
// //                   style={{
// //                     left:
// //                       team === "bride"
// //                         ? "22%"
// //                         : team === "groom"
// //                           ? "78%"
// //                           : "50%",
// //                     background:
// //                       "radial-gradient(circle at 38% 32%, #FFF9E6, #D3A03E 68%, #9A742B)",
// //                   }}
// //                 />
// //               </div>

// //               {/* Team Groom */}
// //               <button
// //                 type="button"
// //                 onClick={() => handleSelectTeam("groom")}
// //                 aria-pressed={team === "groom"}
// //                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
// //                   team === "groom"
// //                     ? "border-[#A98A46] -translate-y-0.5 shadow-[0_12px_28px_rgba(169,138,70,0.28)]"
// //                     : "border-[#E9DCC0] hover:border-[#D3A03E]/70"
// //                 }`}
// //               >
// //                 <span
// //                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
// //                   style={{
// //                     background:
// //                       "radial-gradient(circle at 38% 32%, #EAB348, #A8761A)",
// //                   }}
// //                 >
// //                   <GroomCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
// //                 </span>
// //                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
// //                   Team Groom
// //                 </span>
// //                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#A98A46]">
// //                   {WEDDING_CONFIG.groomEn}
// //                 </span>
// //                 <span className="text-[11px] sm:text-xs font-medium text-[#A98A46] h-4">
// //                   {team === "groom" ? "✓ You are in" : ""}
// //                 </span>
// //               </button>
// //             </div>

// //             <p
// //               role="status"
// //               className={`mt-6 min-h-[28px] font-display-serif italic text-xl transition-opacity duration-300 ${
// //                 team ? "opacity-100" : "opacity-0"
// //               } ${team === "bride" ? "text-[#C9456F]" : "text-[#8C641C]"}`}
// //             >
// //               {team === "bride"
// //                 ? `Welcome to Team ${WEDDING_CONFIG.brideEn}! Keep the Joota Chhupai strategy ready.`
// //                 : team === "groom"
// //                   ? `Welcome to Team ${WEDDING_CONFIG.groomEn}! Bring your finest energy for the Kolhapur Baraat.`
// //                   : ""}
// //             </p>
// //           </div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 6: SCRATCH-TO-REVEAL MUHURTHAM DATE & COUNTDOWN BAND
// //            ============================================================ */}
// //         <section
// //           aria-label="Countdown to the Muhurtham"
// //           className="px-4 sm:px-6 py-14 sm:py-18 text-center text-[#F7E8CA]"
// //           style={{
// //             background: "linear-gradient(180deg, #7A2230 0%, #57131E 100%)",
// //           }}
// //         >
// //           <div className="mx-auto max-w-2xl">
// //             <p className="font-body-mukta text-xs tracking-[0.28em] uppercase text-[#E5B85B]">
// //               Counting Down to the Muhurtham
// //             </p>
// //             <p className="mt-1.5 text-xs sm:text-sm text-[#EBD2A0]">
// //               Scratch the golden seal below to reveal the Wedding Date &amp;
// //               Muhurtham Time
// //             </p>

// //             <MuhurthamScratchCard
// //               countdown={countdown}
// //               onRevealed={onCelebrateBurst}
// //             />

// //             <p className="mt-7 font-display-serif italic text-lg sm:text-xl text-[#F2D8A6]">
// //               “Two souls, one heart, one beautiful journey.”
// //             </p>
// //           </div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 7: THE VENUE & COUPLE PORTRAIT
// //            ============================================================ */}
// //         <section
// //           id="venue"
// //           className="py-16 sm:py-24 px-5 sm:px-10 sandal-paper"
// //         >
// //           <div className="mx-auto max-w-5xl">
// //             <div className="text-center">
// //               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
// //                 Celebrate With Us in {WEDDING_CONFIG.cityEn}
// //               </p>
// //               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
// //                 The Venue &amp; Couple
// //               </h2>
// //             </div>

// //             <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
// //               {/* Left Column: Royal Venue Card */}
// //               <div className="flex flex-col justify-between rounded-2xl border border-[#E9DCC0] bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.08)]">
// //                 <div>
// //                   <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#2B0A10]">
// //                     <img
// //                       src={WEDDING_CONFIG.venueImage}
// //                       alt={`${WEDDING_CONFIG.venueNameEn}, ${WEDDING_CONFIG.venueAddressEn}`}
// //                       referrerPolicy="no-referrer"
// //                       className="h-full w-full object-cover object-center"
// //                     />
// //                     <div
// //                       aria-hidden="true"
// //                       className="absolute inset-0 bg-gradient-to-t from-[#1E0A05]/75 via-transparent to-transparent"
// //                     />
// //                     <div className="absolute bottom-4 left-5 right-5 text-[#FAF4E6]">
// //                       <p className="text-xs tracking-[0.2em] uppercase text-[#F4D284]">
// //                         Wedding Celebrations Held At
// //                       </p>
// //                       <h3 className="mt-0.5 font-display-serif text-2xl sm:text-3xl font-semibold">
// //                         {WEDDING_CONFIG.venueNameEn}
// //                       </h3>
// //                     </div>
// //                   </div>

// //                   <div className="p-6 sm:p-8 space-y-4">
// //                     <div>
// //                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                         Wedding Venue
// //                       </p>
// //                       <p className="mt-0.5 font-display-serif text-xl font-semibold text-[#7A2230]">
// //                         {WEDDING_CONFIG.venueNameEn}
// //                       </p>
// //                       <p className="text-sm text-[#6D563E] mt-0.5">
// //                         {WEDDING_CONFIG.venueAddressEn}
// //                       </p>
// //                     </div>

// //                     <div className="gold-divider" aria-hidden="true" />

// //                     <div>
// //                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                         Home Address (Mehendi, Sangeet &amp; Haldi)
// //                       </p>
// //                       <p className="text-sm font-medium text-[#4A3524] mt-0.5">
// //                         {WEDDING_CONFIG.homeAddressEn}
// //                       </p>
// //                       <a
// //                         href={WEDDING_CONFIG.homeMapUrl}
// //                         target="_blank"
// //                         rel="noopener noreferrer"
// //                         className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7A2230] underline underline-offset-4 decoration-[#D3A03E] hover:text-[#9A3340] transition-colors"
// //                       >
// //                         <MapPin
// //                           className="w-3.5 h-3.5 shrink-0"
// //                           aria-hidden="true"
// //                         />
// //                         <span>Open Home Address on Google Maps</span>
// //                       </a>
// //                     </div>

// //                     <div className="gold-divider" aria-hidden="true" />

// //                     <div className="grid grid-cols-2 gap-4 text-sm">
// //                       <div>
// //                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                           Wedding Day
// //                         </p>
// //                         <p className="mt-0.5 font-medium text-[#4A3524]">
// //                           {WEDDING_CONFIG.weddingDateEn}
// //                         </p>
// //                       </div>
// //                       <div>
// //                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
// //                           Muhurtham
// //                         </p>
// //                         <p className="mt-0.5 font-medium text-[#4A3524] tabular-nums">
// //                           {WEDDING_CONFIG.muhurthamEn} (
// //                           {WEDDING_CONFIG.muhurthamNoteEn})
// //                         </p>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>

// //                 <div className="px-6 pb-7 sm:px-8">
// //                   <a
// //                     href={WEDDING_CONFIG.mapUrl}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
// //                   >
// //                     <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
// //                     <span>Get Wedding Venue Directions</span>
// //                   </a>
// //                 </div>
// //               </div>

// //               {/* Right Column: Royal Couple Portrait Card */}
// //               <div className="flex flex-col justify-between rounded-2xl border border-[#D3A03E]/70 bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.1)]">
// //                 <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden bg-[#2B0A10]">
// //                   <img
// //                     src={WEDDING_CONFIG.couplePhoto}
// //                     alt={`${WEDDING_CONFIG.brideEn} and ${WEDDING_CONFIG.groomEn} couple portrait`}
// //                     referrerPolicy="no-referrer"
// //                     className="h-full w-full object-cover object-[50%_26%]"
// //                   />
// //                   <div
// //                     aria-hidden="true"
// //                     className="absolute inset-0 bg-gradient-to-t from-[#1A0805]/85 via-[#1A0805]/15 to-transparent"
// //                   />
// //                   <div className="absolute bottom-5 left-6 right-6 text-center text-[#FAF4E6]">
// //                     <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#FFF8EA] drop-shadow">
// //                       {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
// //                     </p>
// //                     <p className="mt-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F4D284]">
// //                       {WEDDING_CONFIG.weddingDateShortEn} ·{" "}
// //                       {WEDDING_CONFIG.cityEn}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <div className="p-6 sm:p-7 text-center bg-[#FFFCF3]">
// //                   <p className="font-display-serif italic text-lg sm:text-xl text-[#7A2230]">
// //                     Your presence and warm blessings are the most precious gift
// //                     for us.
// //                   </p>
// //                   <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#A98A46]">
// //                     With Warm Regards · {WEDDING_CONFIG.hostsPrimaryEn}
// //                   </p>
// //                   <p className="mt-1 text-xs text-[#7A6147]">
// //                     {WEDDING_CONFIG.hostsFamilyEn}
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         {/* ============================================================
// //             SECTION 8: DEEP BOTANICAL HERITAGE FOOTER
// //            ============================================================ */}
// //         <footer
// //           className="px-6 py-12 sm:py-14 text-center text-[#CDB98D]"
// //           style={{
// //             background: "linear-gradient(180deg, #2F3A24 0%, #1E2617 100%)",
// //           }}
// //         >
// //           <div className="mx-auto max-w-xl flex flex-col items-center">
// //             <KalashCrest className="w-10 h-10 text-[#E8C67E]" />
// //             <p className="mt-3 font-display-serif italic text-3xl font-semibold text-[#F2D591]">
// //               {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
// //             </p>
// //             <p className="mt-2 text-sm sm:text-base text-[#E6CFA0]">
// //               With Warm Regards — {WEDDING_CONFIG.hostsPrimaryEn}
// //             </p>
// //             <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#9E926D]">
// //               {WEDDING_CONFIG.weddingDateEn} · {WEDDING_CONFIG.cityEn}
// //             </p>
// //           </div>
// //         </footer>
// //       </div>

// //       {/* Interactive Invitation Reveal Lightbox */}
// //       <InviteRevealModal
// //         event={activeEvent}
// //         onClose={() => setActiveEvent(null)}
// //         onRevealed={handleEventRevealed}
// //       />
// //     </div>
// //   );
// // };
// import React, { useCallback, useEffect, useState } from "react";
// import { motion } from "motion/react";
// import { Calendar, Clock, MapPin } from "lucide-react";
// import {
//   CEREMONY_SCHEDULE,
//   CeremonyEvent,
//   WEDDING_CONFIG,
// } from "../data/weddingData";
// import {
//   BrideCrestIcon,
//   GroomCrestIcon,
//   KalashCrest,
//   LotusDivider,
// } from "./MarathiOrnament";
// import { CoupleAnimatedReel } from "./CoupleAnimatedReel";
// import { CelebrationTimeline } from "./CelebrationTimeline";
// import { InviteRevealModal } from "./InviteRevealModal";
// import { MuhurthamScratchCard } from "./MuhurthamScratchCard";

// interface WeddingInteriorProps {
//   doorOpen: boolean;
//   onCelebrateBurst: () => void;
// }

// type TeamChoice = "bride" | "groom" | null;

// interface CountdownTime {
//   days: number;
//   hours: number;
//   minutes: number;
//   seconds: number;
//   passed: boolean;
// }

// function computeCountdown(): CountdownTime {
//   const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
//   const now = Date.now();
//   const diff = target - now;

//   if (diff <= 0) {
//     return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
//   }

//   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
//   const minutes = Math.floor((diff / (1000 * 60)) % 60);
//   const seconds = Math.floor((diff / 1000) % 60);

//   return { days, hours, minutes, seconds, passed: false };
// }

// export const WeddingInterior: React.FC<WeddingInteriorProps> = ({
//   doorOpen,
//   onCelebrateBurst,
// }) => {
//   const [activeEvent, setActiveEvent] = useState<CeremonyEvent | null>(null);
//   const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
//   const [team, setTeam] = useState<TeamChoice>(null);
//   const [countdown, setCountdown] = useState<CountdownTime>(() =>
//     computeCountdown(),
//   );

//   useEffect(() => {
//     const interval = window.setInterval(() => {
//       setCountdown(computeCountdown());
//     }, 1000);
//     return () => window.clearInterval(interval);
//   }, []);

//   const handleSelectTeam = (choice: "bride" | "groom") => {
//     setTeam(choice);
//     onCelebrateBurst();
//   };

//   const handleEventRevealed = useCallback(
//     (key: CeremonyEvent["key"]) => {
//       setRevealedKeys((prev) => ({ ...prev, [key]: true }));
//       onCelebrateBurst();
//     },
//     [onCelebrateBurst],
//   );

//   const scrollToSection = (id: string) => {
//     const el = document.getElementById(id);
//     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   return (
//     <div className="relative min-h-dvh w-full bg-[#FAF4E6] text-[#4A3524]">
//       {/* Clean 3-Zone Top Navigation Bar */}
//       <header
//         className={`sticky top-0 z-30 w-full border-b border-[#E9DCC0]/85 bg-[#FAF4E6]/92 backdrop-blur-md transition-opacity duration-500 ${
//           doorOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         <div className="flex w-full items-center justify-between gap-8 px-4 sm:px-8 lg:px-12 py-3">
//           {/* Zone 1: Single-line wordmark */}
//           <a
//             href="#welcome"
//             className="font-display-serif italic text-xl sm:text-2xl font-semibold tracking-tight text-[#7A2230] whitespace-nowrap shrink-0"
//           >
//             {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
//           </a>

//           {/* Zone 2: 4 single-line editorial links */}
//           <nav
//             aria-label="Wedding sections"
//             className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4633]"
//           >
//             <a
//               href="#couple"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Couple
//             </a>
//             <a
//               href="#timeline"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Timeline
//             </a>
//             <a
//               href="#invites"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Invitations
//             </a>
//             <a
//               href="#venue"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Venue
//             </a>
//           </nav>

//           {/* Zone 3: 1 Primary Action */}
//           <div className="shrink-0">
//             <a
//               href={WEDDING_CONFIG.mapUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A2230] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0"
//             >
//               <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
//               <span>Venue Map</span>
//             </a>
//           </div>
//         </div>
//       </header>

//       {/* Main Full-Screen Editorial Canvas */}
//       <div className="w-full min-h-dvh bg-[#FAF4E6]">
//         {/* ============================================================
//             SECTION 1: POST-DOOR ANIMATED COUPLE & MANDAP REEL STAGE
//            ============================================================ */}
//         <CoupleAnimatedReel
//           active={doorOpen}
//           onScrollDown={() => scrollToSection("couple")}
//         />

//         {/* ============================================================
//             SECTION 2: THE COUPLE MONOGRAPH CARD
//            ============================================================ */}
//         <section
//           id="couple"
//           className="relative w-full pt-12 sm:pt-20 pb-6 sm:pb-8 px-4 sm:px-10 lg:px-16 sandal-paper"
//         >
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
//             className="heirloom-frame mx-auto w-full max-w-4xl rounded-xl bg-[#FFFCF3]/92 px-6 py-10 sm:px-14 sm:py-16 text-center shadow-[0_12px_40px_rgba(74,53,36,0.08)]"
//           >
//             <div className="mx-auto h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#D3A03E] shadow-[0_6px_22px_rgba(169,138,70,0.3)] bg-[#3B0B13]">
//               <img
//                 src={WEDDING_CONFIG.ganeshImage}
//                 alt="Auspicious Ganesh Emblem"
//                 referrerPolicy="no-referrer"
//                 className="h-full w-full object-cover object-center"
//               />
//             </div>
//             <p className="mt-5 font-display-serif italic text-base sm:text-lg text-[#9A3340]">
//               {WEDDING_CONFIG.blessingEn}
//             </p>

//             <LotusDivider />

//             <p className="font-body-mukta text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A98A46]">
//               Two families, two hearts, one beautiful journey
//             </p>

//             <div className="mt-6 space-y-2">
//               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
//                 {WEDDING_CONFIG.brideFullEn}
//               </div>
//               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
//                 {WEDDING_CONFIG.brideLineageEn}
//               </p>

//               <div
//                 className="flex items-center justify-center gap-4 py-2"
//                 aria-hidden="true"
//               >
//                 <span className="h-px w-16 bg-[#D3A03E]/70" />
//                 <span className="font-display-serif italic text-3xl text-[#A98A46]">
//                   &amp;
//                 </span>
//                 <span className="h-px w-16 bg-[#D3A03E]/70" />
//               </div>

//               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
//                 {WEDDING_CONFIG.groomFullEn}
//               </div>
//               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
//                 {WEDDING_CONFIG.groomLineageEn}
//               </p>
//             </div>

//             <p className="mx-auto mt-7 max-w-lg font-display-serif italic text-lg sm:text-xl leading-relaxed text-[#5E4633]">
//               “{WEDDING_CONFIG.inviteMessageEn}”
//             </p>

//             <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E9DCC0] border-y border-[#E9DCC0] py-5">
//               <div className="py-3 sm:py-0 sm:px-4">
//                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
//                   When
//                 </h3>
//                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
//                   {WEDDING_CONFIG.weddingDateShortEn}
//                 </p>
//                 <p className="text-xs text-[#8A7355]">
//                   Thursday · {WEDDING_CONFIG.tithiEn}
//                 </p>
//               </div>
//               <div className="py-3 sm:py-0 sm:px-4">
//                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
//                   Muhurtham
//                 </h3>
//                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524] tabular-nums">
//                   {WEDDING_CONFIG.muhurthamEn}
//                 </p>
//                 <p className="text-xs text-[#8A7355]">
//                   {WEDDING_CONFIG.muhurthamNoteEn}
//                 </p>
//               </div>
//               <div className="py-3 sm:py-0 sm:px-4">
//                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
//                   Where
//                 </h3>
//                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
//                   {WEDDING_CONFIG.venueNameEn}
//                 </p>
//                 <p className="text-xs text-[#8A7355]">
//                   {WEDDING_CONFIG.venueAddressEn}
//                 </p>
//               </div>
//             </div>

//             <p className="mt-6 font-display-serif italic text-lg text-[#9A3340] tracking-wide">
//               {WEDDING_CONFIG.hashtag}
//             </p>
//           </motion.div>
//         </section>

//         {/* ============================================================
//             SECTION 3: CELEBRATION TIMELINE WITH SCROLLING LOTUS
//            ============================================================ */}
//         <CelebrationTimeline onSelectEvent={(ev) => setActiveEvent(ev)} />

//         {/* ============================================================
//             SECTION 4: ONE BY ONE — INTERACTIVE INVITATION CARDS
//            ============================================================ */}
//         <section
//           id="invites"
//           className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 sandal-paper"
//         >
//           <div className="mx-auto w-full max-w-7xl">
//             <div className="text-center">
//               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
//                 One by One · Tap Each Card to Explore
//               </p>
//               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230] [text-wrap:balance]">
//                 Our Invitations
//               </h2>
//               <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#6D563E]">
//                 Every celebration hides a tactile keepsake — scratch away henna
//                 and turmeric, strike the Sangeet dhol, or release golden
//                 butterflies for the Wedding Muhurtham.
//               </p>
//             </div>

//             <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
//               {CEREMONY_SCHEDULE.map((ev, index) => {
//                 const isRevealed = Boolean(revealedKeys[ev.key]);
//                 return (
//                   <motion.article
//                     key={ev.key}
//                     initial={{ opacity: 0, y: 22 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.2 }}
//                     transition={{
//                       duration: 0.55,
//                       delay: index * 0.06,
//                       ease: [0.22, 1, 0.36, 1],
//                     }}
//                     className="group flex flex-col overflow-hidden rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] shadow-[0_14px_36px_rgba(74,53,36,0.12)]"
//                   >
//                     {/* Illustrated Artwork Surface */}
//                     <button
//                       type="button"
//                       onClick={() => setActiveEvent(ev)}
//                       aria-label={`Open interactive ${ev.nameEn} invitation`}
//                       className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFCF3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2230]"
//                     >
//                       <img
//                         src={ev.cardImage}
//                         alt={`${ev.nameEn} heirloom wedding card`}
//                         referrerPolicy="no-referrer"
//                         className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
//                       />

//                       {/* Clean centered crest inside artwork's safe frame */}
//                       {ev.textPosition === "center-arch" ? (
//                         <div className="pointer-events-none absolute inset-x-[21%] top-[30%] bottom-[29%] flex flex-col items-center justify-center text-center px-2">
//                           <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A3340] font-medium">
//                             With Divine Blessings
//                           </p>
//                           <p className="mt-1 font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#7A2230] leading-tight">
//                             {WEDDING_CONFIG.brideEn} &amp;{" "}
//                             {WEDDING_CONFIG.groomEn}
//                           </p>
//                           <p className="mt-1 text-xs sm:text-sm font-medium text-[#5E4633]">
//                             {ev.nameEn}
//                           </p>
//                           <div className="my-2 h-px w-16 bg-[#D3A03E]/70" />
//                           <p className="text-[11px] sm:text-xs font-semibold text-[#4A3524]">
//                             {ev.fullDateEn}
//                           </p>
//                           <p className="text-[11px] font-medium text-[#7A2230] tabular-nums">
//                             {ev.timeText}
//                           </p>
//                         </div>
//                       ) : (
//                         <div className="pointer-events-none absolute inset-x-[21%] bottom-[8.5%] h-[19%] flex flex-col items-center justify-center text-center px-2">
//                           <p
//                             className={`font-display-serif italic text-xl sm:text-2xl font-semibold leading-tight ${
//                               ev.darkSurface
//                                 ? "text-[#F6DFA8]"
//                                 : "text-[#7A2230]"
//                             }`}
//                           >
//                             {ev.nameEn}
//                           </p>
//                           <p
//                             className={`mt-0.5 text-xs sm:text-sm font-medium tabular-nums ${
//                               ev.darkSurface
//                                 ? "text-[#FDF7EC]"
//                                 : "text-[#5E4633]"
//                             }`}
//                           >
//                             {ev.dateNumber} {ev.monthYear} · {ev.timeText}
//                           </p>
//                         </div>
//                       )}

//                       {/* Top contrast strip showing interactive reveal action */}
//                       <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1B0C05]/65 to-transparent flex items-start justify-between px-4 pt-3.5">
//                         <span className="text-xs font-medium tracking-wider uppercase text-[#FFF8EA] drop-shadow">
//                           0{index + 1}. {ev.nameEn}
//                         </span>
//                         {!isRevealed && (
//                           <span className="text-xs font-medium text-[#F6DFA8] drop-shadow">
//                             {ev.reveal.actionPrompt} →
//                           </span>
//                         )}
//                       </div>
//                     </button>

//                     {/* Immediately Visible Function Date, Time & Place Strip */}
//                     <div className="flex flex-1 flex-col justify-between border-t border-[#E9DCC0] bg-[#FFFCF3] p-5 sm:p-6">
//                       <div>
//                         <div className="flex items-baseline justify-between gap-2">
//                           <h3 className="font-display-serif text-2xl font-semibold text-[#7A2230]">
//                             {ev.nameEn}
//                           </h3>
//                           <span className="text-xs font-medium text-[#A98A46]">
//                             {ev.subtitleEn}
//                           </span>
//                         </div>

//                         <div className="mt-3 space-y-2 text-sm text-[#4A3524]">
//                           <div className="flex items-center gap-2.5">
//                             <Calendar
//                               className="w-4 h-4 text-[#A98A46] shrink-0"
//                               aria-hidden="true"
//                             />
//                             <span className="font-semibold">
//                               {ev.fullDateEn}
//                             </span>
//                           </div>
//                           <div className="flex items-center gap-2.5">
//                             <Clock
//                               className="w-4 h-4 text-[#A98A46] shrink-0"
//                               aria-hidden="true"
//                             />
//                             <span className="font-medium tabular-nums">
//                               {ev.timeText}
//                             </span>
//                           </div>
//                           <div className="flex items-start gap-2.5">
//                             <MapPin
//                               className="w-4 h-4 text-[#9A3340] shrink-0 mt-0.5"
//                               aria-hidden="true"
//                             />
//                             <span className="font-medium leading-snug">
//                               {ev.venueLine} · {ev.venueSubLine}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       {!isRevealed && (
//                         <div className="mt-5 pt-4 border-t border-[#E9DCC0]/80 flex items-center justify-end">
//                           <button
//                             type="button"
//                             onClick={() => setActiveEvent(ev)}
//                             className="rounded-lg bg-[#7A2230] px-4 py-2 text-xs font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
//                           >
//                             {ev.reveal.actionPrompt}
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </motion.article>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         <div className="gold-divider mx-8" aria-hidden="true" />

//         {/* ============================================================
//             SECTION 5: PICK YOUR SIDE — INTERACTIVE TUG-OF-WAR
//            ============================================================ */}
//         <section
//           id="teams"
//           className="w-full py-16 sm:py-22 px-5 sm:px-10 lg:px-16 sandal-paper text-center"
//         >
//           <div className="mx-auto w-full max-w-3xl">
//             <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
//               A Little Friendly Rivalry
//             </p>
//             <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
//               Pick Your Side
//             </h2>
//             <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#7A6147]">
//               Whose side are you cheering for? Tap to join the celebration!
//             </p>

//             <div className="mt-9 grid grid-cols-[1fr_52px_1fr] sm:grid-cols-[1fr_110px_1fr] items-stretch gap-2 sm:gap-5">
//               {/* Team Bride */}
//               <button
//                 type="button"
//                 onClick={() => handleSelectTeam("bride")}
//                 aria-pressed={team === "bride"}
//                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
//                   team === "bride"
//                     ? "border-[#C9456F] -translate-y-0.5 shadow-[0_12px_28px_rgba(201,69,111,0.22)]"
//                     : "border-[#E9DCC0] hover:border-[#C9456F]/60"
//                 }`}
//               >
//                 <span
//                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
//                   style={{
//                     background:
//                       "radial-gradient(circle at 38% 32%, #EF7DA6, #C9456F)",
//                   }}
//                 >
//                   <BrideCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
//                 </span>
//                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
//                   Team Bride
//                 </span>
//                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#C9456F]">
//                   {WEDDING_CONFIG.brideEn}
//                 </span>
//                 <span className="text-[11px] sm:text-xs font-medium text-[#C9456F] h-4">
//                   {team === "bride" ? "✓ You are in" : ""}
//                 </span>
//               </button>

//               {/* Center Tug-of-War Rope & Sliding Golden Knot */}
//               <div
//                 className="relative flex self-center h-16 items-center justify-center"
//                 aria-hidden="true"
//               >
//                 <span className="absolute -top-2 font-editorial-head text-xs tracking-widest uppercase text-[#A98A46]">
//                   vs
//                 </span>
//                 <span
//                   className="absolute inset-x-[-6px] top-1/2 h-1 -translate-y-1/2 rounded-full"
//                   style={{
//                     background:
//                       "repeating-linear-gradient(90deg, #C79A3F 0 6px, #A87F24 6px 10px)",
//                   }}
//                 />
//                 <span
//                   className="absolute top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md transition-[left] duration-500 ease-[cubic-bezier(0.6,0.02,0.3,1)]"
//                   style={{
//                     left:
//                       team === "bride"
//                         ? "22%"
//                         : team === "groom"
//                           ? "78%"
//                           : "50%",
//                     background:
//                       "radial-gradient(circle at 38% 32%, #FFF9E6, #D3A03E 68%, #9A742B)",
//                   }}
//                 />
//               </div>

//               {/* Team Groom */}
//               <button
//                 type="button"
//                 onClick={() => handleSelectTeam("groom")}
//                 aria-pressed={team === "groom"}
//                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
//                   team === "groom"
//                     ? "border-[#A98A46] -translate-y-0.5 shadow-[0_12px_28px_rgba(169,138,70,0.28)]"
//                     : "border-[#E9DCC0] hover:border-[#D3A03E]/70"
//                 }`}
//               >
//                 <span
//                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
//                   style={{
//                     background:
//                       "radial-gradient(circle at 38% 32%, #EAB348, #A8761A)",
//                   }}
//                 >
//                   <GroomCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
//                 </span>
//                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
//                   Team Groom
//                 </span>
//                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#A98A46]">
//                   {WEDDING_CONFIG.groomEn}
//                 </span>
//                 <span className="text-[11px] sm:text-xs font-medium text-[#A98A46] h-4">
//                   {team === "groom" ? "✓ You are in" : ""}
//                 </span>
//               </button>
//             </div>

//             <p
//               role="status"
//               className={`mt-6 min-h-[28px] font-display-serif italic text-xl transition-opacity duration-300 ${
//                 team ? "opacity-100" : "opacity-0"
//               } ${team === "bride" ? "text-[#C9456F]" : "text-[#8C641C]"}`}
//             >
//               {team === "bride"
//                 ? `Welcome to Team ${WEDDING_CONFIG.brideEn}! Keep the Joota Chhupai strategy ready.`
//                 : team === "groom"
//                   ? `Welcome to Team ${WEDDING_CONFIG.groomEn}! Bring your finest energy for the Kolhapur Baraat.`
//                   : ""}
//             </p>
//           </div>
//         </section>

//         {/* ============================================================
//             SECTION 6: SCRATCH-TO-REVEAL MUHURTHAM DATE & COUNTDOWN BAND
//            ============================================================ */}
//         <section
//           aria-label="Countdown to the Muhurtham"
//           className="w-full px-4 sm:px-6 py-14 sm:py-18 text-center text-[#F7E8CA]"
//           style={{
//             background: "linear-gradient(180deg, #7A2230 0%, #57131E 100%)",
//           }}
//         >
//           <div className="mx-auto max-w-2xl">
//             <p className="font-body-mukta text-xs tracking-[0.28em] uppercase text-[#E5B85B]">
//               Counting Down to the Muhurtham
//             </p>
//             <p className="mt-1.5 text-xs sm:text-sm text-[#EBD2A0]">
//               Scratch the golden seal below to reveal the Wedding Date &amp;
//               Muhurtham Time
//             </p>

//             <MuhurthamScratchCard
//               countdown={countdown}
//               onRevealed={onCelebrateBurst}
//             />

//             <p className="mt-7 font-display-serif italic text-lg sm:text-xl text-[#F2D8A6]">
//               “Two souls, one heart, one beautiful journey.”
//             </p>
//           </div>
//         </section>

//         {/* ============================================================
//             SECTION 7: THE VENUE & COUPLE PORTRAIT
//            ============================================================ */}
//         <section
//           id="venue"
//           className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 sandal-paper"
//         >
//           <div className="mx-auto w-full max-w-7xl">
//             <div className="text-center">
//               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
//                 Celebrate With Us in {WEDDING_CONFIG.cityEn}
//               </p>
//               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
//                 The Venue &amp; Couple
//               </h2>
//             </div>

//             <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
//               {/* Left Column: Royal Venue Card */}
//               <div className="flex flex-col justify-between rounded-2xl border border-[#E9DCC0] bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.08)]">
//                 <div>
//                   <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#2B0A10]">
//                     <img
//                       src={WEDDING_CONFIG.venueImage}
//                       alt={`${WEDDING_CONFIG.venueNameEn}, ${WEDDING_CONFIG.venueAddressEn}`}
//                       referrerPolicy="no-referrer"
//                       className="h-full w-full object-cover object-center"
//                     />
//                     <div
//                       aria-hidden="true"
//                       className="absolute inset-0 bg-gradient-to-t from-[#1E0A05]/75 via-transparent to-transparent"
//                     />
//                     <div className="absolute bottom-4 left-5 right-5 text-[#FAF4E6]">
//                       <p className="text-xs tracking-[0.2em] uppercase text-[#F4D284]">
//                         Wedding Celebrations Held At
//                       </p>
//                       <h3 className="mt-0.5 font-display-serif text-2xl sm:text-3xl font-semibold">
//                         {WEDDING_CONFIG.venueNameEn}
//                       </h3>
//                     </div>
//                   </div>

//                   <div className="p-6 sm:p-8 space-y-4">
//                     <div>
//                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                         Wedding Venue
//                       </p>
//                       <p className="mt-0.5 font-display-serif text-xl font-semibold text-[#7A2230]">
//                         {WEDDING_CONFIG.venueNameEn}
//                       </p>
//                       <p className="text-sm text-[#6D563E] mt-0.5">
//                         {WEDDING_CONFIG.venueAddressEn}
//                       </p>
//                     </div>

//                     <div className="gold-divider" aria-hidden="true" />

//                     <div>
//                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                         Home Address (Mehendi, Sangeet &amp; Haldi)
//                       </p>
//                       <p className="text-sm font-medium text-[#4A3524] mt-0.5">
//                         {WEDDING_CONFIG.homeAddressEn}
//                       </p>
//                     </div>

//                     <div className="gold-divider" aria-hidden="true" />

//                     <div className="grid grid-cols-2 gap-4 text-sm">
//                       <div>
//                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                           Wedding Day
//                         </p>
//                         <p className="mt-0.5 font-medium text-[#4A3524]">
//                           {WEDDING_CONFIG.weddingDateEn}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                           Muhurtham
//                         </p>
//                         <p className="mt-0.5 font-medium text-[#4A3524] tabular-nums">
//                           {WEDDING_CONFIG.muhurthamEn} (
//                           {WEDDING_CONFIG.muhurthamNoteEn})
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="px-6 pb-7 sm:px-8">
//                   <a
//                     href={WEDDING_CONFIG.mapUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
//                   >
//                     <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
//                     <span>Get Wedding Venue Directions</span>
//                   </a>
//                 </div>
//               </div>

//               {/* Right Column: Royal Couple Portrait Card (Original Uncropped Photo) */}
//               <div className="flex flex-col justify-between rounded-2xl border border-[#D3A03E]/70 bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.1)]">
//                 <div className="w-full bg-[#FFFCF3]">
//                   <img
//                     src={WEDDING_CONFIG.couplePhoto}
//                     alt={`${WEDDING_CONFIG.brideEn} and ${WEDDING_CONFIG.groomEn} couple portrait`}
//                     referrerPolicy="no-referrer"
//                     className="block w-full h-auto object-contain"
//                   />
//                   <div className="border-t border-[#E9DCC0] px-6 pt-5 text-center">
//                     <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#7A2230]">
//                       {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
//                     </p>
//                     <p className="mt-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A98A46]">
//                       {WEDDING_CONFIG.weddingDateShortEn} ·{" "}
//                       {WEDDING_CONFIG.cityEn}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="p-6 sm:p-7 text-center bg-[#FFFCF3]">
//                   <p className="font-display-serif italic text-lg sm:text-xl text-[#7A2230]">
//                     Your presence and warm blessings are the most precious gift
//                     for us.
//                   </p>
//                   <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#A98A46]">
//                     With Warm Regards · {WEDDING_CONFIG.hostsPrimaryEn}
//                   </p>
//                   <p className="mt-1 text-xs text-[#7A6147]">
//                     {WEDDING_CONFIG.hostsFamilyEn}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ============================================================
//             SECTION 8: DEEP BOTANICAL HERITAGE FOOTER
//            ============================================================ */}
//         <footer
//           className="w-full px-6 py-12 sm:py-14 text-center text-[#CDB98D]"
//           style={{
//             background: "linear-gradient(180deg, #2F3A24 0%, #1E2617 100%)",
//           }}
//         >
//           <div className="mx-auto max-w-xl flex flex-col items-center">
//             <KalashCrest className="w-10 h-10 text-[#E8C67E]" />
//             <p className="mt-3 font-display-serif italic text-3xl font-semibold text-[#F2D591]">
//               {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
//             </p>
//             <p className="mt-2 text-sm sm:text-base text-[#E6CFA0]">
//               With Warm Regards — {WEDDING_CONFIG.hostsPrimaryEn}
//             </p>
//             <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#9E926D]">
//               {WEDDING_CONFIG.weddingDateEn} · {WEDDING_CONFIG.cityEn}
//             </p>
//           </div>
//         </footer>
//       </div>

//       {/* Interactive Invitation Reveal Lightbox */}
//       <InviteRevealModal
//         event={activeEvent}
//         onClose={() => setActiveEvent(null)}
//         onRevealed={handleEventRevealed}
//       />
//     </div>
//   );
// };
// import React, { useCallback, useEffect, useState } from "react";
// import { motion } from "motion/react";
// import { Calendar, Clock, MapPin } from "lucide-react";
// import {
//   CEREMONY_SCHEDULE,
//   CeremonyEvent,
//   WEDDING_CONFIG,
// } from "../data/weddingData";
// import {
//   BrideCrestIcon,
//   GroomCrestIcon,
//   KalashCrest,
//   LotusDivider,
// } from "./MarathiOrnament";
// import { CoupleAnimatedReel } from "./CoupleAnimatedReel";
// import { CelebrationTimeline } from "./CelebrationTimeline";
// import { InviteRevealModal } from "./InviteRevealModal";
// import { MuhurthamScratchCard } from "./MuhurthamScratchCard";

// interface WeddingInteriorProps {
//   doorOpen: boolean;
//   onCelebrateBurst: () => void;
// }

// type TeamChoice = "bride" | "groom" | null;

// interface CountdownTime {
//   days: number;
//   hours: number;
//   minutes: number;
//   seconds: number;
//   passed: boolean;
// }

// function computeCountdown(): CountdownTime {
//   const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
//   const now = Date.now();
//   const diff = target - now;

//   if (diff <= 0) {
//     return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
//   }

//   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
//   const minutes = Math.floor((diff / (1000 * 60)) % 60);
//   const seconds = Math.floor((diff / 1000) % 60);

//   return { days, hours, minutes, seconds, passed: false };
// }

// export const WeddingInterior: React.FC<WeddingInteriorProps> = ({
//   doorOpen,
//   onCelebrateBurst,
// }) => {
//   const [activeEvent, setActiveEvent] = useState<CeremonyEvent | null>(null);
//   const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
//   const [team, setTeam] = useState<TeamChoice>(null);
//   const [countdown, setCountdown] = useState<CountdownTime>(() =>
//     computeCountdown(),
//   );

//   useEffect(() => {
//     const interval = window.setInterval(() => {
//       setCountdown(computeCountdown());
//     }, 1000);
//     return () => window.clearInterval(interval);
//   }, []);

//   const handleSelectTeam = (choice: "bride" | "groom") => {
//     setTeam(choice);
//     onCelebrateBurst();
//   };

//   const handleEventRevealed = useCallback(
//     (key: CeremonyEvent["key"]) => {
//       setRevealedKeys((prev) => ({ ...prev, [key]: true }));
//       onCelebrateBurst();
//     },
//     [onCelebrateBurst],
//   );

//   const scrollToSection = (id: string) => {
//     const el = document.getElementById(id);
//     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   return (
//     <div className="relative min-h-screen w-full bg-[#190E06] text-[#4A3524]">
//       {/* Clean 3-Zone Top Navigation Bar */}
//       <header
//         className={`sticky top-0 z-30 border-b border-[#E9DCC0]/85 bg-[#FAF4E6]/92 backdrop-blur-md transition-opacity duration-500 ${
//           doorOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-8 py-3">
//           {/* Zone 1: Single-line wordmark */}
//           <a
//             href="#welcome"
//             className="font-display-serif italic text-xl sm:text-2xl font-semibold tracking-tight text-[#7A2230] whitespace-nowrap shrink-0"
//           >
//             {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
//           </a>

//           {/* Zone 2: 4 single-line editorial links */}
//           <nav
//             aria-label="Wedding sections"
//             className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4633]"
//           >
//             <a
//               href="#couple"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Couple
//             </a>
//             <a
//               href="#timeline"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Timeline
//             </a>
//             <a
//               href="#invites"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Invitations
//             </a>
//             <a
//               href="#venue"
//               className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
//             >
//               Venue
//             </a>
//           </nav>

//           {/* Zone 3: 1 Primary Action */}
//           <div className="shrink-0">
//             <a
//               href={WEDDING_CONFIG.mapUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A2230] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0"
//             >
//               <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
//               <span>Venue Map</span>
//             </a>
//           </div>
//         </div>
//       </header>

//       {/* Main Centered Luxury Editorial Canvas */}
//       <div className="mx-auto max-w-6xl bg-[#FAF4E6] shadow-[0_0_90px_rgba(0,0,0,0.65)]">
//         {/* ============================================================
//             SECTION 1: POST-DOOR ANIMATED COUPLE & MANDAP REEL STAGE
//            ============================================================ */}
//         <CoupleAnimatedReel
//           active={doorOpen}
//           onScrollDown={() => scrollToSection("couple")}
//         />

//         {/* ============================================================
//             SECTION 2: THE COUPLE MONOGRAPH CARD
//            ============================================================ */}
//         <section
//           id="couple"
//           className="relative py-12 sm:py-22 px-4 sm:px-10 sandal-paper"
//         >
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
//             className="heirloom-frame mx-auto max-w-3xl rounded-xl bg-[#FFFCF3]/92 px-6 py-10 sm:px-14 sm:py-16 text-center shadow-[0_12px_40px_rgba(74,53,36,0.08)]"
//           >
//             <div className="mx-auto h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#D3A03E] shadow-[0_6px_22px_rgba(169,138,70,0.3)] bg-[#3B0B13]">
//               <img
//                 src={WEDDING_CONFIG.ganeshImage}
//                 alt="Auspicious Ganesh Emblem"
//                 referrerPolicy="no-referrer"
//                 className="h-full w-full object-cover object-center"
//               />
//             </div>
//             <p className="mt-5 font-display-serif italic text-base sm:text-lg text-[#9A3340]">
//               {WEDDING_CONFIG.blessingEn}
//             </p>

//             <LotusDivider />

//             <p className="font-body-mukta text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A98A46]">
//               Two families, two hearts, one beautiful journey
//             </p>

//             <div className="mt-6 space-y-2">
//               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
//                 {WEDDING_CONFIG.brideFullEn}
//               </div>
//               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
//                 {WEDDING_CONFIG.brideLineageEn}
//               </p>

//               <div
//                 className="flex items-center justify-center gap-4 py-2"
//                 aria-hidden="true"
//               >
//                 <span className="h-px w-16 bg-[#D3A03E]/70" />
//                 <span className="font-display-serif italic text-3xl text-[#A98A46]">
//                   &amp;
//                 </span>
//                 <span className="h-px w-16 bg-[#D3A03E]/70" />
//               </div>

//               <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
//                 {WEDDING_CONFIG.groomFullEn}
//               </div>
//               <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
//                 {WEDDING_CONFIG.groomLineageEn}
//               </p>
//             </div>

//             <p className="mx-auto mt-7 max-w-lg font-display-serif italic text-lg sm:text-xl leading-relaxed text-[#5E4633]">
//               “{WEDDING_CONFIG.inviteMessageEn}”
//             </p>

//             <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E9DCC0] border-y border-[#E9DCC0] py-5">
//               <div className="py-3 sm:py-0 sm:px-4">
//                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
//                   When
//                 </h3>
//                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
//                   {WEDDING_CONFIG.weddingDateShortEn}
//                 </p>
//                 <p className="text-xs text-[#8A7355]">
//                   Thursday · {WEDDING_CONFIG.tithiEn}
//                 </p>
//               </div>
//               <div className="py-3 sm:py-0 sm:px-4">
//                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
//                   Muhurtham
//                 </h3>
//                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524] tabular-nums">
//                   {WEDDING_CONFIG.muhurthamEn}
//                 </p>
//                 <p className="text-xs text-[#8A7355]">
//                   {WEDDING_CONFIG.muhurthamNoteEn}
//                 </p>
//               </div>
//               <div className="py-3 sm:py-0 sm:px-4">
//                 <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
//                   Where
//                 </h3>
//                 <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
//                   {WEDDING_CONFIG.venueNameEn}
//                 </p>
//                 <p className="text-xs text-[#8A7355]">
//                   {WEDDING_CONFIG.venueAddressEn}
//                 </p>
//               </div>
//             </div>

//             <p className="mt-6 font-display-serif italic text-lg text-[#9A3340] tracking-wide">
//               {WEDDING_CONFIG.hashtag}
//             </p>
//           </motion.div>
//         </section>

//         {/* ============================================================
//             SECTION 3: CELEBRATION TIMELINE WITH SCROLLING LOTUS
//            ============================================================ */}
//         <CelebrationTimeline onSelectEvent={(ev) => setActiveEvent(ev)} />

//         {/* ============================================================
//             SECTION 4: ONE BY ONE — INTERACTIVE INVITATION CARDS
//            ============================================================ */}
//         <section
//           id="invites"
//           className="py-16 sm:py-24 px-5 sm:px-10 sandal-paper"
//         >
//           <div className="mx-auto max-w-5xl">
//             <div className="text-center">
//               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
//                 One by One · Tap Each Card to Explore
//               </p>
//               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230] [text-wrap:balance]">
//                 Our Invitations
//               </h2>
//               <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#6D563E]">
//                 Every celebration hides a tactile keepsake — scratch away henna
//                 and turmeric, strike the Sangeet dhol, or release golden
//                 butterflies for the Wedding Muhurtham.
//               </p>
//             </div>

//             <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
//               {CEREMONY_SCHEDULE.map((ev, index) => {
//                 const isRevealed = Boolean(revealedKeys[ev.key]);
//                 return (
//                   <motion.article
//                     key={ev.key}
//                     initial={{ opacity: 0, y: 22 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.2 }}
//                     transition={{
//                       duration: 0.55,
//                       delay: index * 0.06,
//                       ease: [0.22, 1, 0.36, 1],
//                     }}
//                     className="group flex flex-col overflow-hidden rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] shadow-[0_14px_36px_rgba(74,53,36,0.12)]"
//                   >
//                     {/* Illustrated Artwork Surface */}
//                     <button
//                       type="button"
//                       onClick={() => setActiveEvent(ev)}
//                       aria-label={`Open interactive ${ev.nameEn} invitation`}
//                       className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFCF3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2230]"
//                     >
//                       <img
//                         src={ev.cardImage}
//                         alt={`${ev.nameEn} heirloom wedding card`}
//                         referrerPolicy="no-referrer"
//                         className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
//                       />

//                       {/* Clean centered crest inside artwork's safe frame */}
//                       {ev.textPosition === "center-arch" ? (
//                         <div className="pointer-events-none absolute inset-x-[21%] top-[30%] bottom-[29%] flex flex-col items-center justify-center text-center px-2">
//                           <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A3340] font-medium">
//                             With Divine Blessings
//                           </p>
//                           <p className="mt-1 font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#7A2230] leading-tight">
//                             {WEDDING_CONFIG.brideEn} &amp;{" "}
//                             {WEDDING_CONFIG.groomEn}
//                           </p>
//                           <p className="mt-1 text-xs sm:text-sm font-medium text-[#5E4633]">
//                             {ev.nameEn}
//                           </p>
//                           <div className="my-2 h-px w-16 bg-[#D3A03E]/70" />
//                           <p className="text-[11px] sm:text-xs font-semibold text-[#4A3524]">
//                             {ev.fullDateEn}
//                           </p>
//                           <p className="text-[11px] font-medium text-[#7A2230] tabular-nums">
//                             {ev.timeText}
//                           </p>
//                         </div>
//                       ) : (
//                         <div className="pointer-events-none absolute inset-x-[21%] bottom-[8.5%] h-[19%] flex flex-col items-center justify-center text-center px-2">
//                           <p
//                             className={`font-display-serif italic text-xl sm:text-2xl font-semibold leading-tight ${
//                               ev.darkSurface
//                                 ? "text-[#F6DFA8]"
//                                 : "text-[#7A2230]"
//                             }`}
//                           >
//                             {ev.nameEn}
//                           </p>
//                           <p
//                             className={`mt-0.5 text-xs sm:text-sm font-medium tabular-nums ${
//                               ev.darkSurface
//                                 ? "text-[#FDF7EC]"
//                                 : "text-[#5E4633]"
//                             }`}
//                           >
//                             {ev.dateNumber} {ev.monthYear} · {ev.timeText}
//                           </p>
//                         </div>
//                       )}

//                       {/* Top contrast strip showing interactive reveal action */}
//                       <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1B0C05]/65 to-transparent flex items-start justify-between px-4 pt-3.5">
//                         <span className="text-xs font-medium tracking-wider uppercase text-[#FFF8EA] drop-shadow">
//                           0{index + 1}. {ev.nameEn}
//                         </span>
//                         {!isRevealed && (
//                           <span className="text-xs font-medium text-[#F6DFA8] drop-shadow">
//                             {ev.reveal.actionPrompt} →
//                           </span>
//                         )}
//                       </div>
//                     </button>

//                     {/* Immediately Visible Function Date, Time & Place Strip */}
//                     <div className="flex flex-1 flex-col justify-between border-t border-[#E9DCC0] bg-[#FFFCF3] p-5 sm:p-6">
//                       <div>
//                         <div className="flex items-baseline justify-between gap-2">
//                           <h3 className="font-display-serif text-2xl font-semibold text-[#7A2230]">
//                             {ev.nameEn}
//                           </h3>
//                           <span className="text-xs font-medium text-[#A98A46]">
//                             {ev.subtitleEn}
//                           </span>
//                         </div>

//                         <div className="mt-3 space-y-2 text-sm text-[#4A3524]">
//                           <div className="flex items-center gap-2.5">
//                             <Calendar
//                               className="w-4 h-4 text-[#A98A46] shrink-0"
//                               aria-hidden="true"
//                             />
//                             <span className="font-semibold">
//                               {ev.fullDateEn}
//                             </span>
//                           </div>
//                           <div className="flex items-center gap-2.5">
//                             <Clock
//                               className="w-4 h-4 text-[#A98A46] shrink-0"
//                               aria-hidden="true"
//                             />
//                             <span className="font-medium tabular-nums">
//                               {ev.timeText}
//                             </span>
//                           </div>
//                           <div className="flex items-start gap-2.5">
//                             <MapPin
//                               className="w-4 h-4 text-[#9A3340] shrink-0 mt-0.5"
//                               aria-hidden="true"
//                             />
//                             <span className="font-medium leading-snug">
//                               {ev.venueLine} · {ev.venueSubLine}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       {!isRevealed && (
//                         <div className="mt-5 pt-4 border-t border-[#E9DCC0]/80 flex items-center justify-end">
//                           <button
//                             type="button"
//                             onClick={() => setActiveEvent(ev)}
//                             className="rounded-lg bg-[#7A2230] px-4 py-2 text-xs font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
//                           >
//                             {ev.reveal.actionPrompt}
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </motion.article>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         <div className="gold-divider mx-8" aria-hidden="true" />

//         {/* ============================================================
//             SECTION 5: PICK YOUR SIDE — INTERACTIVE TUG-OF-WAR
//            ============================================================ */}
//         <section
//           id="teams"
//           className="py-16 sm:py-22 px-5 sm:px-10 sandal-paper text-center"
//         >
//           <div className="mx-auto max-w-2xl">
//             <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
//               A Little Friendly Rivalry
//             </p>
//             <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
//               Pick Your Side
//             </h2>
//             <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#7A6147]">
//               Whose side are you cheering for? Tap to join the celebration!
//             </p>

//             <div className="mt-9 grid grid-cols-[1fr_52px_1fr] sm:grid-cols-[1fr_110px_1fr] items-stretch gap-2 sm:gap-5">
//               {/* Team Bride */}
//               <button
//                 type="button"
//                 onClick={() => handleSelectTeam("bride")}
//                 aria-pressed={team === "bride"}
//                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
//                   team === "bride"
//                     ? "border-[#C9456F] -translate-y-0.5 shadow-[0_12px_28px_rgba(201,69,111,0.22)]"
//                     : "border-[#E9DCC0] hover:border-[#C9456F]/60"
//                 }`}
//               >
//                 <span
//                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
//                   style={{
//                     background:
//                       "radial-gradient(circle at 38% 32%, #EF7DA6, #C9456F)",
//                   }}
//                 >
//                   <BrideCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
//                 </span>
//                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
//                   Team Bride
//                 </span>
//                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#C9456F]">
//                   {WEDDING_CONFIG.brideEn}
//                 </span>
//                 <span className="text-[11px] sm:text-xs font-medium text-[#C9456F] h-4">
//                   {team === "bride" ? "✓ You are in" : ""}
//                 </span>
//               </button>

//               {/* Center Tug-of-War Rope & Sliding Golden Knot */}
//               <div
//                 className="relative flex self-center h-16 items-center justify-center"
//                 aria-hidden="true"
//               >
//                 <span className="absolute -top-2 font-editorial-head text-xs tracking-widest uppercase text-[#A98A46]">
//                   vs
//                 </span>
//                 <span
//                   className="absolute inset-x-[-6px] top-1/2 h-1 -translate-y-1/2 rounded-full"
//                   style={{
//                     background:
//                       "repeating-linear-gradient(90deg, #C79A3F 0 6px, #A87F24 6px 10px)",
//                   }}
//                 />
//                 <span
//                   className="absolute top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md transition-[left] duration-500 ease-[cubic-bezier(0.6,0.02,0.3,1)]"
//                   style={{
//                     left:
//                       team === "bride"
//                         ? "22%"
//                         : team === "groom"
//                           ? "78%"
//                           : "50%",
//                     background:
//                       "radial-gradient(circle at 38% 32%, #FFF9E6, #D3A03E 68%, #9A742B)",
//                   }}
//                 />
//               </div>

//               {/* Team Groom */}
//               <button
//                 type="button"
//                 onClick={() => handleSelectTeam("groom")}
//                 aria-pressed={team === "groom"}
//                 className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
//                   team === "groom"
//                     ? "border-[#A98A46] -translate-y-0.5 shadow-[0_12px_28px_rgba(169,138,70,0.28)]"
//                     : "border-[#E9DCC0] hover:border-[#D3A03E]/70"
//                 }`}
//               >
//                 <span
//                   className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
//                   style={{
//                     background:
//                       "radial-gradient(circle at 38% 32%, #EAB348, #A8761A)",
//                   }}
//                 >
//                   <GroomCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
//                 </span>
//                 <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
//                   Team Groom
//                 </span>
//                 <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#A98A46]">
//                   {WEDDING_CONFIG.groomEn}
//                 </span>
//                 <span className="text-[11px] sm:text-xs font-medium text-[#A98A46] h-4">
//                   {team === "groom" ? "✓ You are in" : ""}
//                 </span>
//               </button>
//             </div>

//             <p
//               role="status"
//               className={`mt-6 min-h-[28px] font-display-serif italic text-xl transition-opacity duration-300 ${
//                 team ? "opacity-100" : "opacity-0"
//               } ${team === "bride" ? "text-[#C9456F]" : "text-[#8C641C]"}`}
//             >
//               {team === "bride"
//                 ? `Welcome to Team ${WEDDING_CONFIG.brideEn}! Keep the Joota Chhupai strategy ready.`
//                 : team === "groom"
//                   ? `Welcome to Team ${WEDDING_CONFIG.groomEn}! Bring your finest energy for the Kolhapur Baraat.`
//                   : ""}
//             </p>
//           </div>
//         </section>

//         {/* ============================================================
//             SECTION 6: SCRATCH-TO-REVEAL MUHURTHAM DATE & COUNTDOWN BAND
//            ============================================================ */}
//         <section
//           aria-label="Countdown to the Muhurtham"
//           className="px-4 sm:px-6 py-14 sm:py-18 text-center text-[#F7E8CA]"
//           style={{
//             background: "linear-gradient(180deg, #7A2230 0%, #57131E 100%)",
//           }}
//         >
//           <div className="mx-auto max-w-2xl">
//             <p className="font-body-mukta text-xs tracking-[0.28em] uppercase text-[#E5B85B]">
//               Counting Down to the Muhurtham
//             </p>
//             <p className="mt-1.5 text-xs sm:text-sm text-[#EBD2A0]">
//               Scratch the golden seal below to reveal the Wedding Date &amp;
//               Muhurtham Time
//             </p>

//             <MuhurthamScratchCard
//               countdown={countdown}
//               onRevealed={onCelebrateBurst}
//             />

//             <p className="mt-7 font-display-serif italic text-lg sm:text-xl text-[#F2D8A6]">
//               “Two souls, one heart, one beautiful journey.”
//             </p>
//           </div>
//         </section>

//         {/* ============================================================
//             SECTION 7: THE VENUE & COUPLE PORTRAIT
//            ============================================================ */}
//         <section
//           id="venue"
//           className="py-16 sm:py-24 px-5 sm:px-10 sandal-paper"
//         >
//           <div className="mx-auto max-w-5xl">
//             <div className="text-center">
//               <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
//                 Celebrate With Us in {WEDDING_CONFIG.cityEn}
//               </p>
//               <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
//                 The Venue &amp; Couple
//               </h2>
//             </div>

//             <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
//               {/* Left Column: Royal Venue Card */}
//               <div className="flex flex-col justify-between rounded-2xl border border-[#E9DCC0] bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.08)]">
//                 <div>
//                   <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#2B0A10]">
//                     <img
//                       src={WEDDING_CONFIG.venueImage}
//                       alt={`${WEDDING_CONFIG.venueNameEn}, ${WEDDING_CONFIG.venueAddressEn}`}
//                       referrerPolicy="no-referrer"
//                       className="h-full w-full object-cover object-center"
//                     />
//                     <div
//                       aria-hidden="true"
//                       className="absolute inset-0 bg-gradient-to-t from-[#1E0A05]/75 via-transparent to-transparent"
//                     />
//                     <div className="absolute bottom-4 left-5 right-5 text-[#FAF4E6]">
//                       <p className="text-xs tracking-[0.2em] uppercase text-[#F4D284]">
//                         Wedding Celebrations Held At
//                       </p>
//                       <h3 className="mt-0.5 font-display-serif text-2xl sm:text-3xl font-semibold">
//                         {WEDDING_CONFIG.venueNameEn}
//                       </h3>
//                     </div>
//                   </div>

//                   <div className="p-6 sm:p-8 space-y-4">
//                     <div>
//                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                         Wedding Venue
//                       </p>
//                       <p className="mt-0.5 font-display-serif text-xl font-semibold text-[#7A2230]">
//                         {WEDDING_CONFIG.venueNameEn}
//                       </p>
//                       <p className="text-sm text-[#6D563E] mt-0.5">
//                         {WEDDING_CONFIG.venueAddressEn}
//                       </p>
//                     </div>

//                     <div className="gold-divider" aria-hidden="true" />

//                     <div>
//                       <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                         Home Address (Mehendi, Sangeet &amp; Haldi)
//                       </p>
//                       <p className="text-sm font-medium text-[#4A3524] mt-0.5">
//                         {WEDDING_CONFIG.homeAddressEn}
//                       </p>
//                       <a
//                         href={WEDDING_CONFIG.homeMapUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7A2230] underline underline-offset-4 decoration-[#D3A03E] hover:text-[#9A3340] transition-colors"
//                       >
//                         <MapPin
//                           className="w-3.5 h-3.5 shrink-0"
//                           aria-hidden="true"
//                         />
//                         <span>Open Home Address on Google Maps</span>
//                       </a>
//                     </div>

//                     <div className="gold-divider" aria-hidden="true" />

//                     <div className="grid grid-cols-2 gap-4 text-sm">
//                       <div>
//                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                           Wedding Day
//                         </p>
//                         <p className="mt-0.5 font-medium text-[#4A3524]">
//                           {WEDDING_CONFIG.weddingDateEn}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-xs uppercase tracking-wider text-[#A98A46]">
//                           Muhurtham
//                         </p>
//                         <p className="mt-0.5 font-medium text-[#4A3524] tabular-nums">
//                           {WEDDING_CONFIG.muhurthamEn} (
//                           {WEDDING_CONFIG.muhurthamNoteEn})
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="px-6 pb-7 sm:px-8">
//                   <a
//                     href={WEDDING_CONFIG.mapUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
//                   >
//                     <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
//                     <span>Get Wedding Venue Directions</span>
//                   </a>
//                 </div>
//               </div>

//               {/* Right Column: Royal Couple Portrait Card */}
//               <div className="flex flex-col justify-between rounded-2xl border border-[#D3A03E]/70 bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.1)]">
//                 <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden bg-[#2B0A10]">
//                   <img
//                     src={WEDDING_CONFIG.couplePhoto}
//                     alt={`${WEDDING_CONFIG.brideEn} and ${WEDDING_CONFIG.groomEn} couple portrait`}
//                     referrerPolicy="no-referrer"
//                     className="h-full w-full object-cover object-[50%_26%]"
//                   />
//                   <div
//                     aria-hidden="true"
//                     className="absolute inset-0 bg-gradient-to-t from-[#1A0805]/85 via-[#1A0805]/15 to-transparent"
//                   />
//                   <div className="absolute bottom-5 left-6 right-6 text-center text-[#FAF4E6]">
//                     <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#FFF8EA] drop-shadow">
//                       {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
//                     </p>
//                     <p className="mt-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F4D284]">
//                       {WEDDING_CONFIG.weddingDateShortEn} ·{" "}
//                       {WEDDING_CONFIG.cityEn}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="p-6 sm:p-7 text-center bg-[#FFFCF3]">
//                   <p className="font-display-serif italic text-lg sm:text-xl text-[#7A2230]">
//                     Your presence and warm blessings are the most precious gift
//                     for us.
//                   </p>
//                   <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#A98A46]">
//                     With Warm Regards · {WEDDING_CONFIG.hostsPrimaryEn}
//                   </p>
//                   <p className="mt-1 text-xs text-[#7A6147]">
//                     {WEDDING_CONFIG.hostsFamilyEn}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ============================================================
//             SECTION 8: DEEP BOTANICAL HERITAGE FOOTER
//            ============================================================ */}
//         <footer
//           className="px-6 py-12 sm:py-14 text-center text-[#CDB98D]"
//           style={{
//             background: "linear-gradient(180deg, #2F3A24 0%, #1E2617 100%)",
//           }}
//         >
//           <div className="mx-auto max-w-xl flex flex-col items-center">
//             <KalashCrest className="w-10 h-10 text-[#E8C67E]" />
//             <p className="mt-3 font-display-serif italic text-3xl font-semibold text-[#F2D591]">
//               {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
//             </p>
//             <p className="mt-2 text-sm sm:text-base text-[#E6CFA0]">
//               With Warm Regards — {WEDDING_CONFIG.hostsPrimaryEn}
//             </p>
//             <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#9E926D]">
//               {WEDDING_CONFIG.weddingDateEn} · {WEDDING_CONFIG.cityEn}
//             </p>
//           </div>
//         </footer>
//       </div>

//       {/* Interactive Invitation Reveal Lightbox */}
//       <InviteRevealModal
//         event={activeEvent}
//         onClose={() => setActiveEvent(null)}
//         onRevealed={handleEventRevealed}
//       />
//     </div>
//   );
// };
import React, { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { Calendar, Clock, MapPin } from "lucide-react";
import {
  CEREMONY_SCHEDULE,
  CeremonyEvent,
  WEDDING_CONFIG,
} from "../data/weddingData";
import {
  BrideCrestIcon,
  GroomCrestIcon,
  KalashCrest,
  LotusDivider,
} from "./MarathiOrnament";
import { CoupleAnimatedReel } from "./CoupleAnimatedReel";
import { CelebrationTimeline } from "./CelebrationTimeline";
import { InviteRevealModal } from "./InviteRevealModal";
import { MuhurthamScratchCard } from "./MuhurthamScratchCard";

interface WeddingInteriorProps {
  doorOpen: boolean;
  onCelebrateBurst: () => void;
}

type TeamChoice = "bride" | "groom" | null;

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function computeCountdown(): CountdownTime {
  const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, passed: false };
}

export const WeddingInterior: React.FC<WeddingInteriorProps> = ({
  doorOpen,
  onCelebrateBurst,
}) => {
  const [activeEvent, setActiveEvent] = useState<CeremonyEvent | null>(null);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [team, setTeam] = useState<TeamChoice>(null);
  const [venueSrcIdx, setVenueSrcIdx] = useState(0);
  const [countdown, setCountdown] = useState<CountdownTime>(() =>
    computeCountdown(),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSelectTeam = (choice: "bride" | "groom") => {
    setTeam(choice);
    onCelebrateBurst();
  };

  const handleEventRevealed = useCallback(
    (key: CeremonyEvent["key"]) => {
      setRevealedKeys((prev) => ({ ...prev, [key]: true }));
      onCelebrateBurst();
    },
    [onCelebrateBurst],
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#FAF4E6] text-[#4A3524]">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header
        className={`sticky top-0 z-30 w-full border-b border-[#E9DCC0]/85 bg-[#FAF4E6]/92 backdrop-blur-md transition-opacity duration-500 ${
          doorOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex w-full items-center justify-between gap-8 px-4 sm:px-8 lg:px-12 py-3">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#welcome"
            className="font-display-serif italic text-xl sm:text-2xl font-semibold tracking-tight text-[#7A2230] whitespace-nowrap shrink-0"
          >
            {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
          </a>

          {/* Zone 2: 4 single-line editorial links */}
          <nav
            aria-label="Wedding sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4633]"
          >
            <a
              href="#couple"
              className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
            >
              Couple
            </a>
            <a
              href="#timeline"
              className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
            >
              Timeline
            </a>
            <a
              href="#invites"
              className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
            >
              Invitations
            </a>
            <a
              href="#venue"
              className="hover:text-[#7A2230] hover:underline underline-offset-4 decoration-[#D3A03E] transition-colors whitespace-nowrap shrink-0"
            >
              Venue
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <a
              href={WEDDING_CONFIG.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A2230] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Venue Map</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Editorial Canvas */}
      <div className="w-full min-h-dvh bg-[#FAF4E6]">
        {/* ============================================================
            SECTION 1: POST-DOOR ANIMATED COUPLE & MANDAP REEL STAGE
           ============================================================ */}
        <CoupleAnimatedReel
          active={doorOpen}
          onScrollDown={() => scrollToSection("couple")}
        />

        {/* ============================================================
            SECTION 2: THE COUPLE MONOGRAPH CARD
           ============================================================ */}
        <section
          id="couple"
          className="relative w-full pt-12 sm:pt-20 pb-6 sm:pb-8 px-4 sm:px-10 lg:px-16 sandal-paper"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="heirloom-frame mx-auto w-full max-w-4xl rounded-xl bg-[#FFFCF3]/92 px-6 py-10 sm:px-14 sm:py-16 text-center shadow-[0_12px_40px_rgba(74,53,36,0.08)]"
          >
            <div className="mx-auto h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#D3A03E] shadow-[0_6px_22px_rgba(169,138,70,0.3)] bg-[#3B0B13]">
              <img
                src={WEDDING_CONFIG.ganeshImage}
                alt="Auspicious Ganesh Emblem"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-5 font-display-serif italic text-base sm:text-lg text-[#9A3340]">
              {WEDDING_CONFIG.blessingEn}
            </p>

            <LotusDivider />

            <p className="font-body-mukta text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A98A46]">
              Two families, two hearts, one beautiful journey
            </p>

            <div className="mt-6 space-y-2">
              <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
                {WEDDING_CONFIG.brideFullEn}
              </div>
              <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
                {WEDDING_CONFIG.brideLineageEn}
              </p>

              <div
                className="flex items-center justify-center gap-4 py-2"
                aria-hidden="true"
              >
                <span className="h-px w-16 bg-[#D3A03E]/70" />
                <span className="font-display-serif italic text-3xl text-[#A98A46]">
                  &amp;
                </span>
                <span className="h-px w-16 bg-[#D3A03E]/70" />
              </div>

              <div className="font-display-serif italic text-5xl sm:text-6xl font-semibold text-[#7A2230] leading-none">
                {WEDDING_CONFIG.groomFullEn}
              </div>
              <p className="mx-auto max-w-md text-xs sm:text-sm text-[#6B5139] leading-relaxed">
                {WEDDING_CONFIG.groomLineageEn}
              </p>
            </div>

            <p className="mx-auto mt-7 max-w-lg font-display-serif italic text-lg sm:text-xl leading-relaxed text-[#5E4633]">
              “{WEDDING_CONFIG.inviteMessageEn}”
            </p>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E9DCC0] border-y border-[#E9DCC0] py-5">
              <div className="py-3 sm:py-0 sm:px-4">
                <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
                  When
                </h3>
                <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
                  {WEDDING_CONFIG.weddingDateShortEn}
                </p>
                <p className="text-xs text-[#8A7355]">
                  Thursday · {WEDDING_CONFIG.tithiEn}
                </p>
              </div>
              <div className="py-3 sm:py-0 sm:px-4">
                <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
                  Muhurtham
                </h3>
                <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524] tabular-nums">
                  {WEDDING_CONFIG.muhurthamEn}
                </p>
                <p className="text-xs text-[#8A7355]">
                  {WEDDING_CONFIG.muhurthamNoteEn}
                </p>
              </div>
              <div className="py-3 sm:py-0 sm:px-4">
                <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#A98A46]">
                  Where
                </h3>
                <p className="mt-1 font-editorial-head text-base sm:text-lg text-[#4A3524]">
                  {WEDDING_CONFIG.venueNameEn}
                </p>
                <p className="text-xs text-[#8A7355]">
                  {WEDDING_CONFIG.venueAddressEn}
                </p>
              </div>
            </div>

            <p className="mt-6 font-display-serif italic text-lg text-[#9A3340] tracking-wide">
              {WEDDING_CONFIG.hashtag}
            </p>
          </motion.div>
        </section>

        {/* ============================================================
            SECTION 3: CELEBRATION TIMELINE WITH SCROLLING LOTUS
           ============================================================ */}
        <CelebrationTimeline onSelectEvent={(ev) => setActiveEvent(ev)} />

        {/* ============================================================
            SECTION 4: ONE BY ONE — INTERACTIVE INVITATION CARDS
           ============================================================ */}
        <section
          id="invites"
          className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 sandal-paper"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="text-center">
              <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
                One by One · Tap Each Card to Explore
              </p>
              <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230] [text-wrap:balance]">
                Our Invitations
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#6D563E]">
                Every celebration hides a tactile keepsake — scratch away henna
                and turmeric, strike the Sangeet dhol, or release golden
                butterflies for the Wedding Muhurtham.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              {CEREMONY_SCHEDULE.map((ev, index) => {
                const isRevealed = Boolean(revealedKeys[ev.key]);
                return (
                  <motion.article
                    key={ev.key}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#D3A03E]/65 bg-[#FFFCF3] shadow-[0_14px_36px_rgba(74,53,36,0.12)]"
                  >
                    {/* Illustrated Artwork Surface */}
                    <button
                      type="button"
                      onClick={() => setActiveEvent(ev)}
                      aria-label={`Open interactive ${ev.nameEn} invitation`}
                      className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFCF3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2230]"
                    >
                      <img
                        src={ev.cardImage}
                        alt={`${ev.nameEn} heirloom wedding card`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      />

                      {/* Clean centered crest inside artwork's safe frame */}
                      {ev.textPosition === "center-arch" ? (
                        <div className="pointer-events-none absolute inset-x-[21%] top-[30%] bottom-[29%] flex flex-col items-center justify-center text-center px-2">
                          <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A3340] font-medium">
                            With Divine Blessings
                          </p>
                          <p className="mt-1 font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#7A2230] leading-tight">
                            {WEDDING_CONFIG.brideEn} &amp;{" "}
                            {WEDDING_CONFIG.groomEn}
                          </p>
                          <p className="mt-1 text-xs sm:text-sm font-medium text-[#5E4633]">
                            {ev.nameEn}
                          </p>
                          <div className="my-2 h-px w-16 bg-[#D3A03E]/70" />
                          <p className="text-[11px] sm:text-xs font-semibold text-[#4A3524]">
                            {ev.fullDateEn}
                          </p>
                          <p className="text-[11px] font-medium text-[#7A2230] tabular-nums">
                            {ev.timeText}
                          </p>
                        </div>
                      ) : (
                        <div className="pointer-events-none absolute inset-x-[21%] bottom-[8.5%] h-[19%] flex flex-col items-center justify-center text-center px-2">
                          <p
                            className={`font-display-serif italic text-xl sm:text-2xl font-semibold leading-tight ${
                              ev.darkSurface
                                ? "text-[#F6DFA8]"
                                : "text-[#7A2230]"
                            }`}
                          >
                            {ev.nameEn}
                          </p>
                          <p
                            className={`mt-0.5 text-xs sm:text-sm font-medium tabular-nums ${
                              ev.darkSurface
                                ? "text-[#FDF7EC]"
                                : "text-[#5E4633]"
                            }`}
                          >
                            {ev.dateNumber} {ev.monthYear} · {ev.timeText}
                          </p>
                        </div>
                      )}

                      {/* Top contrast strip showing interactive reveal action */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1B0C05]/65 to-transparent flex items-start justify-between px-4 pt-3.5">
                        <span className="text-xs font-medium tracking-wider uppercase text-[#FFF8EA] drop-shadow">
                          0{index + 1}. {ev.nameEn}
                        </span>
                        {!isRevealed && (
                          <span className="text-xs font-medium text-[#F6DFA8] drop-shadow">
                            {ev.reveal.actionPrompt} →
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Immediately Visible Function Date, Time & Place Strip */}
                    <div className="flex flex-1 flex-col justify-between border-t border-[#E9DCC0] bg-[#FFFCF3] p-5 sm:p-6">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display-serif text-2xl font-semibold text-[#7A2230]">
                            {ev.nameEn}
                          </h3>
                          <span className="text-xs font-medium text-[#A98A46]">
                            {ev.subtitleEn}
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 text-sm text-[#4A3524]">
                          <div className="flex items-center gap-2.5">
                            <Calendar
                              className="w-4 h-4 text-[#A98A46] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-semibold">
                              {ev.fullDateEn}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Clock
                              className="w-4 h-4 text-[#A98A46] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-medium tabular-nums">
                              {ev.timeText}
                            </span>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin
                              className="w-4 h-4 text-[#9A3340] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="font-medium leading-snug">
                              {ev.venueLine} · {ev.venueSubLine}
                            </span>
                          </div>
                        </div>
                      </div>

                      {!isRevealed && (
                        <div className="mt-5 pt-4 border-t border-[#E9DCC0]/80 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => setActiveEvent(ev)}
                            className="rounded-lg bg-[#7A2230] px-4 py-2 text-xs font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {ev.reveal.actionPrompt}
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="gold-divider mx-8" aria-hidden="true" />

        {/* ============================================================
            SECTION 5: PICK YOUR SIDE — INTERACTIVE TUG-OF-WAR
           ============================================================ */}
        <section
          id="teams"
          className="w-full py-16 sm:py-22 px-5 sm:px-10 lg:px-16 sandal-paper text-center"
        >
          <div className="mx-auto w-full max-w-3xl">
            <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
              A Little Friendly Rivalry
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
              Pick Your Side
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#7A6147]">
              Whose side are you cheering for? Tap to join the celebration!
            </p>

            <div className="mt-9 grid grid-cols-[1fr_52px_1fr] sm:grid-cols-[1fr_110px_1fr] items-stretch gap-2 sm:gap-5">
              {/* Team Bride */}
              <button
                type="button"
                onClick={() => handleSelectTeam("bride")}
                aria-pressed={team === "bride"}
                className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
                  team === "bride"
                    ? "border-[#C9456F] -translate-y-0.5 shadow-[0_12px_28px_rgba(201,69,111,0.22)]"
                    : "border-[#E9DCC0] hover:border-[#C9456F]/60"
                }`}
              >
                <span
                  className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
                  style={{
                    background:
                      "radial-gradient(circle at 38% 32%, #EF7DA6, #C9456F)",
                  }}
                >
                  <BrideCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                </span>
                <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
                  Team Bride
                </span>
                <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#C9456F]">
                  {WEDDING_CONFIG.brideEn}
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#C9456F] h-4">
                  {team === "bride" ? "✓ You are in" : ""}
                </span>
              </button>

              {/* Center Tug-of-War Rope & Sliding Golden Knot */}
              <div
                className="relative flex self-center h-16 items-center justify-center"
                aria-hidden="true"
              >
                <span className="absolute -top-2 font-editorial-head text-xs tracking-widest uppercase text-[#A98A46]">
                  vs
                </span>
                <span
                  className="absolute inset-x-[-6px] top-1/2 h-1 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg, #C79A3F 0 6px, #A87F24 6px 10px)",
                  }}
                />
                <span
                  className="absolute top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md transition-[left] duration-500 ease-[cubic-bezier(0.6,0.02,0.3,1)]"
                  style={{
                    left:
                      team === "bride"
                        ? "22%"
                        : team === "groom"
                          ? "78%"
                          : "50%",
                    background:
                      "radial-gradient(circle at 38% 32%, #FFF9E6, #D3A03E 68%, #9A742B)",
                  }}
                />
              </div>

              {/* Team Groom */}
              <button
                type="button"
                onClick={() => handleSelectTeam("groom")}
                aria-pressed={team === "groom"}
                className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border-2 bg-[#FFFCF3] px-2.5 py-5 sm:px-6 sm:py-7 transition-all duration-200 cursor-pointer ${
                  team === "groom"
                    ? "border-[#A98A46] -translate-y-0.5 shadow-[0_12px_28px_rgba(169,138,70,0.28)]"
                    : "border-[#E9DCC0] hover:border-[#D3A03E]/70"
                }`}
              >
                <span
                  className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full shadow-md"
                  style={{
                    background:
                      "radial-gradient(circle at 38% 32%, #EAB348, #A8761A)",
                  }}
                >
                  <GroomCrestIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                </span>
                <span className="font-editorial-head text-[11px] sm:text-sm tracking-wider uppercase text-[#4A3524]">
                  Team Groom
                </span>
                <span className="font-display-serif italic text-xl sm:text-3xl font-semibold text-[#A98A46]">
                  {WEDDING_CONFIG.groomEn}
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#A98A46] h-4">
                  {team === "groom" ? "✓ You are in" : ""}
                </span>
              </button>
            </div>

            <p
              role="status"
              className={`mt-6 min-h-[28px] font-display-serif italic text-xl transition-opacity duration-300 ${
                team ? "opacity-100" : "opacity-0"
              } ${team === "bride" ? "text-[#C9456F]" : "text-[#8C641C]"}`}
            >
              {team === "bride"
                ? `Welcome to Team ${WEDDING_CONFIG.brideEn}! Keep the Joota Chhupai strategy ready.`
                : team === "groom"
                  ? `Welcome to Team ${WEDDING_CONFIG.groomEn}! Bring your finest energy for the Kolhapur Baraat.`
                  : ""}
            </p>
          </div>
        </section>

        {/* ============================================================
            SECTION 6: SCRATCH-TO-REVEAL MUHURTHAM DATE & COUNTDOWN BAND
           ============================================================ */}
        <section
          aria-label="Countdown to the Muhurtham"
          className="w-full px-4 sm:px-6 py-14 sm:py-18 text-center text-[#F7E8CA]"
          style={{
            background: "linear-gradient(180deg, #7A2230 0%, #57131E 100%)",
          }}
        >
          <div className="mx-auto max-w-2xl">
            <p className="font-body-mukta text-xs tracking-[0.28em] uppercase text-[#E5B85B]">
              Counting Down to the Muhurtham
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-[#EBD2A0]">
              Scratch the golden seal below to reveal the Wedding Date &amp;
              Muhurtham Time
            </p>

            <MuhurthamScratchCard
              countdown={countdown}
              onRevealed={onCelebrateBurst}
            />

            <p className="mt-7 font-display-serif italic text-lg sm:text-xl text-[#F2D8A6]">
              “Two souls, one heart, one beautiful journey.”
            </p>
          </div>
        </section>

        {/* ============================================================
            SECTION 7: THE VENUE & COUPLE PORTRAIT
           ============================================================ */}
        <section
          id="venue"
          className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 sandal-paper"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="text-center">
              <p className="font-body-mukta text-xs tracking-[0.26em] uppercase text-[#A98A46]">
                Celebrate With Us in {WEDDING_CONFIG.cityEn}
              </p>
              <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#7A2230]">
                The Venue &amp; Couple
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Left Column: Royal Venue Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#E9DCC0] bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.08)]">
                <div>
                  <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gradient-to-br from-[#3B0B13] via-[#5E1A26] to-[#261109]">
                    {WEDDING_CONFIG.venueImageSources[venueSrcIdx] ? (
                      <img
                        key={WEDDING_CONFIG.venueImageSources[venueSrcIdx]}
                        src={WEDDING_CONFIG.venueImageSources[venueSrcIdx]}
                        alt={`${WEDDING_CONFIG.venueNameEn}, ${WEDDING_CONFIG.venueAddressEn}`}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={() => setVenueSrcIdx((idx) => idx + 1)}
                        className="h-full w-full object-cover object-[50%_38%]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center text-[#FAF4E6]">
                        <p className="font-display-serif text-2xl">
                          {WEDDING_CONFIG.venueNameEn}
                        </p>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1E0A05]/85 via-[#1E0A05]/30 to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 text-[#FAF4E6]">
                      <p className="text-xs tracking-[0.2em] uppercase text-[#F4D284]">
                        Wedding Celebrations Held At
                      </p>
                      <h3 className="mt-0.5 font-display-serif text-2xl sm:text-3xl font-semibold">
                        {WEDDING_CONFIG.venueNameEn}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#A98A46]">
                        Wedding Venue
                      </p>
                      <p className="mt-0.5 font-display-serif text-xl font-semibold text-[#7A2230]">
                        {WEDDING_CONFIG.venueNameEn}
                      </p>
                      <p className="text-sm text-[#6D563E] mt-0.5">
                        {WEDDING_CONFIG.venueAddressEn}
                      </p>
                    </div>

                    <div className="gold-divider" aria-hidden="true" />

                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#A98A46]">
                        Home Address (Mehendi, Sangeet &amp; Haldi)
                      </p>
                      <p className="text-sm font-medium text-[#4A3524] mt-0.5">
                        {WEDDING_CONFIG.homeAddressEn}
                      </p>
                    </div>

                    <div className="gold-divider" aria-hidden="true" />

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#A98A46]">
                          Wedding Day
                        </p>
                        <p className="mt-0.5 font-medium text-[#4A3524]">
                          {WEDDING_CONFIG.weddingDateEn}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#A98A46]">
                          Muhurtham
                        </p>
                        <p className="mt-0.5 font-medium text-[#4A3524] tabular-nums">
                          {WEDDING_CONFIG.muhurthamEn} (
                          {WEDDING_CONFIG.muhurthamNoteEn})
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-7 sm:px-8">
                  <a
                    href={WEDDING_CONFIG.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7A2230] px-5 py-3 text-sm font-medium text-[#FAF4E6] hover:bg-[#9A3340] transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Get Wedding Venue Directions</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Royal Couple Portrait Card (Original Uncropped Photo) */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#D3A03E]/70 bg-[#FFFCF3] overflow-hidden shadow-[0_10px_30px_rgba(74,53,36,0.1)]">
                <div className="w-full bg-[#FFFCF3]">
                  <img
                    src={WEDDING_CONFIG.couplePhoto}
                    alt={`${WEDDING_CONFIG.brideEn} and ${WEDDING_CONFIG.groomEn} couple portrait`}
                    referrerPolicy="no-referrer"
                    className="block w-full h-auto object-contain"
                  />
                  <div className="border-t border-[#E9DCC0] px-6 pt-5 text-center">
                    <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#7A2230]">
                      {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A98A46]">
                      {WEDDING_CONFIG.weddingDateShortEn} ·{" "}
                      {WEDDING_CONFIG.cityEn}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-7 text-center bg-[#FFFCF3]">
                  <p className="font-display-serif italic text-lg sm:text-xl text-[#7A2230]">
                    Your presence and warm blessings are the most precious gift
                    for us.
                  </p>
                  <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#A98A46]">
                    With Warm Regards · {WEDDING_CONFIG.hostsPrimaryEn}
                  </p>
                  <p className="mt-1 text-xs text-[#7A6147]">
                    {WEDDING_CONFIG.hostsFamilyEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 8: DEEP BOTANICAL HERITAGE FOOTER
           ============================================================ */}
        <footer
          className="w-full px-6 py-12 sm:py-14 text-center text-[#CDB98D]"
          style={{
            background: "linear-gradient(180deg, #2F3A24 0%, #1E2617 100%)",
          }}
        >
          <div className="mx-auto max-w-xl flex flex-col items-center">
            <KalashCrest className="w-10 h-10 text-[#E8C67E]" />
            <p className="mt-3 font-display-serif italic text-3xl font-semibold text-[#F2D591]">
              {WEDDING_CONFIG.brideEn} &amp; {WEDDING_CONFIG.groomEn}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#E6CFA0]">
              With Warm Regards — {WEDDING_CONFIG.hostsPrimaryEn}
            </p>
            <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#9E926D]">
              {WEDDING_CONFIG.weddingDateEn} · {WEDDING_CONFIG.cityEn}
            </p>
          </div>
        </footer>
      </div>

      {/* Interactive Invitation Reveal Lightbox */}
      <InviteRevealModal
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
        onRevealed={handleEventRevealed}
      />
    </div>
  );
};
