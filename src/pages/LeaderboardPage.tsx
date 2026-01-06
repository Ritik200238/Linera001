import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, TrendingUp, Target, Swords, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';

interface LeaderboardEntry {
  rank: number;
  player: string;
  highestWave: number;
  totalKills: number;
  totalGames: number;
  totalDamage: number;
  score: number;
}

interface LeaderboardPageProps {
  onBack: () => void;
}

export function LeaderboardPage({ onBack }: LeaderboardPageProps) {
  const [filter, setFilter] = useState<'weekly' | 'monthly' | 'allTime'>('weekly');
  const [loading, setLoading] = useState(false);

  // Mock data - in production, fetch from blockchain
  const mockLeaderboard: LeaderboardEntry[] = [
    {
      rank: 1,
      player: '0x1234...5678',
      highestWave: 100,
      totalKills: 5432,
      totalGames: 15,
      totalDamage: 987654,
      score: 15420,
    },
    {
      rank: 2,
      player: '0xabcd...efgh',
      highestWave: 87,
      totalKills: 4321,
      totalGames: 12,
      totalDamage: 765432,
      score: 12890,
    },
    {
      rank: 3,
      player: '0x9876...4321',
      highestWave: 76,
      totalKills: 3876,
      totalGames: 18,
      totalDamage: 654321,
      score: 11540,
    },
    ...Array.from({ length: 7 }, (_, i) => ({
      rank: i + 4,
      player: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
      highestWave: Math.floor(Math.random() * 60) + 20,
      totalKills: Math.floor(Math.random() * 3000) + 1000,
      totalGames: Math.floor(Math.random() * 20) + 5,
      totalDamage: Math.floor(Math.random() * 500000) + 100000,
      score: Math.floor(Math.random() * 10000) + 5000,
    })),
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-8 h-8 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-7 h-7 text-gray-300" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <span className="text-2xl font-bold text-gray-500">#{rank}</span>;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-500 to-yellow-600 border-yellow-400';
    if (rank === 2) return 'bg-gradient-to-r from-gray-400 to-gray-500 border-gray-300';
    if (rank === 3) return 'bg-gradient-to-r from-amber-600 to-amber-700 border-amber-500';
    return 'glass border-white/10';
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="btn-secondary mb-6 flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Trophy className="w-20 h-20 mx-auto mb-4 text-yellow-400 animate-glow" />
            <h1 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent mb-2 text-glow">
              Leaderboard
            </h1>
            <p className="text-xl text-gray-300">
              Top defenders of the realm
            </p>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center gap-2 mb-8"
        >
          {(['weekly', 'monthly', 'allTime'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                filter === f
                  ? 'btn-primary'
                  : 'glass hover:bg-white/20'
              }`}
            >
              {f === 'weekly' && 'This Week'}
              {f === 'monthly' && 'This Month'}
              {f === 'allTime' && 'All Time'}
            </button>
          ))}
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="order-2 md:order-1"
          >
            <PodiumCard entry={mockLeaderboard[1]} />
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="order-1 md:order-2"
          >
            <PodiumCard entry={mockLeaderboard[0]} isFirst />
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="order-3"
          >
            <PodiumCard entry={mockLeaderboard[2]} />
          </motion.div>
        </motion.div>

        {/* Rest of Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h2 className="text-2xl font-bold mb-6 text-blue-300">Rankings</h2>

          {loading ? (
            <LoadingSkeleton count={7} className="mb-4" />
          ) : (
            <div className="space-y-3">
              {mockLeaderboard.slice(3).map((entry, index) => (
                <motion.div
                  key={entry.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                >
                  <LeaderboardRow entry={entry} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function PodiumCard({ entry, isFirst = false }: { entry: LeaderboardEntry; isFirst?: boolean }) {
  return (
    <div className={`${getRankBadge(entry.rank)} border-2 rounded-2xl p-6 ${isFirst ? 'md:scale-110 shadow-2xl shadow-yellow-500/50' : 'shadow-xl'}`}>
      <div className="text-center mb-4">
        <div className="inline-block mb-2">
          {entry.rank === 1 && <Crown className="w-12 h-12 text-yellow-400 mx-auto animate-bounce" />}
          {entry.rank === 2 && <Medal className="w-10 h-10 text-gray-300 mx-auto" />}
          {entry.rank === 3 && <Medal className="w-10 h-10 text-amber-600 mx-auto" />}
        </div>
        <p className="text-lg font-mono text-white/90 mb-2">{entry.player}</p>
        <div className="text-4xl font-bold text-white mb-1">{entry.score.toLocaleString()}</div>
        <p className="text-sm text-white/70">Score</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatBadge icon={<TrendingUp />} label="Wave" value={entry.highestWave} />
        <StatBadge icon={<Swords />} label="Kills" value={entry.totalKills.toLocaleString()} />
      </div>
    </div>
  );
}

function LeaderboardRow({ entry }: { entry: LeaderboardEntry }) {
  return (
    <div className="glass rounded-lg p-4 hover:bg-white/20 transition-all group">
      <div className="flex items-center gap-4">
        {/* Rank */}
        <div className="w-12 text-center">
          <span className="text-xl font-bold text-gray-400 group-hover:text-blue-400 transition-colors">
            #{entry.rank}
          </span>
        </div>

        {/* Player */}
        <div className="flex-1">
          <p className="font-mono text-white font-semibold">{entry.player}</p>
        </div>

        {/* Stats */}
        <div className="hidden sm:flex gap-6 text-sm">
          <div className="text-center">
            <p className="text-gray-400">Wave</p>
            <p className="font-bold text-blue-300">{entry.highestWave}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-400">Kills</p>
            <p className="font-bold text-red-300">{entry.totalKills.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-400">Games</p>
            <p className="font-bold text-purple-300">{entry.totalGames}</p>
          </div>
        </div>

        {/* Score */}
        <div className="text-right">
          <p className="text-2xl font-bold text-yellow-400">{entry.score.toLocaleString()}</p>
          <p className="text-xs text-gray-400">Score</p>
        </div>
      </div>
    </div>
  );
}

function StatBadge({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="bg-black/20 rounded-lg p-2 text-center">
      <div className="flex items-center justify-center gap-1 mb-1 text-white/70">
        <div className="w-4 h-4">{icon}</div>
        <span className="text-xs">{label}</span>
      </div>
      <p className="font-bold text-white">{value}</p>
    </div>
  );
}

function getRankBadge(rank: number) {
  if (rank === 1) return 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-400/50';
  if (rank === 2) return 'bg-gradient-to-br from-gray-400/20 to-gray-500/20 border-gray-300/50';
  if (rank === 3) return 'bg-gradient-to-br from-amber-600/20 to-amber-700/20 border-amber-500/50';
  return 'glass border-white/10';
}
