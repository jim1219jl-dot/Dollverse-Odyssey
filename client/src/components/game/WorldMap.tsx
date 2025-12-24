import React from 'react';
import { RealmId, useGameStore } from '@/lib/game-engine';
import { motion } from 'framer-motion';
import { REALM_DATA } from '@/lib/game-data';
import { MapPin, Skull, Heart, Home } from 'lucide-react';

export default function WorldMap() {
  const setCurrentRealm = useGameStore((state) => state.setCurrentRealm);
  const setView = useGameStore((state) => state.setView);
  const generateWorld = useGameStore((state) => state.generateWorld);

  const handleTravel = (realm: RealmId) => {
    setCurrentRealm(realm);
    generateWorld(realm);
    setView('exploration');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex flex-col p-8 relative"
    >
      <h2 className="text-4xl font-display text-center mb-12 text-white drop-shadow-md">
        Select a Realm to Visit
      </h2>

      <div className="flex flex-1 items-center justify-center gap-8 md:gap-16 flex-wrap">
        {/* Hub Node */}
        <RealmNode 
          id="hub"
          icon={<Home className="w-8 h-8" />}
          label="The Attic"
          color="bg-amber-600"
          onClick={() => handleTravel('hub')}
        />

        {/* Connector Lines (Visual Only) */}
        <div className="hidden md:block w-16 h-1 bg-white/20 rounded-full" />

        {/* Cute Node */}
        <RealmNode 
          id="cute"
          icon={<Heart className="w-8 h-8" />}
          label="Cotton Clouds"
          color="bg-pink-500"
          onClick={() => handleTravel('cute')}
        />

        {/* Connector Lines */}
        <div className="hidden md:block w-16 h-1 bg-white/20 rounded-full" />

        {/* Horror Node */}
        <RealmNode 
          id="horror"
          icon={<Skull className="w-8 h-8" />}
          label="Shadow Nursery"
          color="bg-purple-700"
          onClick={() => handleTravel('horror')}
        />
      </div>

      {/* Realm Info Panel (Static for now, could be dynamic on hover) */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-muted-foreground font-elegant text-lg">
          "Each realm holds fragments of memory. Tread carefully."
        </p>
      </div>
    </motion.div>
  );
}

function RealmNode({ id, icon, label, color, onClick }: { id: string, icon: React.ReactNode, label: string, color: string, onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative group w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/30 ${color} flex flex-col items-center justify-center shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all`}
    >
      <div className="text-white drop-shadow-md group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="absolute -bottom-10 bg-black/80 text-white px-3 py-1 rounded-md text-sm font-cute whitespace-nowrap border border-white/20">
        {label}
      </div>
    </motion.button>
  );
}
