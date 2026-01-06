import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { LandingPage } from './pages/LandingPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { GameCanvas } from './components/GameCanvas';
import { TowerMenu } from './components/TowerMenu';
import { GameHUD } from './components/GameHUD';
import { useGameState } from './hooks/useGameState';
import { TowerType, PlacedTower } from './types/game';
import { Volume2, VolumeX } from 'lucide-react';
import { soundManager } from './lib/sounds';

type Page = 'landing' | 'game' | 'leaderboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedTowerType, setSelectedTowerType] = useState<TowerType | null>(null);
  const [selectedTower, setSelectedTower] = useState<PlacedTower | null>(null);
  const [muted, setMuted] = useState(false);
  const { gameState, startWave } = useGameState();

  const handleSelectTowerType = (type: TowerType | null) => {
    setSelectedTowerType(type);
    setSelectedTower(null);
  };

  const handleTowerSelect = (tower: PlacedTower | null) => {
    setSelectedTower(tower);
    setSelectedTowerType(null);
  };

  const toggleMute = () => {
    const newMuted = soundManager.toggleMute();
    setMuted(newMuted);
  };

  // Render landing page
  if (currentPage === 'landing') {
    return (
      <>
        <Toaster />
        <LandingPage
          onPlayClick={() => setCurrentPage('game')}
          onLeaderboardClick={() => setCurrentPage('leaderboard')}
        />
        {/* Mute button */}
        <button
          onClick={toggleMute}
          className="fixed bottom-6 right-6 btn-secondary p-4 rounded-full z-50"
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </>
    );
  }

  // Render leaderboard page
  if (currentPage === 'leaderboard') {
    return (
      <>
        <Toaster />
        <LeaderboardPage onBack={() => setCurrentPage('landing')} />
        <button
          onClick={toggleMute}
          className="fixed bottom-6 right-6 btn-secondary p-4 rounded-full z-50"
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </>
    );
  }

  // Render game page
  return (
    <>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <div className="min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              🎮 Tower Defense
            </h1>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleMute}
                className="btn-secondary p-3 rounded-full"
                title={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setCurrentPage('landing')}
                className="btn-secondary"
              >
                Exit Game
              </button>
            </div>
          </div>

          {/* Main game layout */}
          <div className="flex gap-6 items-start flex-col lg:flex-row">
            {/* Left sidebar - HUD */}
            <div className="w-full lg:w-80">
              <GameHUD
                gameState={gameState}
                selectedTower={selectedTower}
                onStartWave={startWave}
              />
            </div>

            {/* Main game area */}
            <div className="flex-1 w-full">
              <div className="card p-4 mb-6">
                <GameCanvas
                  selectedTowerType={selectedTowerType}
                  onTowerSelect={handleTowerSelect}
                />
              </div>

              {/* Tower menu */}
              <div className="card p-6">
                <h2 className="text-2xl font-bold mb-4 text-blue-300">
                  Build Towers
                </h2>
                <TowerMenu
                  selectedTowerType={selectedTowerType}
                  onSelectTowerType={handleSelectTowerType}
                  currentGold={gameState?.shared_gold || 0}
                />
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="card p-6 mt-6">
            <h3 className="text-xl font-bold mb-4 text-blue-300">
              How to Play:
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Click on a tower type to select it</li>
              <li>Click on the green grass to place towers (avoid the path)</li>
              <li>Click "Start Game" or "Start Next Wave" to spawn enemies</li>
              <li>Defend your base (red square) from reaching 0 health</li>
              <li>Earn gold by defeating enemies to build more towers</li>
              <li>Click on existing towers to see their stats</li>
            </ul>
          </div>

          {/* Footer */}
          <div className="text-center text-gray-500 text-sm mt-6">
            Built with React + TypeScript + Linera Blockchain
            <br />
            Demo for AKINDO Wave-5 Grant Competition
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
