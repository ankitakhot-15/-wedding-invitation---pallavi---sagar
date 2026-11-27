import { useCallback, useEffect, useRef, useState } from 'react';
import { DoorEntrance } from './components/DoorEntrance';
import { PetalCanvas } from './components/PetalCanvas';
import { WeddingInterior } from './components/WeddingInterior';

const WEDDING_MUSIC_SRC = '/assets/aistudio/Inkem_Inkem_Inkem_Kaavaale-320kbps_71e9d335.m4a';

export default function App() {
  const [doorOpen, setDoorOpen] = useState(false);
  const [doorOpening, setDoorOpening] = useState(false);
  const [petalBurstKey, setPetalBurstKey] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicStartedRef = useRef(false);

  const handleStartOpening = () => {
    setDoorOpening(true);
    setPetalBurstKey((k) => k + 1);

    const audio = audioRef.current;
    if (audio && !musicStartedRef.current) {
      musicStartedRef.current = true;
      audio.volume = 0.75;
      void audio.play().catch(() => {
        musicStartedRef.current = false;
      });
    }
  };

  const handleOpenComplete = () => {
    setDoorOpen(true);
  };

  const handleCelebrateBurst = useCallback(() => {
    setPetalBurstKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio || !musicStartedRef.current) return;
      if (document.hidden) {
        audio.pause();
      } else {
        void audio.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#190E06] text-[#4A3524] overflow-x-clip">
      {/* Hidden looping background wedding music started on door open */}
      <audio
        ref={audioRef}
        src={WEDDING_MUSIC_SRC}
        loop
        preload="auto"
        aria-hidden="true"
      />

      {/* 3D Carved Palace Door Entrance */}
      <DoorEntrance
        isOpen={doorOpen}
        onStartOpening={handleStartOpening}
        onOpenComplete={handleOpenComplete}
      />

      {/* Ambient rose & marigold petals */}
      <PetalCanvas burstKey={petalBurstKey} active={doorOpening || doorOpen} />

      {/* Main Wedding Invitation Experience */}
      <main>
        <WeddingInterior
          doorOpen={doorOpening || doorOpen}
          onCelebrateBurst={handleCelebrateBurst}
        />
      </main>
    </div>
  );
}
