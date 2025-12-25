import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/lib/game-engine';
import { motion } from 'framer-motion';

const INTRO_LINES = [
  "In a world of porcelain dreams and velvet nightmares...",
  "The Fairytale Dollverse was once a place of perfect play.",
  "But the Great Forgetting left it fractured.",
  "Realms of sugar-sweet lies and shadow-filled nurseries drift apart.",
  "You are the memory-bearers, dolls with scars and secrets.",
  "Stitch your destiny. Reclaim the fractured heart.",
  "Wake up. Your fairytale is just beginning."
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
