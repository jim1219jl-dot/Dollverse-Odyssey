import React, { useState } from 'react';
import { useGameStore } from '@/lib/game-engine';
import { REALM_DATA, ENEMIES } from '@/lib/game-data';
import { motion } from 'framer-motion';
import { Sword, Search, Sparkles } from 'lucide-react';

export default function Exploration() {
  const currentRealm = useGameStore((state) => state.currentRealm);
  const startBattle = useGameStore((state) => state.startBattle);
  const addExp = useGameStore((state) => state.addExp); // For "finding" things
  const realmData = REALM_DATA[currentRealm];
  const [log, setLog] = useState<string[]>(["You entered the area."]);

  const addToLog = (msg: string) => setLog(prev => [msg, ...prev].slice(0, 5));

  const handleExplore = () => {
    const roll = Math.random();
    if (roll > 0.6) {
      // Encounter
      addToLog("Something approaches!");
      const enemyIds = realmData.enemies;
      // Pick random enemies
      const encounterEnemies = Array(Math.ceil(Math.random() * 2)).fill(null).map(() => {
         const id = enemyIds[Math.floor(Math.random() * enemyIds.length)];
         return { ...ENEMIES[id], id: `${id}_${Math.random().toString(36).substr(2, 5)}` };
      });
      
      // Delay slightly for effect then start battle
      setTimeout(() => startBattle(encounterEnemies), 1000);
    } else if (roll > 0.3) {
      // Item/Resource
      addToLog("You found some loose stuffing! +10 EXP");
      addExp(10);
    } else {
      // Flavor text
      const flavor = [
        "The air smells dusty.",
        "Did something just move?",
        "It's quiet. Too quiet.",
        "You hear a faint lullaby."
      ];
      addToLog(flavor[Math.floor(Math.random() * flavor.length)]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col md:flex-row p-4 gap-4"
    >
      {/* Left: Visual/Context */}
      <div className="flex-1 bg-black/50 rounded-xl border border-white/10 p-6 flex flex-col justify-between backdrop-blur-sm">
        <div>
          <h2 className={`text-4xl font-display mb-2 ${realmData.textColor} drop-shadow-md`}>{realmData.name}</h2>
          <p className="text-lg font-elegant text-white/80 italic">{realmData.description}</p>
        </div>

        <div className="mt-8 space-y-2">
           {log.map((line, i) => (
             <motion.p 
               key={i} 
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1 - (i * 0.15), x: 0 }}
               className="text-white font-mono text-sm border-l-2 border-primary pl-2"
             >
               {line}
             </motion.p>
           ))}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="w-full md:w-64 flex flex-col gap-4 justify-center">
        {currentRealm !== 'hub' ? (
          <>
            <ActionButton 
              icon={<Search />} 
              label="Explore Area" 
              color="bg-blue-600" 
              onClick={handleExplore} 
            />
            <ActionButton 
              icon={<Sword />} 
              label="Hunt Enemies" 
              color="bg-red-600" 
              onClick={() => {
                 const enemyIds = realmData.enemies;
                 const encounterEnemies = [{ ...ENEMIES[enemyIds[0]], id: 'forced_enemy' }];
                 startBattle(encounterEnemies);
              }} 
            />
          </>
        ) : (
          <div className="bg-black/40 p-4 rounded text-center text-amber-200">
            <Sparkles className="mx-auto mb-2" />
            <p>You are safe here. Use the Map to explore other realms.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ActionButton({ icon, label, color, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`${color} hover:brightness-110 active:scale-95 text-white p-4 rounded-xl flex items-center gap-4 shadow-lg border border-white/20 transition-all group`}
    >
      <div className="p-2 bg-black/20 rounded-full group-hover:rotate-12 transition-transform">{icon}</div>
      <span className="font-cute text-xl font-bold">{label}</span>
    </button>
  );
}
