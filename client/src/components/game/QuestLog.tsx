import React from 'react';
import { useGameStore } from '@/lib/game-engine';
import { Scroll, CheckCircle, Circle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function QuestLog() {
  const quests = useGameStore((state) => state.quests);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="bg-amber-900/80 hover:bg-amber-800 text-amber-100 border border-amber-500/50 px-3 py-2 rounded-lg font-cute transition-colors flex items-center gap-2">
          <Scroll className="w-4 h-4" />
          <span>Journal</span>
        </button>
      </DialogTrigger>
      <DialogContent className="bg-[#2a2420] border-amber-900/50 text-amber-50 font-elegant max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display text-amber-500 text-center">Threads of Destiny</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          {quests.map(quest => (
            <div key={quest.id} className={`p-4 rounded border ${quest.status === 'completed' ? 'border-green-800 bg-green-900/20 opacity-60' : 'border-amber-800 bg-black/20'}`}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{quest.title}</h3>
                {quest.status === 'completed' ? <CheckCircle className="text-green-500 w-5 h-5" /> : <Circle className="text-amber-500 w-5 h-5" />}
              </div>
              <p className="text-amber-200/80 text-sm leading-relaxed">{quest.description}</p>
              <div className="mt-2 text-xs uppercase tracking-widest text-amber-500/50 font-sans">{quest.type} Quest</div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
