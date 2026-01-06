import { motion } from 'framer-motion';
import { Trophy, Skull, TrendingUp, Target, Swords, Crown, Award } from 'lucide-react';
import { playSounds } from '../../lib/sounds';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface GameOverScreenProps {
  isVictory: boolean;
  stats: {
    wave: number;
    kills: number;
    damageDealt: number;
    towersPlaced: number;
    goldSpent: number;
  };
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export function GameOverScreen({
  isVictory,
  stats,
  onPlayAgain,
  onBackToMenu
}: GameOverScreenProps) {
  useEffect(() => {
    if (isVictory) {
      playSounds.victory();
      // Confetti explosion!
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#3b82f6', '#8b5cf6', '#ec4899'],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#3b82f6', '#8b5cf6', '#ec4899'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    } else {
      playSounds.defeat();
    }
  }, [isVictory]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300, delay: 0.2 }}
        className="glass rounded-3xl p-8 max-w-2xl w-full shadow-2xl"
      >
        {/* Victory/Defeat Header */}
        <div className="text-center mb-8">
          {isVictory ? (
            <>
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.3 }}
              >
                <Crown className="w-24 h-24 mx-auto mb-4 text-yellow-400 animate-glow" />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-6xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent mb-2 text-glow"
              >
                VICTORY!
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xl text-yellow-200"
              >
                You defended the realm! Wave {stats.wave} conquered! 🎉
              </motion.p>
            </>
          ) : (
            <>
              <motion.div
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.3 }}
              >
                <Skull className="w-24 h-24 mx-auto mb-4 text-red-400" />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-6xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent mb-2 text-glow-red"
              >
                DEFEAT
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xl text-red-200"
              >
                The base has fallen... Survived to wave {stats.wave}
              </motion.p>
            </>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={<TrendingUp />}
            label="Final Wave"
            value={stats.wave}
            delay={0.7}
            color="blue"
          />
          <StatCard
            icon={<Swords />}
            label="Total Kills"
            value={stats.kills}
            delay={0.8}
            color="red"
          />
          <StatCard
            icon={<Target />}
            label="Damage Dealt"
            value={stats.damageDealt.toLocaleString()}
            delay={0.9}
            color="purple"
          />
          <StatCard
            icon={<Trophy />}
            label="Towers Built"
            value={stats.towersPlaced}
            delay={1.0}
            color="green"
          />
          <StatCard
            icon={<Award />}
            label="Gold Spent"
            value={stats.goldSpent.toLocaleString()}
            delay={1.1}
            color="yellow"
          />
          <StatCard
            icon={<Crown />}
            label="Score"
            value={(stats.wave * 100 + stats.kills * 10).toLocaleString()}
            delay={1.2}
            color="cyan"
          />
        </div>

        {/* Achievement Banner (for victory) */}
        {isVictory && stats.wave >= 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3 }}
            className="mb-6 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-yellow-400" />
              <div>
                <p className="font-bold text-yellow-300">LEGENDARY ACHIEVEMENT!</p>
                <p className="text-sm text-yellow-200">You completed all 100 waves! Ultimate Defense!</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex gap-4 flex-col sm:flex-row"
        >
          <button
            onClick={onPlayAgain}
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-lg py-4"
          >
            <TrendingUp className="w-5 h-5" />
            <span>Play Again</span>
          </button>
          <button
            onClick={onBackToMenu}
            className="btn-secondary flex-1 text-lg py-4"
          >
            Back to Menu
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function StatCard({
  icon,
  label,
  value,
  delay,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  delay: number;
  color: string;
}) {
  const colorClasses = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    red: 'text-red-400 bg-red-500/10 border-red-500/30',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    green: 'text-green-400 bg-green-500/10 border-green-500/30',
    yellow: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  }[color];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: 'spring', damping: 20 }}
      whileHover={{ scale: 1.05 }}
      className={`p-4 rounded-xl border ${colorClasses} backdrop-blur-sm`}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5 h-5">{icon}</div>
        <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </motion.div>
  );
}
