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
          Fairytale Dollverse
        </h1>
        <h2 className="text-2xl md:text-3xl font-elegant text-muted-foreground italic tracking-widest">
          Threads of Fate
        </h2>
      </div>

      <div className="flex flex-col gap-6 mt-8 w-full max-w-4xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-black/40 border border-amber-700/30 p-4 rounded-xl text-center backdrop-blur-sm">
            <div className="text-4xl mb-2">🧸</div>
            <h3 className="font-cute text-amber-500 font-bold">Stitch</h3>
            <p className="text-xs text-muted-foreground italic">Patchwork Tank</p>
            <p className="text-[10px] text-amber-200/60 mt-2">A sturdy guardian made of old scraps. Protects others with heavy stuffing.</p>
          </div>
          <div className="bg-black/40 border border-slate-400/30 p-4 rounded-xl text-center backdrop-blur-sm">
            <div className="text-4xl mb-2">🎭</div>
            <h3 className="font-cute text-slate-300 font-bold">Lady Crackle</h3>
            <p className="text-xs text-muted-foreground italic">Glass Cannon</p>
            <p className="text-[10px] text-slate-200/60 mt-2">Beautiful but fragile porcelain. Her screams shatter the silence.</p>
          </div>
          <div className="bg-black/40 border border-red-700/30 p-4 rounded-xl text-center backdrop-blur-sm">
            <div className="text-4xl mb-2">🧶</div>
            <h3 className="font-cute text-red-500 font-bold">Buttons</h3>
            <p className="text-xs text-muted-foreground italic">Rogue</p>
            <p className="text-[10px] text-red-200/60 mt-2">Quick and nimble rag doll. Uses magic thread to tangle her enemies.</p>
          </div>
        </div>

        <button 
          onClick={startNewGame}
          className="group relative px-8 py-3 bg-card border border-primary/30 hover:border-primary text-xl font-cute rounded-full transition-all hover:scale-105 hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(255,20,147,0.3)]"
        >
          <span className="relative z-10 group-hover:text-primary transition-colors">Start Game</span>
        </button>

        <div className="flex gap-4 justify-center">
          <button 
            className="px-6 py-2 bg-transparent text-muted-foreground font-cute border border-white/10 rounded-full hover:text-white transition-colors cursor-not-allowed opacity-50 text-sm"
            disabled
          >
            Continue
          </button>
          <button 
            className="px-6 py-2 bg-transparent text-muted-foreground font-cute border border-white/10 rounded-full hover:text-white transition-colors cursor-not-allowed opacity-50 text-sm"
            disabled
          >
            Lore
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 text-xs text-muted-foreground font-mono opacity-50">
        Pre-Alpha Prototype v0.1
      </div>
    </motion.div>
  );
}
