import { GameState, PlacedTower } from '../types/game';

interface GameHUDProps {
  gameState: GameState | null;
  selectedTower: PlacedTower | null;
  onStartWave: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  gameState,
  selectedTower,
  onStartWave,
}) => {
  if (!gameState) return null;

  return (
    <div
      style={{
        padding: '16px',
        backgroundColor: '#1e293b',
        borderRadius: '8px',
        color: '#f1f5f9',
      }}
    >
      {/* Top stats */}
      <div
        style={{
          display: 'flex',
          gap: '24px',
          marginBottom: '16px',
          fontSize: '18px',
          fontWeight: 'bold',
        }}
      >
        <div>
          <span style={{ marginRight: '8px' }}>🌊</span>
          Wave: {gameState.wave_number}
        </div>
        <div>
          <span style={{ marginRight: '8px' }}>💰</span>
          Gold: {gameState.shared_gold}
        </div>
        <div>
          <span style={{ marginRight: '8px' }}>❤️</span>
          Base: {gameState.base_health}/20
        </div>
        <div>
          <span style={{ marginRight: '8px' }}>👹</span>
          Enemies: {gameState.enemies.length}
        </div>
      </div>

      {/* Wave control */}
      <div style={{ marginBottom: '16px' }}>
        {!gameState.wave_active ? (
          <button
            onClick={onStartWave}
            style={{
              padding: '12px 24px',
              backgroundColor: '#10b981',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#059669';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#10b981';
            }}
          >
            {gameState.wave_number === 0 ? 'Start Game' : 'Start Next Wave'}
          </button>
        ) : (
          <div
            style={{
              padding: '12px 24px',
              backgroundColor: '#ef4444',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: 'bold',
              textAlign: 'center',
            }}
          >
            Wave In Progress...
          </div>
        )}
      </div>

      {/* Players */}
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ marginBottom: '8px', fontSize: '14px' }}>Players:</h3>
        {gameState.players.map((player, i) => (
          <div
            key={i}
            style={{
              padding: '8px',
              backgroundColor: '#334155',
              borderRadius: '4px',
              marginBottom: '4px',
              fontSize: '14px',
            }}
          >
            <span style={{ marginRight: '12px' }}>
              {i === 0 ? '🔵' : '🟢'}
            </span>
            {player.owner.substring(0, 8)}... - {player.kills} kills
          </div>
        ))}
      </div>

      {/* Selected tower info */}
      {selectedTower && (
        <div
          style={{
            padding: '12px',
            backgroundColor: '#334155',
            borderRadius: '6px',
            border: '2px solid #10b981',
          }}
        >
          <h3 style={{ marginBottom: '8px' }}>Selected Tower</h3>
          <div style={{ fontSize: '14px' }}>
            <div>Type: {selectedTower.tower_type}</div>
            <div>Level: {selectedTower.level}</div>
            <div>Damage: {selectedTower.damage}</div>
            <div>Range: {selectedTower.range}</div>
          </div>
        </div>
      )}
    </div>
  );
};
