export const TILE_SIZE = 32; // pixels per tile
export const GRID_WIDTH = 20;
export const GRID_HEIGHT = 20;
export const CANVAS_WIDTH = TILE_SIZE * GRID_WIDTH;
export const CANVAS_HEIGHT = TILE_SIZE * GRID_HEIGHT;

export const FPS = 60;
export const GAME_TICK_INTERVAL = 100; // ms - how often to send tick to blockchain

export const COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  dark: '#1e293b',
  light: '#f1f5f9',
  grass: '#4ade80',
  path: '#a8a29e',
  grid: '#e5e7eb',
};

export const TOWER_COLORS = {
  Arrow: '#10b981',
  Cannon: '#ef4444',
  Magic: '#8b5cf6',
  Ice: '#3b82f6',
  Lightning: '#f59e0b',
};

export const ENEMY_COLORS = {
  BasicScout: '#64748b',
  HeavySoldier: '#475569',
  FastRunner: '#cbd5e1',
  Tank: '#1e293b',
  Boss: '#dc2626',
};
