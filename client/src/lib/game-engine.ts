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
  hat?: string;
  accessory?: string;
  outfit?: string;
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

export type ViewState = 'start' | 'intro' | 'map' | 'exploration' | 'battle' | 'character' | 'dressup' | 'gameover';

export type TileType = 'grass' | 'flowers' | 'trees' | 'water' | 'rock' | 'tomb' | 'clouds' | 'slime' | 'porcelain' | 'shadow' | 'shelf' | 'dust';

export interface Tile {
  type: TileType;
  hasEnemy: boolean;
  hasItem: boolean;
  visited: boolean;
}

export interface WorldMap {
  width: number;
  height: number;
  tiles: Tile[][];
}

interface GameState {
  view: ViewState;
  setView: (view: ViewState) => void;
  
  party: Doll[];
  inventory: Item[];
  quests: Quest[];
  
  currentRealm: RealmId;
  setCurrentRealm: (realm: RealmId) => void;
  
  // Customization
  customizeDoll: (dollId: string, updates: Partial<Pick<Doll, 'hat' | 'accessory' | 'outfit'>>) => void;
  
  // Exploration State
  playerX: number;
  playerY: number;
  world: WorldMap | null;
  movePlayer: (x: number, y: number) => void;
  generateWorld: (realm: RealmId) => void;
  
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
    color: 'bg-amber-700',
    hat: 'None',
    accessory: 'None',
    outfit: 'None'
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
    color: 'bg-slate-200',
    hat: 'None',
    accessory: 'None',
    outfit: 'None'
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
    color: 'bg-red-400',
    hat: 'None',
    accessory: 'None',
    outfit: 'None'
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

// World Generator
const generateRealmWorld = (realm: RealmId): WorldMap => {
  const width = 16;
  const height = 12;
  const tiles: Tile[][] = [];

  for (let y = 0; y < height; y++) {
    tiles[y] = [];
    for (let x = 0; x < width; x++) {
      const roll = Math.random();
      let type: TileType;

      if (realm === 'cute') {
        if (roll > 0.85) type = 'flowers';
        else if (roll > 0.7) type = 'water';
        else if (roll > 0.6) type = 'clouds';
        else type = 'grass';
      } else if (realm === 'horror') {
        if (roll > 0.85) type = 'tomb';
        else if (roll > 0.7) type = 'shadow';
        else if (roll > 0.6) type = 'porcelain';
        else type = 'rock';
      } else {
        // hub
        if (roll > 0.8) type = 'shelf';
        else if (roll > 0.6) type = 'dust';
        else type = 'rock';
      }

      tiles[y][x] = {
        type,
        hasEnemy: Math.random() > 0.85,
        hasItem: Math.random() > 0.9,
        visited: false
      };
    }
  }

  return { width, height, tiles };
};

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
  
  playerX: 8,
  playerY: 6,
  world: null,
  
  customizeDoll: (dollId, updates) => set((state) => ({
    party: state.party.map(p => p.id === dollId ? { ...p, ...updates } : p)
  })),

  generateWorld: (realm) => set({ world: generateRealmWorld(realm), playerX: 8, playerY: 6 }),
  
  movePlayer: (x, y) => {
    set((state) => {
      if (!state.world) return state;
      
      // Clamp to world bounds
      const newX = Math.max(0, Math.min(x, state.world.width - 1));
      const newY = Math.max(0, Math.min(y, state.world.height - 1));
      
      // Mark as visited
      if (state.world.tiles[newY] && state.world.tiles[newY][newX]) {
        state.world.tiles[newY][newX].visited = true;
      }
      
      return { playerX: newX, playerY: newY };
    });
  },
  
  activeBattle: null,
  
  startNewGame: () => {
    const initialWorld = generateRealmWorld('hub');
    set({
      view: 'intro',
      party: generateInitialParty(),
      quests: initialQuests,
      currentRealm: 'hub',
      world: initialWorld,
      playerX: 8,
      playerY: 6,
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
