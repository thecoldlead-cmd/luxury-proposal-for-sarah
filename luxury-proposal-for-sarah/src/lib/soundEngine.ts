// Web Audio API Sound Engine for ambient romantic music, chimes, and heartbeat

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isPlayingMusic: boolean = false;
  private musicInterval: number | null = null;
  private heartbeatInterval: number | null = null;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
    } else {
      this.startAmbientMusic();
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playSoftPianoNote(freq: number = 261.63, duration: number = 3.5, gainVal: number = 0.15) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      
      // Main sine oscillator for piano-like fundamental
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Second harmonic for warmth
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();

      osc.type = 'sine';
      osc2.type = 'triangle';

      osc.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      gain2.gain.setValueAtTime(0, now);
      gain2.gain.linearRampToValueAtTime(gainVal * 0.3, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);

      osc.connect(gain);
      osc2.connect(gain2);

      gain.connect(this.ctx.destination);
      gain2.connect(this.ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + duration);
      osc2.stop(now + duration);
    } catch {
      // Audio fallback
    }
  }

  public startAmbientMusic() {
    if (this.isPlayingMusic || this.isMuted) return;
    this.initContext();
    this.isPlayingMusic = true;

    // Pentatonic romantic notes in C Major / A Minor: C4, E4, G4, A4, B4, C5, E5, G5
    const notes = [261.63, 329.63, 392.00, 440.00, 493.88, 523.25, 659.25, 783.99];
    let noteIdx = 0;

    const playNext = () => {
      if (!this.isPlayingMusic || this.isMuted) return;
      const freq = notes[noteIdx % notes.length];
      this.playSoftPianoNote(freq, 4.0, 0.12);
      
      // Randomly layer a harmony note
      if (Math.random() > 0.4) {
        const harmonyFreq = notes[(noteIdx + 2) % notes.length];
        setTimeout(() => {
          if (this.isPlayingMusic && !this.isMuted) {
            this.playSoftPianoNote(harmonyFreq, 3.5, 0.08);
          }
        }, 600);
      }

      noteIdx = (noteIdx + 1 + Math.floor(Math.random() * 2)) % notes.length;
    };

    playNext();
    this.musicInterval = window.setInterval(playNext, 2400);
  }

  public stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  public playSparkleChime() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const freqs = [1046.50, 1318.51, 1567.98, 2093.00]; // C6, E6, G6, C7
      freqs.forEach((f, idx) => {
        setTimeout(() => {
          if (!this.ctx) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);

          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          osc.stop(now + 0.8);
        }, idx * 90);
      });
    } catch {
      // Audio fallback
    }
  }

  public playHeartbeatSound() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Low thud 1
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(60, now);
      osc1.frequency.exponentialRampToValueAtTime(30, now + 0.15);

      gain1.gain.setValueAtTime(0.25, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.2);

      // Low thud 2 (ba-bum)
      setTimeout(() => {
        if (!this.ctx) return;
        const now2 = this.ctx.currentTime;
        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(55, now2);
        osc2.frequency.exponentialRampToValueAtTime(25, now2 + 0.18);

        gain2.gain.setValueAtTime(0.2, now2);
        gain2.gain.exponentialRampToValueAtTime(0.001, now2 + 0.25);

        osc2.connect(gain2);
        gain2.connect(this.ctx.destination);
        osc2.start(now2);
        osc2.stop(now2 + 0.25);
      }, 140);
    } catch {
      // Audio fallback
    }
  }

  public startHeartbeatLoop() {
    if (this.heartbeatInterval) return;
    this.playHeartbeatSound();
    this.heartbeatInterval = window.setInterval(() => {
      this.playHeartbeatSound();
    }, 1800);
  }

  public stopHeartbeatLoop() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  public playCelebrationFanfare() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      // Major romantic chord progression: C4 - E4 - G4 - C5 - E5
      const arpeggio = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
      arpeggio.forEach((f, index) => {
        setTimeout(() => {
          if (!this.ctx) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, now);

          gain.gain.setValueAtTime(0.01, now);
          gain.gain.linearRampToValueAtTime(0.18, now + 0.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          osc.stop(now + 3.0);
        }, index * 120);
      });
    } catch {
      // Audio fallback
    }
  }
}

export const soundEngine = new SoundEngine();
