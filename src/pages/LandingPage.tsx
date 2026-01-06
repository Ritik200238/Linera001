import { motion } from 'framer-motion';
import { Play, Trophy, Users, Zap, Shield, Swords, Crown, Target } from 'lucide-react';
import { soundManager, playSounds } from '../lib/sounds';
import { useEffect, useState } from 'react';

interface LandingPageProps {
  onPlayClick?: () => void;
  onLeaderboardClick?: () => void;
}

export function LandingPage({ onPlayClick, onLeaderboardClick }: LandingPageProps) {
  const [stats, setStats] = useState({
    playersOnline: 0,
    gamesActive: 0,
    towersPlaced: 0,
  });

  useEffect(() => {
    // Initialize sounds on mount
    soundManager.init();
    playSounds.menuMusic();

    // Simulate live stats (in production, fetch from API)
    const interval = setInterval(() => {
      setStats({
        playersOnline: Math.floor(Math.random() * 50) + 100,
        gamesActive: Math.floor(Math.random() * 20) + 30,
        towersPlaced: Math.floor(Math.random() * 1000) + 5000,
      });
    }, 3000);

    return () => {
      clearInterval(interval);
      soundManager.stopMusic();
    };
  }, []);

  const handlePlayClick = () => {
    playSounds.click();
    onPlayClick?.();
  };

  const handleLeaderboardClick = () => {
    playSounds.click();
    onLeaderboardClick?.();
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />

        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            initial={{ opacity: 0, x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
            animate={{
              opacity: [0, 1, 0],
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Logo/Title */}
            <motion.h1
              className="text-7xl md:text-8xl lg:text-9xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Tower Defense
            </motion.h1>

            <motion.p
              className="text-2xl md:text-3xl text-blue-200 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              First Blockchain Tower Defense on Linera
            </motion.p>

            <motion.p
              className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Build towers, defend your base, and compete on the global leaderboard.
              Own your towers, earn rewards, play forever on-chain.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePlayClick}
                className="btn-primary flex items-center gap-3 text-xl px-10 py-5 animate-glow"
                onMouseEnter={() => playSounds.hover()}
              >
                <Play className="w-7 h-7" fill="white" />
                <span>Play Now</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLeaderboardClick}
                className="btn-secondary flex items-center gap-3 text-xl px-10 py-5"
                onMouseEnter={() => playSounds.hover()}
              >
                <Trophy className="w-7 h-7" />
                <span>Leaderboard</span>
              </motion.button>
            </motion.div>

            {/* Live Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <StatCard icon={<Users />} label="Players Online" value={stats.playersOnline} />
              <StatCard icon={<Swords />} label="Games Active" value={stats.gamesActive} />
              <StatCard icon={<Target />} label="Towers Placed" value={stats.towersPlaced.toLocaleString()} />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-blue-400 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-5xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why Play Tower Defense?
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Users className="w-12 h-12" />}
              title="Multiplayer Co-op"
              description="Team up with friends to defend against endless waves of enemies"
              delay={0.1}
            />
            <FeatureCard
              icon={<Zap className="w-12 h-12" />}
              title="5 Unique Towers"
              description="Arrow, Cannon, Magic, Ice, and Lightning towers with unique abilities"
              delay={0.2}
            />
            <FeatureCard
              icon={<Shield className="w-12 h-12" />}
              title="True Ownership"
              description="Your towers are yours forever, stored on the blockchain"
              delay={0.3}
            />
            <FeatureCard
              icon={<Trophy className="w-12 h-12" />}
              title="Global Leaderboard"
              description="Compete for the top spot and earn eternal glory"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Tower Showcase */}
      <section className="relative py-24 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-5xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Choose Your Arsenal
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <TowerCard name="Arrow" color="green" damage="10" range="3" special="Fast firing" delay={0.1} />
            <TowerCard name="Cannon" color="red" damage="50" range="4" special="Area damage" delay={0.2} />
            <TowerCard name="Magic" color="purple" damage="15" range="2" special="Piercing" delay={0.3} />
            <TowerCard name="Ice" color="cyan" damage="5" range="3" special="Slows enemies" delay={0.4} />
            <TowerCard name="Lightning" color="yellow" damage="30" range="3" special="Chain damage" delay={0.5} />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Crown className="w-20 h-20 mx-auto mb-6 text-yellow-400" />
            <h2 className="text-5xl font-bold mb-6 text-glow">Ready to Defend?</h2>
            <p className="text-xl text-gray-300 mb-10">
              Join thousands of players in the ultimate blockchain tower defense experience
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlayClick}
              className="btn-primary text-2xl px-12 py-6 animate-glow"
              onMouseEnter={() => playSounds.hover()}
            >
              <Play className="inline w-8 h-8 mr-3" fill="white" />
              Start Playing Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <motion.div
      className="stat-card"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <div className="text-blue-400 mb-2">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <motion.div
      className="card-hover text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
    >
      <div className="text-blue-400 mb-4 flex justify-center">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
}

// Tower Card Component
function TowerCard({ name, color, damage, range, special, delay }: { name: string; color: string; damage: string; range: string; special: string; delay: number }) {
  const colorClasses = {
    green: 'tower-arrow',
    red: 'tower-cannon',
    purple: 'tower-magic',
    cyan: 'tower-ice',
    yellow: 'tower-lightning',
  }[color];

  return (
    <motion.div
      className={`card ${colorClasses} border-2`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05, y: -10 }}
    >
      <div className="w-16 h-16 mx-auto mb-4 bg-current opacity-20 rounded-full flex items-center justify-center">
        <Target className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold mb-3">{name}</h3>
      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="opacity-70">Damage:</span>
          <span className="font-bold">{damage}</span>
        </div>
        <div className="flex justify-between">
          <span className="opacity-70">Range:</span>
          <span className="font-bold">{range}</span>
        </div>
        <div className="mt-3 text-xs opacity-70 italic">{special}</div>
      </div>
    </motion.div>
  );
}
