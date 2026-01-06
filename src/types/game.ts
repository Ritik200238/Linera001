export interface GameState {
  game_id: string;
  players: Player[];
  grid: Grid;
  towers: PlacedTower[];
  enemies: Enemy[];
  projectiles: Projectile[];
  wave_number: number;
  wave_active: boolean;
  base_health: number;
  shared_gold: number;
  game_status: GameStatus;
}

export enum GameStatus {
  Lobby = 'Lobby',
  Active = 'Active',
  Victory = 'Victory',
  Defeat = 'Defeat',
}

export interface Player {
  owner: string;
  kills: number;
  damage_dealt: number;
  towers_placed: string[];
  is_ready: boolean;
}

export interface Grid {
  width: number;
  height: number;
  path: [number, number][];
  spawn_point: [number, number];
  base_point: [number, number];
}

export interface PlacedTower {
  id: number;
  position: [number, number];
  tower_type: TowerType;
  level: number;
  owner: string;
  damage: number;
  range: number;
}

export enum TowerType {
  Arrow = 'Arrow',
  Cannon = 'Cannon',
  Magic = 'Magic',
  Ice = 'Ice',
  Lightning = 'Lightning',
}

export interface Enemy {
  id: number;
  enemy_type: EnemyType;
  position: [number, number];
  health: number;
  max_health: number;
}

export enum EnemyType {
  BasicScout = 'BasicScout',
  HeavySoldier = 'HeavySoldier',
  FastRunner = 'FastRunner',
  Tank = 'Tank',
  Boss = 'Boss',
}

export interface Projectile {
  id: number;
  position: [number, number];
  target_enemy_id: number;
}

export interface TowerStats {
  cost: number;
  damage: number;
  range: number;
  fireRate: number;
  description: string;
}

export const TOWER_STATS: Record<TowerType, TowerStats> = {
  [TowerType.Arrow]: {
    cost: 100,
    damage: 10,
    range: 3,
    fireRate: 500,
    description: 'Fast, low damage',
  },
  [TowerType.Cannon]: {
    cost: 250,
    damage: 50,
    range: 4,
    fireRate: 2000,
    description: 'Slow, high damage',
  },
  [TowerType.Magic]: {
    cost: 200,
    damage: 15,
    range: 2,
    fireRate: 1000,
    description: 'AOE damage',
  },
  [TowerType.Ice]: {
    cost: 150,
    damage: 5,
    range: 3,
    fireRate: 800,
    description: 'Slows enemies',
  },
  [TowerType.Lightning]: {
    cost: 300,
    damage: 30,
    range: 3,
    fireRate: 1500,
    description: 'Chain damage',
  },
};
