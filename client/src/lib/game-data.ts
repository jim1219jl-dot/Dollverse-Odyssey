import { Skill, Enemy } from './game-engine';

export const SKILLS: Record<string, Skill> = {
  bash: {
    id: 'bash',
    name: 'Bash',
    cost: 0,
    description: 'A heavy physical strike.',
    target: 'single_enemy',
    cooldown: 0,
    power: 1.2,
    type: 'physical'
  },
  mend: {
    id: 'mend',
    name: 'Mend',
    cost: 15,
    description: 'Stitch up wounds.',
    target: 'single_ally',
    cooldown: 2,
    power: 2.0, // Heal multiplier based on ATK
    type: 'heal'
  },
  shard_blast: {
    id: 'shard_blast',
    name: 'Shard Blast',
    cost: 20,
    description: 'Launch sharp porcelain shards.',
    target: 'all_enemies',
    cooldown: 2,
    power: 0.8,
    type: 'magical'
  },
  shriek: {
    id: 'shriek',
    name: 'Shriek',
    cost: 10,
    description: 'Terrify enemies, lowering defense.',
    target: 'all_enemies',
    cooldown: 3,
    power: 0,
    type: 'debuff'
  },
  needle_poke: {
    id: 'needle_poke',
    name: 'Needle Poke',
    cost: 5,
    description: 'Precise strike that ignores some defense.',
    target: 'single_enemy',
    cooldown: 0,
    power: 1.5,
    type: 'physical'
  },
  tangle: {
    id: 'tangle',
    name: 'Tangle',
    cost: 12,
    description: 'Slow down an enemy with thread.',
    target: 'single_enemy',
    cooldown: 2,
    power: 0.5,
    type: 'debuff'
  }
};

export const ENEMIES: Record<string, Enemy> = {
  fluffy_biter: {
    id: 'fluffy_biter',
    name: 'Fluffy Biter',
    hp: 40,
    maxHp: 40,
    atk: 12,
    def: 2,
    spd: 10,
    skills: ['bite'],
    expReward: 20,
    sprite: '🐰'
  },
  sugar_slime: {
    id: 'sugar_slime',
    name: 'Sugar Slime',
    hp: 60,
    maxHp: 60,
    atk: 8,
    def: 10,
    spd: 4,
    skills: ['goo'],
    expReward: 25,
    sprite: '🍮'
  },
  broken_soldier: {
    id: 'broken_soldier',
    name: 'Broken Soldier',
    hp: 100,
    maxHp: 100,
    atk: 20,
    def: 12,
    spd: 8,
    skills: ['slash'],
    expReward: 50,
    sprite: '💂'
  },
  creepy_crawler: {
    id: 'creepy_crawler',
    name: 'Creepy Crawler',
    hp: 80,
    maxHp: 80,
    atk: 15,
    def: 5,
    spd: 18,
    skills: ['scuttle'],
    expReward: 40,
    sprite: '🕷️'
  }
};

export const REALM_DATA = {
  cute: {
    name: 'Cotton Candy Clouds',
    description: 'A soft, sweet smelling realm where the ground is fluffy and the sky is pink. But the sugar burns.',
    bg: 'bg-pink-100', // fallback
    textColor: 'text-pink-900',
    enemies: ['fluffy_biter', 'sugar_slime']
  },
  horror: {
    name: 'Shadow Nursery',
    description: 'Old toys rot here. The silence is heavy, broken only by the sound of cracking porcelain.',
    bg: 'bg-slate-900', // fallback
    textColor: 'text-slate-100',
    enemies: ['broken_soldier', 'creepy_crawler']
  },
  hub: {
    name: 'The Attic',
    description: 'Your safe haven. Dust motes dance in the light.',
    bg: 'bg-amber-900',
    textColor: 'text-amber-100',
    enemies: []
  }
};
