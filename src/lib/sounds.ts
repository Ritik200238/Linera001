import { Howl } from 'howler';

/**
 * Sound Manager for Tower Defense Game
 * Handles all audio playback with volume control and muting
 */
class SoundManager {
  private sounds: Map<string, Howl> = new Map();
  private volume = 0.5;
  private muted = false;
  private initialized = false;

  constructor() {
    // Lazy initialization - only load sounds when first needed
  }

  /**
   * Initialize all game sounds
   * Call this when user first interacts with the page
   */
  init() {
    if (this.initialized) return;

    try {
      // Tower sounds
      this.sounds.set('tower-place', new Howl({
        src: ['/sounds/tower-place.mp3', '/sounds/tower-place.ogg'],
        volume: 0.3,
        preload: true,
      }));

      this.sounds.set('tower-shoot', new Howl({
        src: ['/sounds/tower-shoot.mp3', '/sounds/tower-shoot.ogg'],
        volume: 0.2,
        preload: true,
      }));

      this.sounds.set('tower-upgrade', new Howl({
        src: ['/sounds/tower-upgrade.mp3', '/sounds/tower-upgrade.ogg'],
        volume: 0.3,
        preload: true,
      }));

      this.sounds.set('tower-sell', new Howl({
        src: ['/sounds/tower-sell.mp3', '/sounds/tower-sell.ogg'],
        volume: 0.25,
        preload: true,
      }));

      // Enemy sounds
      this.sounds.set('enemy-spawn', new Howl({
        src: ['/sounds/enemy-spawn.mp3', '/sounds/enemy-spawn.ogg'],
        volume: 0.2,
        preload: true,
      }));

      this.sounds.set('enemy-die', new Howl({
        src: ['/sounds/enemy-die.mp3', '/sounds/enemy-die.ogg'],
        volume: 0.25,
        preload: true,
      }));

      this.sounds.set('enemy-hit', new Howl({
        src: ['/sounds/enemy-hit.mp3', '/sounds/enemy-hit.ogg'],
        volume: 0.15,
        preload: true,
      }));

      // UI sounds
      this.sounds.set('button-click', new Howl({
        src: ['/sounds/click.mp3', '/sounds/click.ogg'],
        volume: 0.2,
        preload: true,
      }));

      this.sounds.set('button-hover', new Howl({
        src: ['/sounds/hover.mp3', '/sounds/hover.ogg'],
        volume: 0.1,
        preload: true,
      }));

      this.sounds.set('error', new Howl({
        src: ['/sounds/error.mp3', '/sounds/error.ogg'],
        volume: 0.3,
        preload: true,
      }));

      this.sounds.set('success', new Howl({
        src: ['/sounds/success.mp3', '/sounds/success.ogg'],
        volume: 0.3,
        preload: true,
      }));

      // Game event sounds
      this.sounds.set('wave-start', new Howl({
        src: ['/sounds/wave-start.mp3', '/sounds/wave-start.ogg'],
        volume: 0.4,
        preload: true,
      }));

      this.sounds.set('wave-complete', new Howl({
        src: ['/sounds/wave-complete.mp3', '/sounds/wave-complete.ogg'],
        volume: 0.5,
        preload: true,
      }));

      this.sounds.set('victory', new Howl({
        src: ['/sounds/victory.mp3', '/sounds/victory.ogg'],
        volume: 0.6,
        preload: true,
      }));

      this.sounds.set('defeat', new Howl({
        src: ['/sounds/defeat.mp3', '/sounds/defeat.ogg'],
        volume: 0.6,
        preload: true,
      }));

      this.sounds.set('base-damage', new Howl({
        src: ['/sounds/base-damage.mp3', '/sounds/base-damage.ogg'],
        volume: 0.4,
        preload: true,
      }));

      // Background music
      this.sounds.set('bgm-menu', new Howl({
        src: ['/sounds/bgm-menu.mp3', '/sounds/bgm-menu.ogg'],
        volume: 0.2,
        loop: true,
        preload: true,
      }));

      this.sounds.set('bgm-game', new Howl({
        src: ['/sounds/bgm-game.mp3', '/sounds/bgm-game.ogg'],
        volume: 0.25,
        loop: true,
        preload: true,
      }));

      this.initialized = true;
      console.log('[SoundManager] Initialized with', this.sounds.size, 'sounds');
    } catch (error) {
      console.warn('[SoundManager] Failed to initialize sounds:', error);
      // Gracefully handle missing audio files
    }
  }

