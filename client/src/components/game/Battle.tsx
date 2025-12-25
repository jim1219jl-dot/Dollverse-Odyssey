import React, { useState, useEffect } from 'react';
import { useGameStore, Doll, Enemy } from '@/lib/game-engine';
import { SKILLS } from '@/lib/game-data';
import { motion, AnimatePresence } from 'framer-motion';
import { Sword, Shield, Zap, Skull } from 'lucide-react';

export default function Battle() {
  const battleState = useGameStore((state) => state.activeBattle);
  const party = useGameStore((state) => state.party);
  const endBattle = useGameStore((state) => state.endBattle);
  const addExp = useGameStore((state) => state.addExp);
  
  // Local battle state (hp tracked separately from global state during battle for simplicity, or sync it?)
  // For this prototype, we'll mutate the Zustand store actions directly to keep it simple, 
  // but complex RPGs usually have a temporary battle state copy.
  // We'll trust the store for now but we need to track CURRENT turn order.
  
  const [currentTurnActor, setCurrentTurnActor] = useState<string | null>(null); // ID of who is acting
  const [battleLog, setBattleLog] = useState<string[]>(["Battle Start!"]);
  const [enemyState, setEnemyState] = useState<Enemy[]>(battleState?.enemies || []);
  const [partyState, setPartyState] = useState<Doll[]>(party);
  
  // Initialize Turn
  useEffect(() => {
    if (!battleState) return;
    // Simple turn logic: Player -> Enemy (Phase based)
    // Actually let's do: Round Start -> Select Actions -> Execute Player -> Execute Enemy
    // For this prototype: Player clicks action -> Immediate effect -> Enemy reacts after delay
  }, []);

  const addToLog = (msg: string) => setBattleLog(prev => [msg, ...prev].slice(0, 4));

  const handlePlayerAction = (skillId: string, source: Doll, targetId: string) => {
    const skill = SKILLS[skillId];
    
    // 1. Player Action Animation/Effect
    let damage = 0;
    
    if (skill.type === 'physical' || skill.type === 'magical') {
       const target = enemyState.find(e => e.id === targetId);
       if (!target) return;
       
       damage = Math.floor((source.atk * skill.power) - (target.def * 0.2));
       if (damage < 1) damage = 1;
       
       addToLog(`${source.name} used ${skill.name} on ${target.name} for ${damage} dmg!`);
       
       // Update Enemy HP
       setEnemyState(prev => prev.map(e => {
         if (e.id === targetId) return { ...e, hp: Math.max(0, e.hp - damage) };
         return e;
       }));
    } else if (skill.type === 'heal') {
       const heal = Math.floor(source.atk * skill.power);
       setPartyState(prev => prev.map(p => {
         if (p.id === targetId) return { ...p, hp: Math.min(p.maxHp, p.hp + heal) };
         return p;
       }));
       addToLog(`${source.name} healed ${targetId === source.id ? 'themselves' : 'ally'} for ${heal} HP!`);
    }

    // Check Win Condition
    const aliveEnemies = enemyState.filter(e => e.hp > 0 && (e.id !== targetId || (e.hp - damage > 0)));
    if (aliveEnemies.length === 0) {
      setTimeout(() => {
        alert("Victory! +50 EXP");
        addExp(50);
        endBattle();
      }, 1000);
      return;
    }

    // 2. Enemy Turn Logic (Simplified: All enemies attack random party member)
    setTimeout(() => {
      enemyTurn(aliveEnemies);
    }, 1000);
  };
  
  const enemyTurn = (activeEnemies: Enemy[]) => {
    let newPartyState = [...partyState];
    let logUpdates: string[] = [];

    activeEnemies.forEach(enemy => {
      if (enemy.hp <= 0) return;
      
      const targetIndex = Math.floor(Math.random() * newPartyState.length);
      const target = newPartyState[targetIndex];
      
      if (target.hp <= 0) return; // Skip dead target
      
      const dmg = Math.max(1, Math.floor(enemy.atk - (target.def * 0.5)));
      newPartyState[targetIndex] = { ...target, hp: Math.max(0, target.hp - dmg) };
      
      logUpdates.push(`${enemy.name} attacked ${target.name} for ${dmg} dmg!`);
    });

    setPartyState(newPartyState);
    logUpdates.forEach(l => addToLog(l));

    // Check Loss
    if (newPartyState.every(p => p.hp <= 0)) {
      alert("Defeat... The dolls are broken.");
      endBattle();
    }
  };

  if (!battleState) return null;

  return (
    <div className="w-full h-full flex flex-col relative bg-black/60">
      
      {/* Battlefield */}
      <div className="flex-1 flex justify-between items-center px-8 md:px-20 relative">
        
        {/* Party (Left) */}
        <div className="flex flex-col gap-8">
          {partyState.map((doll, idx) => (
            <motion.div 
              key={doll.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative ${doll.hp <= 0 ? 'grayscale opacity-50' : ''}`}
            >
              <div className={`w-24 h-24 ${doll.color} rounded-full border-4 border-white shadow-xl flex items-center justify-center text-4xl relative z-10`}>
                {doll.portrait}
                {/* Visual Overlays for Dress-Up choices in Battle */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-3xl pointer-events-none">
                  {doll.hat !== 'None' && doll.hat?.split(' ')[0]}
                </div>
                <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-3xl pointer-events-none">
                  {doll.accessory !== 'None' && doll.accessory?.split(' ')[0]}
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-3xl pointer-events-none">
                  {doll.outfit !== 'None' && doll.outfit?.split(' ')[0]}
                </div>
              </div>
              {/* Stats Bar */}
              <div className="absolute -bottom-8 left-0 w-32 bg-black/80 p-2 rounded border border-white/20 text-xs text-white">
                <div className="font-bold mb-1">{doll.name}</div>
                <div className="w-full h-1 bg-gray-700 rounded overflow-hidden mb-1">
                  <div className="h-full bg-green-500 transition-all" style={{ width: `${(doll.hp / doll.maxHp) * 100}%` }} />
                </div>
                <div className="w-full h-1 bg-gray-700 rounded overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all" style={{ width: `${(doll.sp / doll.maxSp) * 100}%` }} />
                </div>
              </div>
              
              {/* Action Menu (Visible if alive and turn) - Simplified: Always visible for prototype */}
              {doll.hp > 0 && (
                <div className="absolute left-28 top-0 flex gap-2">
                  {doll.skills.map(skillId => (
                    <button
                      key={skillId}
                      onClick={() => {
                        const target = SKILLS[skillId].target === 'single_enemy' ? enemyState.find(e => e.hp > 0)?.id : doll.id;
                        if (target) handlePlayerAction(skillId, doll, target);
                      }}
                      className="bg-card text-card-foreground p-2 rounded hover:bg-primary hover:text-white transition text-xs border border-white/10"
                      title={SKILLS[skillId].description}
                    >
                      {SKILLS[skillId].name}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Enemies (Right) */}
        <div className="flex flex-col gap-8">
          {enemyState.map((enemy, idx) => (
             <motion.div 
               key={enemy.id}
               initial={{ x: 50, opacity: 0 }}
               animate={{ x: 0, opacity: enemy.hp > 0 ? 1 : 0 }}
               className="relative group cursor-crosshair"
             >
                <div className="w-32 h-32 bg-red-900/20 rounded-lg flex items-center justify-center text-6xl drop-shadow-[0_0_10px_rgba(255,0,0,0.5)] animate-bounce-slow">
                  {enemy.sprite}
                </div>
                {/* Enemy Intent/HP */}
                <div className="absolute -top-6 left-0 right-0 text-center">
                  <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {enemy.hp} / {enemy.maxHp}
                  </span>
                </div>
                <div className="absolute -bottom-6 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-red-400 text-xs font-mono">Intent: Attack</span>
                </div>
             </motion.div>
          ))}
        </div>
      </div>

      {/* Battle Log */}
      <div className="h-32 bg-[#2a2420] border-t-4 border-double border-amber-900/50 p-4 overflow-hidden font-elegant text-sm text-amber-100 italic">
        {battleLog.map((line, i) => (
          <div key={i} className="mb-1">{`— ${line}`}</div>
        ))}
      </div>
    </div>
  );
}
