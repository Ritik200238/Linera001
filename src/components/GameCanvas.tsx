import { useRef, useEffect, useState } from 'react';
import { GameRenderer } from '../engine/GameRenderer';
import { useGameLoop } from '../hooks/useGameLoop';
import { useGameState } from '../hooks/useGameState';
import { CANVAS_WIDTH, CANVAS_HEIGHT, TILE_SIZE } from '../lib/constants';
import { TowerType, PlacedTower } from '../types/game';

interface GameCanvasProps {
  selectedTowerType: TowerType | null;
  onTowerSelect?: (tower: PlacedTower | null) => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  selectedTowerType,
  onTowerSelect,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<GameRenderer | null>(null);
  const [mousePos, setMousePos] = useState<[number, number] | null>(null);

  const { gameState, placeTower } = useGameState();

  // Initialize renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    rendererRef.current = new GameRenderer(ctx);
  }, []);

  // Game loop
  useGameLoop((deltaTime) => {
    if (!rendererRef.current) return;

    rendererRef.current.update(deltaTime);
    rendererRef.current.render(gameState);

    // Render placement preview
    if (mousePos && selectedTowerType && gameState) {
      const isValid = !gameState.grid.path.some(
        ([x, y]) => x === mousePos[0] && y === mousePos[1]
      );
      rendererRef.current.renderPlacementPreview(mousePos, isValid);
    }
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((e.clientY - rect.top) / TILE_SIZE);

    if (x >= 0 && x < 20 && y >= 0 && y < 20) {
      setMousePos([x, y]);
    } else {
      setMousePos(null);
    }
  };

  const handleClick = async (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !gameState) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((e.clientY - rect.top) / TILE_SIZE);

    // Check if clicking on existing tower
    const clickedTower = gameState.towers.find(
      (t) => t.position[0] === x && t.position[1] === y
    );

    if (clickedTower) {
      onTowerSelect?.(clickedTower);
      rendererRef.current?.setSelectedTower(clickedTower);
      return;
    }

    // Try to place new tower
    if (selectedTowerType) {
      try {
        await placeTower(selectedTowerType, [x, y]);

        // Create particle effect
        if (rendererRef.current) {
          const particles = rendererRef.current.getParticleSystem();
          particles.createExplosion(
            (x + 0.5) * TILE_SIZE,
            (y + 0.5) * TILE_SIZE,
            '#10b981'
          );
        }
      } catch (error) {
        console.error('Failed to place tower:', error);
      }
    }
  };

  const handleMouseLeave = () => {
    setMousePos(null);
  };

  return (
    <div style={{ position: 'relative' }}>
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          border: '2px solid #1e293b',
          borderRadius: '8px',
          cursor: selectedTowerType ? 'crosshair' : 'default',
          backgroundColor: '#4ade80',
        }}
      />
    </div>
  );
};
