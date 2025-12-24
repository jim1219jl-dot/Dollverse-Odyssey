import React from 'react';
import { useGameStore } from '@/lib/game-engine';
import { motion } from 'framer-motion';

export default function StartMenu() {
  const startNewGame = useGameStore((state) => state.startNewGame);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center w-full h-full text-center gap-8"
    >
      <div className="space-y-4">
        <h1 className="text-7xl md:text-9xl font-display text-primary drop-shadow-[0_0_15px_rgba(255,20,147,0.5)] animate-pulse">
          Dollverse
        </h1>
        <h2 className="text-2xl md:text-3xl font-elegant text-muted-foreground italic tracking-widest">
          Threads of Fate
        </h2>
      </div>

      <div className="flex flex-col gap-4 mt-8">
        <button 
          onClick={startNewGame}
          className="group relative px-8 py-3 bg-card border border-primary/30 hover:border-primary text-xl font-cute rounded-full transition-all hover:scale-105 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(255,20,147,0.3)]"
        >
          <span className="relative z-10 group-hover:text-primary transition-colors">Stitch A New Story</span>
        </button>
        
        <button 
          className="px-8 py-3 bg-transparent text-muted-foreground font-cute hover:text-foreground transition-colors opacity-50 cursor-not-allowed"
          disabled
        >
          Continue Thread (Locked)
        </button>
      </div>

      <div className="absolute bottom-8 text-xs text-muted-foreground font-mono opacity-50">
        Pre-Alpha Prototype v0.1
      </div>
    </motion.div>
  );
}
