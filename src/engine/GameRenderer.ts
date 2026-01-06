import { GameState, PlacedTower, Enemy, Projectile } from '../types/game';
import { TILE_SIZE, COLORS, TOWER_COLORS, ENEMY_COLORS } from '../lib/constants';
import { ParticleSystem } from './ParticleSystem';

export class GameRenderer {
  private ctx: CanvasRenderingContext2D;
  private particleSystem: ParticleSystem;
  private selectedTower: PlacedTower | null = null;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
    this.particleSystem = new ParticleSystem();
  }

  render(gameState: GameState | null): void {
    if (!gameState) {
      this.renderLoading();
      return;
    }

    this.clearCanvas();
    this.renderGrid(gameState.grid.width, gameState.grid.height);
    this.renderPath(gameState.grid.path);
    this.renderSpawnAndBase(gameState.grid.spawn_point, gameState.grid.base_point);
    this.renderTowers(gameState.towers);
    this.renderEnemies(gameState.enemies);
    this.renderProjectiles(gameState.projectiles);
    this.particleSystem.render(this.ctx);
  }

  update(deltaTime: number): void {
    this.particleSystem.update(deltaTime);
  }

  setSelectedTower(tower: PlacedTower | null): void {
    this.selectedTower = tower;
  }

  getParticleSystem(): ParticleSystem {
    return this.particleSystem;
  }

  private clearCanvas(): void {
    this.ctx.fillStyle = COLORS.grass;
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
  }

  private renderLoading(): void {
    this.clearCanvas();
    this.ctx.fillStyle = COLORS.dark;
    this.ctx.font = '24px sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(
      'Loading game...',
      this.ctx.canvas.width / 2,
      this.ctx.canvas.height / 2
    );
  }

  private renderGrid(width: number, height: number): void {
    this.ctx.strokeStyle = COLORS.grid;
    this.ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= width; x++) {
      this.ctx.beginPath();
      this.ctx.moveTo(x * TILE_SIZE, 0);
      this.ctx.lineTo(x * TILE_SIZE, height * TILE_SIZE);
      this.ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= height; y++) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y * TILE_SIZE);
      this.ctx.lineTo(width * TILE_SIZE, y * TILE_SIZE);
      this.ctx.stroke();
    }
  }

  private renderPath(path: [number, number][]): void {
    if (path.length === 0) return;

    this.ctx.fillStyle = COLORS.path;

    path.forEach(([x, y]) => {
      this.ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    });

    // Draw path direction arrows
    this.ctx.strokeStyle = '#78716c';
    this.ctx.lineWidth = 2;

    for (let i = 0; i < path.length - 1; i += 3) {
      const [x1, y1] = path[i];
      const [x2, y2] = path[i + 1] || path[i];

      const cx = (x1 + 0.5) * TILE_SIZE;
      const cy = (y1 + 0.5) * TILE_SIZE;

      const dx = x2 - x1;
      const dy = y2 - y1;

      // Arrow
      this.ctx.beginPath();
      this.ctx.moveTo(cx, cy);
      this.ctx.lineTo(cx + dx * 8, cy + dy * 8);
      this.ctx.stroke();
    }
  }

  private renderSpawnAndBase(spawn: [number, number], base: [number, number]): void {
    // Spawn point
    this.ctx.fillStyle = '#10b981';
    this.ctx.fillRect(
      spawn[0] * TILE_SIZE + 4,
      spawn[1] * TILE_SIZE + 4,
      TILE_SIZE - 8,
      TILE_SIZE - 8
    );

    this.ctx.fillStyle = COLORS.light;
    this.ctx.font = '12px sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('S', (spawn[0] + 0.5) * TILE_SIZE, (spawn[1] + 0.6) * TILE_SIZE);

    // Base
    this.ctx.fillStyle = '#ef4444';
    this.ctx.fillRect(
      base[0] * TILE_SIZE + 4,
      base[1] * TILE_SIZE + 4,
      TILE_SIZE - 8,
      TILE_SIZE - 8
    );

    this.ctx.fillStyle = COLORS.light;
    this.ctx.fillText('B', (base[0] + 0.5) * TILE_SIZE, (base[1] + 0.6) * TILE_SIZE);
  }

  private renderTowers(towers: PlacedTower[]): void {
    towers.forEach((tower) => {
      const [x, y] = tower.position;
      const cx = (x + 0.5) * TILE_SIZE;
      const cy = (y + 0.5) * TILE_SIZE;

      // Tower base
      const color = TOWER_COLORS[tower.tower_type as keyof typeof TOWER_COLORS] || COLORS.primary;
      this.ctx.fillStyle = color;
      this.ctx.fillRect(x * TILE_SIZE + 2, y * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);

      // Tower level indicator
      this.ctx.fillStyle = COLORS.light;
      this.ctx.font = 'bold 10px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(`L${tower.level}`, cx, cy - 6);

      // Tower type icon (first letter)
      this.ctx.font = 'bold 14px sans-serif';
      this.ctx.fillText(tower.tower_type[0], cx, cy + 6);

      // Range indicator if selected
      if (this.selectedTower && this.selectedTower.id === tower.id) {
        this.ctx.strokeStyle = color;
        this.ctx.globalAlpha = 0.3;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, tower.range * TILE_SIZE, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.globalAlpha = 1.0;
      }
    });
  }

  private renderEnemies(enemies: Enemy[]): void {
    enemies.forEach((enemy) => {
      const [x, y] = enemy.position;
      const cx = x * TILE_SIZE + TILE_SIZE / 2;
      const cy = y * TILE_SIZE + TILE_SIZE / 2;

      // Enemy body
      const color = ENEMY_COLORS[enemy.enemy_type as keyof typeof ENEMY_COLORS] || COLORS.dark;
      this.ctx.fillStyle = color;

      const size = enemy.enemy_type === 'Boss' ? 20 : enemy.enemy_type === 'Tank' ? 16 : 12;

      this.ctx.beginPath();
      this.ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
      this.ctx.fill();

      // Health bar
      const healthBarWidth = 24;
      const healthBarHeight = 4;
      const healthPercent = enemy.health / enemy.max_health;

      // Background
      this.ctx.fillStyle = '#dc2626';
      this.ctx.fillRect(
        cx - healthBarWidth / 2,
        cy - size / 2 - 8,
        healthBarWidth,
        healthBarHeight
      );

      // Health
      this.ctx.fillStyle = '#10b981';
      this.ctx.fillRect(
        cx - healthBarWidth / 2,
        cy - size / 2 - 8,
        healthBarWidth * healthPercent,
        healthBarHeight
      );

      // Border
      this.ctx.strokeStyle = COLORS.dark;
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(
        cx - healthBarWidth / 2,
        cy - size / 2 - 8,
        healthBarWidth,
        healthBarHeight
      );
    });
  }

  private renderProjectiles(projectiles: Projectile[]): void {
    projectiles.forEach((proj) => {
      const [x, y] = proj.position;
      const cx = x * TILE_SIZE + TILE_SIZE / 2;
      const cy = y * TILE_SIZE + TILE_SIZE / 2;

      this.ctx.fillStyle = '#fbbf24';
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      this.ctx.fill();

      // Trail effect
      this.ctx.strokeStyle = '#fbbf24';
      this.ctx.globalAlpha = 0.5;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.moveTo(cx, cy);
      this.ctx.lineTo(cx - 4, cy);
      this.ctx.stroke();
      this.ctx.globalAlpha = 1.0;
    });
  }

  renderPlacementPreview(position: [number, number], isValid: boolean): void {
    const [x, y] = position;
    this.ctx.fillStyle = isValid ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)';
    this.ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

    this.ctx.strokeStyle = isValid ? '#10b981' : '#ef4444';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
  }
}
