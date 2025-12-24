import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/lib/game-engine';
import { motion } from 'framer-motion';

const INTRO_LINES = [
  "They say we were loved once...",
  "Held tight in warm arms, whispered to in the dark.",
  "But the children grew up. The attic door closed.",
  "Now, the dust has settled, and something else has woken up.",
  "Something... hungry.",
  "Wake up, little ones. We have work to do."
];

export default function Intro() {
  const setView = useGameStore((state) => state.setView);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (index < INTRO_LINES.length - 1) {
        setIndex(prev => prev + 1);
      } else {
        // Wait a bit on the last line then go to map
        setTimeout(() => setView('map'), 3000);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [index, setView]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-black text-center px-8 cursor-pointer" onClick={() => setView('map')}>
      <motion.p
        key={index}
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="text-2xl md:text-4xl font-elegant text-white/90 leading-relaxed max-w-3xl"
      >
        "{INTRO_LINES[index]}"
      </motion.p>
      
      <div className="absolute bottom-10 text-white/30 text-sm animate-pulse">
        Click to skip...
      </div>
    </div>
  );
}
