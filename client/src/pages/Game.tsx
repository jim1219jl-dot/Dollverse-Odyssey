import React, { useEffect } from 'react';
import { useGameStore } from '@/lib/game-engine';
import { motion, AnimatePresence } from 'framer-motion';

// Component Imports
import StartMenu from '@/components/game/StartMenu';
import Intro from '@/components/game/Intro';
import WorldMap from '@/components/game/WorldMap';
import GridExploration from '@/components/game/GridExploration';
import Battle from '@/components/game/Battle';
import CharacterScreen from '@/components/game/CharacterScreen';
import DressUp from '@/components/game/DressUp';
import QuestLog from '@/components/game/QuestLog';

// Assets
import titleBg from '@assets/generated_images/creepy_cute_dollhouse_attic_title_screen.png';
import cuteBg from '@assets/generated_images/cotton_candy_clouds_realm_landscape.png';
import horrorBg from '@assets/generated_images/dark_twisted_nursery_realm_landscape.png';

export default function Game() {
  const view = useGameStore((state) => state.view);
  const currentRealm = useGameStore((state) => state.currentRealm);

  // Background Selection Logic
  let bgImage = titleBg;
  if (view === 'start' || view === 'intro' || currentRealm === 'hub') bgImage = titleBg;
  else if (currentRealm === 'cute') bgImage = cuteBg;
  else if (currentRealm === 'horror') bgImage = horrorBg;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background text-foreground font-body select-none">
      {/* Dynamic Background */}
      <motion.div 
        key={bgImage}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center transition-all duration-1000 brightness-50 contrast-125"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        {/* Overlay Texture/Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
        <div className="w-full max-w-6xl h-full max-h-[90vh] border-4 border-double border-white/20 rounded-xl bg-black/40 backdrop-blur-md shadow-2xl overflow-hidden flex flex-col relative">
          
          <AnimatePresence mode="wait">
            {view === 'start' && <StartMenu key="start" />}
            {view === 'intro' && <Intro key="intro" />}
            {view === 'map' && <WorldMap key="map" />}
            {view === 'exploration' && <GridExploration key="explore" />}
            {view === 'battle' && <Battle key="battle" />}
            {view === 'character' && <CharacterScreen key="char" />}
            {view === 'dressup' && <DressUp key="dressup" />}
          </AnimatePresence>

          {/* Persistent UI Overlays (only visible in game) */}
          {view !== 'start' && view !== 'intro' && view !== 'battle' && (
            <div className="absolute top-4 right-4 flex gap-2">
              <QuestLog />
              <button 
                onClick={() => useGameStore.getState().setView('character')}
                className="bg-primary/20 hover:bg-primary/40 text-primary-foreground border border-primary/50 px-4 py-2 rounded-lg font-cute transition-colors"
              >
                Dolls
              </button>
               <button 
                onClick={() => useGameStore.getState().setView('map')}
                className="bg-secondary/20 hover:bg-secondary/40 text-secondary-foreground border border-secondary/50 px-4 py-2 rounded-lg font-cute transition-colors"
              >
                Map
              </button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