  /**
   * Play a sound by name
   * @param soundName - Name of the sound to play
   * @param options - Optional playback options
   */
  play(soundName: string, options?: { volume?: number; rate?: number }) {
    if (!this.initialized) {
      this.init();
    }

    if (this.muted) return;

    const sound = this.sounds.get(soundName);
    if (!sound) {
      console.warn(`[SoundManager] Sound not found: ${soundName}`);
      return;
    }

    try {
      // Apply global volume
      const finalVolume = (options?.volume ?? 1) * this.volume;
      sound.volume(finalVolume);

      // Apply playback rate if specified
      if (options?.rate) {
        sound.rate(options.rate);
      }

      sound.play();
    } catch (error) {
      console.warn(`[SoundManager] Failed to play sound: ${soundName}`, error);
    }
  }

  /**
   * Stop a currently playing sound
   */
  stop(soundName: string) {
    const sound = this.sounds.get(soundName);
    if (sound) {
      sound.stop();
    }
  }

  /**
   * Stop all currently playing sounds
   */
  stopAll() {
    this.sounds.forEach(sound => sound.stop());
  }

  /**
   * Set master volume (0-1)
   */
  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.sounds.forEach(sound => {
      // Preserve relative volume differences
      const currentVol = sound.volume();
      sound.volume(currentVol);
    });
    console.log('[SoundManager] Volume set to', (this.volume * 100).toFixed(0) + '%');
  }

  /**
   * Get current master volume
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Toggle mute on/off
   * @returns New muted state
   */
  toggleMute(): boolean {
    this.muted = !this.muted;

    if (this.muted) {
      this.sounds.forEach(sound => sound.mute(true));
      console.log('[SoundManager] Muted');
    } else {
      this.sounds.forEach(sound => sound.mute(false));
      console.log('[SoundManager] Unmuted');
    }

    return this.muted;
  }

  /**
   * Check if sounds are muted
   */
  isMuted(): boolean {
    return this.muted;
  }

  /**
   * Play background music (menu)
   */
  playMenuMusic() {
    this.stop('bgm-game');
    this.play('bgm-menu');
  }

  /**
   * Play background music (game)
   */
  playGameMusic() {
    this.stop('bgm-menu');
    this.play('bgm-game');
  }

  /**
   * Stop all background music
   */
  stopMusic() {
    this.stop('bgm-menu');
    this.stop('bgm-game');
  }

  /**
   * Fade out a sound over a duration
   */
  fadeOut(soundName: string, duration: number = 1000) {
    const sound = this.sounds.get(soundName);
    if (sound) {
      sound.fade(sound.volume(), 0, duration);
      setTimeout(() => sound.stop(), duration);
    }
  }

  /**
   * Fade in a sound over a duration
   */
  fadeIn(soundName: string, duration: number = 1000, targetVolume?: number) {
    const sound = this.sounds.get(soundName);
    if (sound) {
      const target = targetVolume ?? this.volume;
      sound.volume(0);
      sound.play();
      sound.fade(0, target, duration);
    }
  }
}

// Export singleton instance
export const soundManager = new SoundManager();

// Helper functions for common sounds
export const playSounds = {
  // Tower actions
  placeTower: () => soundManager.play('tower-place'),
  shootTower: () => soundManager.play('tower-shoot'),
  upgradeTower: () => soundManager.play('tower-upgrade'),
  sellTower: () => soundManager.play('tower-sell'),

  // Enemy actions
  spawnEnemy: () => soundManager.play('enemy-spawn'),
  killEnemy: () => soundManager.play('enemy-die'),
  hitEnemy: () => soundManager.play('enemy-hit'),

  // UI interactions
  click: () => soundManager.play('button-click'),
  hover: () => soundManager.play('button-hover'),
  error: () => soundManager.play('error'),
  success: () => soundManager.play('success'),

  // Game events
  startWave: () => soundManager.play('wave-start'),
  completeWave: () => soundManager.play('wave-complete'),
  victory: () => soundManager.play('victory'),
  defeat: () => soundManager.play('defeat'),
  baseDamage: () => soundManager.play('base-damage'),

  // Music
  menuMusic: () => soundManager.playMenuMusic(),
  gameMusic: () => soundManager.playGameMusic(),
  stopMusic: () => soundManager.stopMusic(),
};
