import { create } from 'zustand';

export type RealmId = 'cute' | 'horror' | 'hub';

export interface Item {
  id: string;
  name: string;
  description: string;
  type: 'consumable' | 'key';
  effect?: (target: any) => void;
}

export interface Skill {
  id: string;
  name: string;
  cost: number;
  description: string;
  target: 'single_enemy' | 'all_enemies' | 'single_ally' | 'all_allies' | 'self';
  cooldown: number;
  power: number; // multiplier
  type: 'physical' | 'magical' | 'heal' | 'buff' | 'debuff';
}

export interface Doll {
  id: string;
  name: string;
  class: string;
  level: number;
  currentExp: number;
  expToNext: number;
  hp: number;
  maxHp: number;
  sp: number;
  maxSp: number;
  atk: number;
  def: number;
  spd: number;
  skills: string[]; // Skill IDs
  portrait: string; // URL or CSS class
  color: string;
}

export interface Enemy {
  id: string;
  name: string;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  spd: number;
  skills: string[];
  expReward: number;
  sprite: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'not_started';
  type: 'main' | 'side';
}

export type ViewState = 'start' | 'intro' | 'map' | 'exploration' | 'battle' | 'character' | 'gameover';

interface GameState {
  view: ViewState;
  setView: (view: ViewState) => void;
  
  party: Doll[];
  inventory: Item[];
  quests: Quest[];
  
  currentRealm: RealmId;
  setCurrentRealm: (realm: RealmId) => void;
  
  // Battle State
  activeBattle: {
    enemies: Enemy[];
    turn: number;
    log: string[];
    status: 'player_turn' | 'enemy_turn' | 'won' | 'lost';
  } | null;
  
  // Actions
  startNewGame: () => void;
  healParty: () => void;
  addExp: (amount: number) => void;
  updateQuest: (id: string, status: Quest['status']) => void;
  startBattle: (enemies: Enemy[]) => void;
  endBattle: () => void;
  useItem: (itemId: string, targetId: string) => void;
}

// Initial Data Generators
const generateInitialParty = (): Doll[] => [
  {
    id: 'stitch',
    name: 'Stitch',
    class: 'Patchwork Tank',
    level: 1,
    currentExp: 0,
    expToNext: 100,
    hp: 120,
    maxHp: 120,
    sp: 40,
    maxSp: 40,
    atk: 10,
    def: 15,
    spd: 5,
    skills: ['bash', 'mend'],
    portrait: '🧸',
    color: 'bg-amber-700'
  },
  {
    id: 'porcelain',
    name: 'Lady Crackle',
    class: 'Glass Cannon',
    level: 1,
    currentExp: 0,
    expToNext: 100,
    hp: 60,
    maxHp: 60,
    sp: 100,
    maxSp: 100,
    atk: 25,
    def: 5,
    spd: 12,
    skills: ['shard_blast', 'shriek'],
    portrait: '🎭',
    color: 'bg-slate-200'
  },
  {
    id: 'raggedy',
    name: 'Buttons',
    class: 'Rogue',
    level: 1,
    currentExp: 0,
    expToNext: 100,
    hp: 80,
    maxHp: 80,
    sp: 60,
    maxSp: 60,
    atk: 18,
    def: 8,
    spd: 15,
    skills: ['needle_poke', 'tangle'],
    portrait: '🧶',
    color: 'bg-red-400'
  }
];

const initialQuests: Quest[] = [
  {
    id: 'main_quest',
    title: 'The Missing Heart',
    description: 'Find the crystal heart to restore life to the Dollhouse.',
    status: 'active',
    type: 'main'
  },
  {
    id: 'side_fluff',
    title: 'Fluff Gathering',
    description: 'Collect 5 tufts of cloud cotton from the Cute Realm.',
    status: 'not_started',
    type: 'side'
  }
];

export const useGameStore = create<GameState>((set, get) => ({
  view: 'start',
  setView: (view) => set({ view }),
  
  party: [],
  inventory: [
    { id: 'thread', name: 'Magic Thread', description: 'Restores 50 HP', type: 'consumable' },
    { id: 'glue', name: 'Spirit Glue', description: 'Restores 30 SP', type: 'consumable' }
  ],
  quests: initialQuests,
  currentRealm: 'hub',
  setCurrentRealm: (realm) => set({ currentRealm: realm }),
  
  activeBattle: null,
  
  startNewGame: () => {
    set({
      view: 'intro',
      party: generateInitialParty(),
      quests: initialQuests,
      currentRealm: 'hub',
      inventory: [
        { id: 'thread', name: 'Magic Thread', description: 'Restores 50 HP', type: 'consumable' },
        { id: 'glue', name: 'Spirit Glue', description: 'Restores 30 SP', type: 'consumable' }
      ]
    });
  },
  
  healParty: () => {
    set((state) => ({
      party: state.party.map(p => ({ ...p, hp: p.maxHp, sp: p.maxSp }))
    }));
  },
  
  addExp: (amount) => {
    set((state) => {
      const newParty = state.party.map(p => {
        let newExp = p.currentExp + amount;
        let newLevel = p.level;
        let stats = { ...p };
        
        while (newExp >= stats.expToNext) {
          newExp -= stats.expToNext;
          newLevel++;
          stats.expToNext = Math.floor(stats.expToNext * 1.5);
          stats.maxHp += 10;
          stats.maxSp += 5;
          stats.atk += 2;
          stats.def += 1;
          stats.hp = stats.maxHp;
          stats.sp = stats.maxSp;
        }
        
        return { ...stats, level: newLevel, currentExp: newExp };
      });
      return { party: newParty };
    });
  },
  
  updateQuest: (id, status) => {
    set((state) => ({
      quests: state.quests.map(q => q.id === id ? { ...q, status } : q)
    }));
  },
  
  startBattle: (enemies) => {
    set({
      view: 'battle',
      activeBattle: {
        enemies,
        turn: 1,
        log: ['Battle started!'],
        status: 'player_turn'
      }
    });
  },
  
  endBattle: () => {
    set({ activeBattle: null, view: 'exploration' });
  },

  useItem: (itemId, targetId) => {
    // Basic implementation for prototype
    set((state) => {
      const itemIndex = state.inventory.findIndex(i => i.id === itemId);
      if (itemIndex === -1) return state;

      const newInventory = [...state.inventory];
      newInventory.splice(itemIndex, 1);

      const newParty = state.party.map(p => {
        if (p.id === targetId) {
          if (itemId === 'thread') return { ...p, hp: Math.min(p.maxHp, p.hp + 50) };
          if (itemId === 'glue') return { ...p, sp: Math.min(p.maxSp, p.sp + 30) };
        }
        return p;
      });

      return { inventory: newInventory, party: newParty };
    });
  }
}));
