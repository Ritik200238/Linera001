export class SoundManager {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private musicEnabled = true;
  private sfxEnabled = true;

  constructor() {
    // In a production app, you would load actual sound files
    // For now, this is a placeholder structure
  }

  loadSound(key: string, path: string): void {
    try {
      const audio = new Audio(path);
      audio.preload = 'auto';
      this.sounds.set(key, audio);
    } catch (e) {
      console.warn(`Failed to load sound: ${key}`, e);
    }
  }

  play(key: string, volume: number = 1.0): void {
    if (!this.sfxEnabled) return;

    const sound = this.sounds.get(key);
    if (sound) {
      sound.volume = volume;
      sound.currentTime = 0;
      sound.play().catch((e) => {
        // Autoplay might be blocked
        console.debug('Sound play failed:', e);
      });
    }
  }

  playBackgroundMusic(key: string, volume: number = 0.3): void {
    if (!this.musicEnabled) return;

    const music = this.sounds.get(key);
    if (music) {
      music.loop = true;
      music.volume = volume;
      music.play().catch((e) => {
        console.debug('Music play failed:', e);
      });
    }
  }

  stopBackgroundMusic(key: string): void {
    const music = this.sounds.get(key);
    if (music) {
      music.pause();
      music.currentTime = 0;
    }
  }

  toggleMusic(): void {
    this.musicEnabled = !this.musicEnabled;

    if (!this.musicEnabled) {
      this.sounds.forEach((sound) => {
        if (sound.loop) {
          sound.pause();
        }
      });
    }
  }

  toggleSFX(): void {
    this.sfxEnabled = !this.sfxEnabled;
  }
}

// Singleton instance
export const soundManager = new SoundManager();
