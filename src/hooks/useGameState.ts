import { useState, useEffect } from 'react';
import { GameState, TowerType } from '../types/game';

// Mock Linera client for demo purposes
// In production, this would connect to actual Linera GraphQL endpoint
class MockLineraClient {
  private gameState: GameState;
  private listeners: ((state: GameState) => void)[] = [];

  constructor() {
    this.gameState = this.createMockGameState();
  }

  private createMockGameState(): GameState {
    return {
      game_id: 'demo-game',
      players: [
        {
          owner: 'player1',
          kills: 0,
          damage_dealt: 0,
          towers_placed: [],
          is_ready: true,
        },
      ],
      grid: {
        width: 20,
        height: 20,
        spawn_point: [0, 10],
        base_point: [19, 14],
        path: this.generatePath(),
      },
      towers: [],
      enemies: [],
      projectiles: [],
      wave_number: 0,
      wave_active: false,
      base_health: 20,
      shared_gold: 500,
      game_status: 'Active' as any,
    };
  }

  private generatePath(): [number, number][] {
    const path: [number, number][] = [];

    // Horizontal
    for (let x = 0; x < 8; x++) {
      path.push([x, 10]);
    }
    // Up
    for (let y = 9; y >= 5; y--) {
      path.push([7, y]);
    }
    // Right
    for (let x = 8; x < 15; x++) {
      path.push([x, 5]);
    }
    // Down
    for (let y = 6; y < 15; y++) {
      path.push([14, y]);
    }
    // Right to base
    for (let x = 15; x < 20; x++) {
      path.push([x, 14]);
    }

    return path;
  }

  subscribe(callback: (state: GameState) => void): () => void {
    this.listeners.push(callback);
    callback(this.gameState);

    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener(this.gameState));
  }

  async placeTower(towerType: TowerType, position: [number, number]): Promise<void> {
    const cost = this.getTowerCost(towerType);

    if (this.gameState.shared_gold < cost) {
      throw new Error('Insufficient gold');
    }

    const stats = this.getTowerStats(towerType);

    this.gameState.towers.push({
      id: this.gameState.towers.length,
      position,
      tower_type: towerType,
      level: 1,
      owner: 'player1',
      damage: stats.damage,
      range: stats.range,
    });

    this.gameState.shared_gold -= cost;
    this.notify();
  }

  async startWave(): Promise<void> {
    if (this.gameState.wave_active) return;

    this.gameState.wave_number += 1;
    this.gameState.wave_active = true;
    this.gameState.enemies = this.generateEnemies(this.gameState.wave_number);
    this.notify();
  }

  private generateEnemies(wave: number): any[] {
    const count = 10 + wave * 2;
    const enemies = [];

    for (let i = 0; i < count; i++) {
      enemies.push({
        id: i,
        enemy_type: 'BasicScout',
        position: [0, 10] as [number, number],
        health: 50,
        max_health: 50,
      });
    }

    return enemies;
  }

  private getTowerCost(type: TowerType): number {
    const costs = {
      Arrow: 100,
      Cannon: 250,
      Magic: 200,
      Ice: 150,
      Lightning: 300,
    };
    return costs[type];
  }

  private getTowerStats(type: TowerType): { damage: number; range: number } {
    const stats = {
      Arrow: { damage: 10, range: 3 },
      Cannon: { damage: 50, range: 4 },
      Magic: { damage: 15, range: 2 },
      Ice: { damage: 5, range: 3 },
      Lightning: { damage: 30, range: 3 },
    };
    return stats[type];
  }

  getState(): GameState {
    return this.gameState;
  }
}

const mockClient = new MockLineraClient();

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = mockClient.subscribe((state) => {
      setGameState(state);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const placeTower = async (towerType: TowerType, position: [number, number]) => {
    try {
      await mockClient.placeTower(towerType, position);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to place tower');
    }
  };

  const startWave = async () => {
    try {
      await mockClient.startWave();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to start wave');
    }
  };

  return {
    gameState,
    loading,
    error,
    placeTower,
    startWave,
  };
};
