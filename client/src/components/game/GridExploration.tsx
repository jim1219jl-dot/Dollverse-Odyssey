import React, { useEffect, useState } from 'react';
import { useGameStore, TileType } from '@/lib/game-engine';
import { REALM_DATA, ENEMIES } from '@/lib/game-data';
import { motion } from 'framer-motion';
import { Compass, MapPin } from 'lucide-react';

const TILE_SIZE = 40; // pixels

const getTileEmoji = (type: TileType) => {
  const tileMap: Record<TileType, string> = {
    grass: '🟩',
    flowers: '🌸',
    trees: '🌲',
    water: '🌊',
    rock: '🪨',
    tomb: '⚰️',
    clouds: '☁️',
    slime: '🍮',
    porcelain: '🎭',
    shadow: '🌑',
    shelf: '🪜',
    dust: '💨'
  };
  return tileMap[type] || '⬜';
};

export default function GridExploration() {
  const world = useGameStore((state) => state.world);
  const playerX = useGameStore((state) => state.playerX);
  const playerY = useGameStore((state) => state.playerY);
  const movePlayer = useGameStore((state) => state.movePlayer);
  const currentRealm = useGameStore((state) => state.currentRealm);
  const startBattle = useGameStore((state) => state.startBattle);
  const addExp = useGameStore((state) => state.addExp);
  const setView = useGameStore((state) => state.setView);
  
  const realmData = REALM_DATA[currentRealm];
  const [log, setLog] = useState<string[]>(["You enter the realm. Use arrow keys or WASD to move."]);

  const addToLog = (msg: string) => setLog(prev => [msg, ...prev].slice(0, 3));

  // Keyboard Controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'arrowup':
        case 'w':
          e.preventDefault();
          movePlayer(playerX, playerY - 1);
          break;
        case 'arrowdown':
        case 's':
          e.preventDefault();
          movePlayer(playerX, playerY + 1);
          break;
        case 'arrowleft':
        case 'a':
          e.preventDefault();
          movePlayer(playerX - 1, playerY);
          break;
        case 'arrowright':
        case 'd':
          e.preventDefault();
          movePlayer(playerX + 1, playerY);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [playerX, playerY, movePlayer]);

  // Check tile on movement
  useEffect(() => {
    if (!world) return;
    
    const tile = world.tiles[playerY]?.[playerX];
    if (!tile) return;

    // Check for enemy
    if (tile.hasEnemy && Math.random() > 0.5) {
      addToLog("An enemy emerges!");
      const enemyIds = realmData.enemies;
      const id = enemyIds[Math.floor(Math.random() * enemyIds.length)];
      const encounterEnemies = [{ ...ENEMIES[id], id: `${id}_${Math.random().toString(36).substr(2, 5)}` }];
      
      setTimeout(() => startBattle(encounterEnemies), 500);
    }
    // Check for item
    else if (tile.hasItem && Math.random() > 0.6) {
      addToLog("You found something! +15 EXP");
      addExp(15);
      tile.hasItem = false;
    }
    // Flavor text
    else if (!tile.visited) {
      const flavors = [
        "You sense something here...",
        "The air feels different.",
        "A strange feeling washes over you.",
        "You hear a distant sound.",
      ];
      addToLog(flavors[Math.floor(Math.random() * flavors.length)]);
    }
  }, [playerX, playerY, world, realmData, startBattle, addExp]);

  if (!world) return <div className="text-center p-8">Loading world...</div>;

  // Calculate visible area (camera follows player, show 8x6 tiles)
  const viewWidth = 8;
  const viewHeight = 6;
  const cameraX = Math.max(0, Math.min(playerX - viewWidth / 2, world.width - viewWidth));
  const cameraY = Math.max(0, Math.min(playerY - viewHeight / 2, world.height - viewHeight));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-4 gap-4 overflow-hidden"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className={`text-3xl font-display ${realmData.textColor} drop-shadow-md`}>{realmData.name}</h2>
          <p className="text-sm text-muted-foreground font-mono">Pos: ({playerX}, {playerY})</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground font-cute">Arrow Keys / WASD to Move</p>
          <button 
            onClick={() => useGameStore.getState().setView('map')}
            className="mt-2 px-3 py-1 bg-secondary/20 hover:bg-secondary/40 text-secondary-foreground border border-secondary/50 rounded text-sm font-cute transition-colors"
          >
            Back to Map
          </button>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex gap-4 flex-1 min-h-0">
        
        {/* Game Grid */}
        <div className="flex-1 bg-black/60 rounded-lg border border-white/10 p-4 flex flex-col items-center justify-center overflow-hidden">
          <div className="relative" style={{ width: viewWidth * TILE_SIZE, height: viewHeight * TILE_SIZE }}>
            
            {/* Tiles Grid */}
            <div className="grid gap-0" style={{ gridTemplateColumns: `repeat(${viewWidth}, 1fr)` }}>
              {Array.from({ length: viewHeight }).map((_, dy) => (
                Array.from({ length: viewWidth }).map((_, dx) => {
                  const worldX = cameraX + dx;
                  const worldY = cameraY + dy;
                  const tile = world.tiles[worldY]?.[worldX];

                  if (!tile) return null;

                  return (
                    <motion.div
                      key={`${worldX}-${worldY}`}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => movePlayer(worldX, worldY)}
                      className={`w-full h-full flex items-center justify-center text-2xl cursor-pointer select-none relative transition-transform ${
                        tile.visited ? 'opacity-80' : 'opacity-100'
                      }`}
                      style={{ minHeight: TILE_SIZE, minWidth: TILE_SIZE }}
                    >
                      {getTileEmoji(tile.type)}
                    </motion.div>
                  );
                })
              ))}
            </div>

            {/* Player Sprite (Centered) */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="absolute text-4xl drop-shadow-lg"
              style={{
                left: `${(playerX - cameraX) * TILE_SIZE + TILE_SIZE / 2 - 20}px`,
                top: `${(playerY - cameraY) * TILE_SIZE + TILE_SIZE / 2 - 20}px`,
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div className="relative">
                {useGameStore.getState().party[0]?.portrait || '🪆'}
                {/* Visual Overlays for Dress-Up choices */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl pointer-events-none">
                  {useGameStore.getState().party[0]?.hat !== 'None' && useGameStore.getState().party[0]?.hat?.split(' ')[0]}
                </div>
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 text-xl pointer-events-none">
                  {useGameStore.getState().party[0]?.accessory !== 'None' && useGameStore.getState().party[0]?.accessory?.split(' ')[0]}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Minimap */}
          <div className="mt-4 p-2 bg-black/40 rounded border border-white/10">
            <div className="text-xs text-muted-foreground mb-1">Minimap</div>
            <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${world.width}, 1fr)` }}>
              {world.tiles.map((row, y) =>
                row.map((tile, x) => (
                  <div
                    key={`mini-${x}-${y}`}
                    className={`w-2 h-2 rounded-sm ${
                      playerX === x && playerY === y
                        ? 'bg-yellow-400'
                        : tile.hasEnemy
                        ? 'bg-red-500'
                        : tile.hasItem
                        ? 'bg-cyan-400'
                        : tile.visited
                        ? 'bg-white/20'
                        : 'bg-white/10'
                    }`}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="w-64 bg-black/60 rounded-lg border border-white/10 p-4 flex flex-col gap-4">
          <div>
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Current Tile</h3>
            <div className="bg-white/5 p-3 rounded border border-white/10">
              <div className="text-2xl mb-2">{getTileEmoji(world.tiles[playerY]?.[playerX]?.type || 'grass')}</div>
              <p className="text-xs text-muted-foreground capitalize">{world.tiles[playerY]?.[playerX]?.type || 'Unknown'}</p>
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Log</h3>
            <div className="space-y-2">
              {log.map((line, i) => (
                <motion.p 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1 - (i * 0.2), x: 0 }}
                  className="text-xs text-white/80 font-mono border-l-2 border-primary pl-2"
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>

          <div className="bg-white/5 p-2 rounded text-xs text-muted-foreground">
            <MapPin className="w-3 h-3 inline mr-1" />
            Explore to find items and secrets!
          </div>
        </div>
      </div>
    </motion.div>
  );
}
