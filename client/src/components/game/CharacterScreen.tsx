import React from 'react';
import { useGameStore } from '@/lib/game-engine';
import { SKILLS } from '@/lib/game-data';

export default function CharacterScreen() {
  const party = useGameStore((state) => state.party);
  const setView = useGameStore((state) => state.setView);

  return (
    <div className="w-full h-full bg-slate-900/90 text-white p-8 overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-display text-primary">Doll Collection</h2>
        <div className="flex gap-4">
          <button 
            onClick={() => setView('dressup')} 
            className="bg-primary/20 hover:bg-primary/40 text-primary-foreground border border-primary/50 px-4 py-2 rounded-lg font-cute transition-colors"
          >
            Dress Up
          </button>
          <button onClick={() => setView('map')} className="text-muted-foreground hover:text-white">Close</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {party.map(doll => (
          <div key={doll.id} className="bg-card border border-border p-6 rounded-xl flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 ${doll.color} rounded-full flex items-center justify-center text-3xl border-2 border-white/20 relative`}>
                {doll.portrait}
                {/* Visual Overlays for Dress-Up choices in Collection */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xl pointer-events-none">
                  {doll.hat !== 'None' && doll.hat?.split(' ')[0]}
                </div>
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 text-xl pointer-events-none">
                  {doll.accessory !== 'None' && doll.accessory?.split(' ')[0]}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-cute font-bold">{doll.name}</h3>
                <p className="text-xs text-muted-foreground">{doll.class} - Lvl {doll.level}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm font-mono mt-2">
              <div className="flex justify-between"><span>HP</span> <span>{doll.hp}/{doll.maxHp}</span></div>
              <div className="flex justify-between"><span>SP</span> <span>{doll.sp}/{doll.maxSp}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>EXP</span> <span>{doll.currentExp}/{doll.expToNext}</span></div>
              <div className="h-1 bg-white/10 rounded overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: `${(doll.currentExp / doll.expToNext) * 100}%` }} />
              </div>
            </div>
            
            <div className="mt-4">
               <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Skills</h4>
               <div className="flex flex-wrap gap-2">
                 {doll.skills.map(sid => (
                   <span key={sid} className="px-2 py-1 bg-white/5 rounded text-xs border border-white/10" title={SKILLS[sid].description}>
                     {SKILLS[sid].name}
                   </span>
                 ))}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
