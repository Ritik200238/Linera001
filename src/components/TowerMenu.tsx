import { TowerType, TOWER_STATS } from '../types/game';
import { TOWER_COLORS } from '../lib/constants';

interface TowerMenuProps {
  selectedTowerType: TowerType | null;
  onSelectTowerType: (type: TowerType | null) => void;
  currentGold: number;
}

export const TowerMenu: React.FC<TowerMenuProps> = ({
  selectedTowerType,
  onSelectTowerType,
  currentGold,
}) => {
  const towerTypes = Object.values(TowerType);

  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
        padding: '16px',
        backgroundColor: '#1e293b',
        borderRadius: '8px',
        flexWrap: 'wrap',
      }}
    >
      {towerTypes.map((type) => {
        const stats = TOWER_STATS[type];
        const canAfford = currentGold >= stats.cost;
        const isSelected = selectedTowerType === type;

        return (
          <button
            key={type}
            onClick={() => onSelectTowerType(isSelected ? null : type)}
            disabled={!canAfford}
            style={{
              padding: '12px 16px',
              backgroundColor: isSelected
                ? TOWER_COLORS[type]
                : canAfford
                ? '#334155'
                : '#1e293b',
              color: canAfford ? '#f1f5f9' : '#64748b',
              border: isSelected ? '2px solid #fff' : '2px solid #475569',
              borderRadius: '6px',
              cursor: canAfford ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s',
              minWidth: '140px',
              textAlign: 'left',
            }}
          >
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
              {type}
            </div>
            <div style={{ fontSize: '12px', marginBottom: '4px' }}>
              {stats.description}
            </div>
            <div style={{ fontSize: '14px', display: 'flex', gap: '12px' }}>
              <span>💰 {stats.cost}</span>
              <span>⚔️ {stats.damage}</span>
              <span>📍 {stats.range}</span>
            </div>
          </button>
        );
      })}

      {selectedTowerType && (
        <button
          onClick={() => onSelectTowerType(null)}
          style={{
            padding: '12px 16px',
            backgroundColor: '#ef4444',
            color: '#fff',
            border: '2px solid #dc2626',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Cancel
        </button>
      )}
    </div>
  );
};
