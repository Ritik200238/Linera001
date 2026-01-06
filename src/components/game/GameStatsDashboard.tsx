import { motion } from 'framer-motion';
import { TrendingUp, Target, Swords, DollarSign, Shield, Zap, Clock } from 'lucide-react';

interface GameStats {
  wave: number;
  kills: number;
  damageDealt: number;
  towersPlaced: number;
  goldSpent: number;
  goldCurrent: number;
  baseHealth: number;
  maxBaseHealth: number;
  playTime: number; // in seconds
}

interface GameStatsDashboardProps {
  stats: GameStats;
  compact?: boolean;
}

export function GameStatsDashboard({ stats, compact = false }: GameStatsDashboardProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const healthPercentage = (stats.baseHealth / stats.maxBaseHealth) * 100;
  const healthColor = healthPercentage > 66 ? 'green' : healthPercentage > 33 ? 'yellow' : 'red';

  if (compact) {
    return (
      <div className="grid grid-cols-2 gap-2">
        <CompactStat icon={<TrendingUp />} label="Wave" value={stats.wave} color="blue" />
        <CompactStat icon={<Swords />} label="Kills" value={stats.kills} color="red" />
        <CompactStat icon={<Target />} label="Damage" value={formatNumber(stats.damageDealt)} color="purple" />
        <CompactStat icon={<DollarSign />} label="Gold" value={stats.goldCurrent} color="yellow" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Primary Stats */}
      <div className="grid grid-cols-2 gap-3">
        <PremiumStatCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Current Wave"
          value={stats.wave}
          color="blue"
          glow
        />
        <PremiumStatCard
          icon={<Swords className="w-6 h-6" />}
          label="Total Kills"
          value={stats.kills}
          color="red"
        />
      </div>

      {/* Base Health Bar */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Shield className={`w-5 h-5 ${getHealthColor(healthColor)}`} />
            <span className="text-sm font-semibold text-gray-300">Base Health</span>
          </div>
          <span className={`text-lg font-bold ${getHealthColor(healthColor)}`}>
            {stats.baseHealth}/{stats.maxBaseHealth}
          </span>
        </div>
        <div className="health-bar">
          <motion.div
            className={`health-bar-fill ${getHealthGradient(healthColor)}`}
            initial={{ width: '100%' }}
            animate={{ width: `${healthPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Gold Display */}
      <div className="card p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-300">Gold</span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-400">{stats.goldCurrent}</div>
            <div className="text-xs text-yellow-200/70">Spent: {formatNumber(stats.goldSpent)}</div>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-3 gap-2">
        <MiniStat icon={<Target />} value={formatNumber(stats.damageDealt)} label="Damage" />
        <MiniStat icon={<Zap />} value={stats.towersPlaced} label="Towers" />
        <MiniStat icon={<Clock />} value={formatTime(stats.playTime)} label="Time" />
      </div>
    </div>
  );
}

// Premium stat card with animations
function PremiumStatCard({
  icon,
  label,
  value,
  color,
  glow = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
  glow?: boolean;
}) {
  const colorClasses = {
    blue: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300',
    red: 'from-red-500/20 to-red-600/10 border-red-500/30 text-red-300',
    purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-300',
    yellow: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30 text-yellow-300',
    green: 'from-green-500/20 to-green-600/10 border-green-500/30 text-green-300',
  }[color];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`card p-4 bg-gradient-to-br ${colorClasses} border ${glow ? 'animate-glow' : ''}`}
    >
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
      </div>
      <motion.div
        key={value}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-3xl font-bold"
      >
        {value}
      </motion.div>
    </motion.div>
  );
}

// Compact stat for smaller displays
function CompactStat({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
}) {
  const colorClasses = {
    blue: 'text-blue-400',
    red: 'text-red-400',
    purple: 'text-purple-400',
    yellow: 'text-yellow-400',
  }[color];

  return (
    <div className="glass rounded-lg p-3">
      <div className="flex items-center gap-2 mb-1">
        <div className={`w-4 h-4 ${colorClasses}`}>{icon}</div>
        <span className="text-xs text-gray-400">{label}</span>
      </div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

// Mini stat for secondary metrics
function MiniStat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number | string;
  label: string;
}) {
  return (
    <div className="glass rounded-lg p-2 text-center">
      <div className="w-4 h-4 mx-auto mb-1 text-blue-400">{icon}</div>
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}

// Helper functions
function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

function getHealthColor(color: string): string {
  return {
    green: 'text-green-400',
    yellow: 'text-yellow-400',
    red: 'text-red-400',
  }[color] || 'text-green-400';
}

function getHealthGradient(color: string): string {
  return {
    green: 'bg-gradient-to-r from-green-500 to-green-400',
    yellow: 'bg-gradient-to-r from-yellow-500 to-yellow-400',
    red: 'bg-gradient-to-r from-red-500 to-red-400',
  }[color] || 'bg-gradient-to-r from-green-500 to-green-400';
}
