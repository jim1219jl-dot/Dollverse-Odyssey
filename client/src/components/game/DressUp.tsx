import React, { useState } from 'react';
import { useGameStore, Doll } from '@/lib/game-engine';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const HATS = ['None', '🎩 Top Hat', '🎀 Ribbon', '👑 Crown', '🤠 Cowboy Hat', '🎓 Grad Cap'];
const ACCESSORIES = ['None', '👓 Glasses', '🧣 Scarf', '🗡️ Tiny Sword', '🪄 Wand', '🧸 Teddy'];
const OUTFITS = ['None', '🧥 Trench', '👗 Dress', '👕 Shirt', '🥋 Gi', '🧥 Cape'];

export default function DressUp() {
  const party = useGameStore((state) => state.party);
  const setView = useGameStore((state) => state.setView);
  const customizeDoll = useGameStore((state) => state.customizeDoll);
  
  const [selectedDollId, setSelectedDollId] = useState(party[0]?.id);
  const selectedDoll = party.find(d => d.id === selectedDollId);

  if (!selectedDoll) return null;

  return (
    <div className="w-full h-full bg-slate-900/95 text-white p-8 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-display text-primary">Doll Dress-Up</h2>
        <button onClick={() => setView('character')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 flex gap-8 min-h-0">
        {/* Left: Doll Selection & Preview */}
        <div className="w-1/3 flex flex-col gap-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {party.map(doll => (
              <button
                key={doll.id}
                onClick={() => setSelectedDollId(doll.id)}
                className={`p-2 rounded-lg border-2 transition-all ${selectedDollId === doll.id ? 'border-primary bg-primary/20' : 'border-white/10 hover:border-white/30'}`}
              >
                <span className="text-2xl">{doll.portrait}</span>
              </button>
            ))}
          </div>

          <div className="flex-1 bg-black/40 rounded-2xl border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
             {/* Character Visual Representation */}
             <div className="text-9xl mb-4 relative z-10">
               {selectedDoll.portrait}
               {/* Overlay items if we had actual sprite assets, using text/emojis for now */}
               <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl pointer-events-none">
                 {selectedDoll.hat !== 'None' && selectedDoll.hat?.split(' ')[0]}
               </div>
               <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-4xl pointer-events-none">
                 {selectedDoll.accessory !== 'None' && selectedDoll.accessory?.split(' ')[0]}
               </div>
               <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-4xl pointer-events-none">
                 {selectedDoll.outfit !== 'None' && selectedDoll.outfit?.split(' ')[0]}
               </div>
             </div>
             
             <div className="text-center">
               <h3 className="text-2xl font-cute font-bold">{selectedDoll.name}</h3>
               <p className="text-muted-foreground italic">"{selectedDoll.class}"</p>
             </div>
          </div>
        </div>

        {/* Right: Customization Options */}
        <div className="flex-1 bg-black/40 rounded-2xl border border-white/10 p-6 overflow-y-auto space-y-8">
          <section>
            <h4 className="text-sm uppercase tracking-widest text-primary mb-4">Headwear</h4>
            <div className="grid grid-cols-3 gap-2">
              {HATS.map(hat => (
                <button
                  key={hat}
                  onClick={() => customizeDoll(selectedDoll.id, { hat })}
                  className={`p-3 rounded-xl border text-sm font-cute transition-all ${selectedDoll.hat === hat ? 'border-primary bg-primary/20 text-white' : 'border-white/5 bg-white/5 text-muted-foreground hover:bg-white/10'}`}
                >
                  {hat}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-sm uppercase tracking-widest text-accent mb-4">Accessories</h4>
            <div className="grid grid-cols-3 gap-2">
              {ACCESSORIES.map(acc => (
                <button
                  key={acc}
                  onClick={() => customizeDoll(selectedDoll.id, { accessory: acc })}
                  className={`p-3 rounded-xl border text-sm font-cute transition-all ${selectedDoll.accessory === acc ? 'border-accent bg-accent/20 text-white' : 'border-white/5 bg-white/5 text-muted-foreground hover:bg-white/10'}`}
                >
                  {acc}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-sm uppercase tracking-widest text-secondary mb-4">Outfits</h4>
            <div className="grid grid-cols-3 gap-2">
              {OUTFITS.map(outfit => (
                <button
                  key={outfit}
                  onClick={() => customizeDoll(selectedDoll.id, { outfit })}
                  className={`p-3 rounded-xl border text-sm font-cute transition-all ${selectedDoll.outfit === outfit ? 'border-secondary bg-secondary/20 text-white' : 'border-white/5 bg-white/5 text-muted-foreground hover:bg-white/10'}`}
                >
                  {outfit}
                </button>
              ))}
            </div>
          </section>

          <div className="pt-4">
            <button 
              onClick={() => setView('character')}
              className="w-full py-4 bg-primary text-primary-foreground font-display text-2xl rounded-xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-6 h-6" />
              Lookin' Spiffy!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
