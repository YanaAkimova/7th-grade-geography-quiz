// Gentle generative ambient soundtrack for the Planet Earth title screen
// Uses Web Audio API so zero external audio files can fail or stall.

type MusicStateListener = (isPlaying: boolean, needsInteraction: boolean) => void;

class AmbientIntroMusic {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private isPlaying = false;
  private needsInteraction = false;
  private step = 0;
  private listeners = new Set<MusicStateListener>();

  // Lush, hopeful planetary chord progression (Cmaj9 -> Am9 -> Fmaj9 -> G6)
  private readonly chords = [
    {
      pad: [130.81, 196.0, 246.94, 293.66, 329.63], // C3, G3, B3, D4, E4
      arp: [523.25, 659.25, 783.99, 987.77, 659.25, 587.33, 783.99, 523.25], // C5..B5 airy melody
    },
    {
      pad: [110.0, 164.81, 196.0, 246.94, 261.63], // A2, E3, G3, B3, C4
      arp: [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 493.88],
    },
    {
      pad: [87.31, 130.81, 164.81, 196.0, 220.0], // F2, C3, E3, G3, A3
      arp: [349.23, 440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 440.0],
    },
    {
      pad: [98.0, 146.83, 196.0, 220.0, 246.94], // G2, D3, G3, A3, B3
      arp: [392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 440.0],
    },
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return null;
      this.ctx = new AudioContextClass();
    }
    return this.ctx;
  }

  private buildAudioGraph(ctx: AudioContext): GainNode {
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    // Warm low-pass filter so everything stays soft and dreamy
    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'lowpass';
    masterFilter.frequency.setValueAtTime(2100, ctx.currentTime);
    masterFilter.Q.setValueAtTime(0.5, ctx.currentTime);

    // Gentle stereo-like echo delay for cosmic space depth
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, ctx.currentTime);

    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.32, ctx.currentTime);

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1100, ctx.currentTime);

    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.35, ctx.currentTime);

    master.connect(masterFilter);
    masterFilter.connect(ctx.destination);

    // Delay loop
    masterFilter.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(wetGain);
    wetGain.connect(ctx.destination);

    return master;
  }

  public subscribe(listener: MusicStateListener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying, this.needsInteraction);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.isPlaying, this.needsInteraction));
  }

  private playPadChord(frequencies: number[], durationSec: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      // Soft detuned pair for warm analog shimmer
      [-3, 3].forEach((detuneCents) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const voiceGain = this.ctx.createGain();

        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(detuneCents, now);

        const peak = idx === 0 ? 0.032 : 0.015;
        voiceGain.gain.setValueAtTime(0.0001, now);
        voiceGain.gain.linearRampToValueAtTime(peak, now + 1.6);
        voiceGain.gain.setValueAtTime(peak, now + durationSec - 1.8);
        voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        osc.connect(voiceGain);
        voiceGain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + durationSec + 0.05);
      });
    });
  }

  private playChimeNote(freq: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.042, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.008, now + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.7);
    overtone.stop(now + 0.65);
  }

  private tick = () => {
    if (
      !this.isPlaying ||
      !this.ctx ||
      this.ctx.state !== 'running' ||
      (typeof document !== 'undefined' && document.hidden)
    ) {
      return;
    }

    const barIndex = Math.floor(this.step / 8) % this.chords.length;
    const noteIndex = this.step % 8;
    const chord = this.chords[barIndex];

    // Trigger warm pad chord at start of every 8-step bar (8 * 650ms = 5.2s)
    if (noteIndex === 0) {
      this.playPadChord(chord.pad, 5.4);
    }

    // Play airy celestial bell note (leave gentle breathing space on step 7 occasionally)
    if (noteIndex !== 7 || barIndex % 2 === 1) {
      this.playChimeNote(chord.arp[noteIndex]);
    }

    this.step = (this.step + 1) % (this.chords.length * 8);
  };

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Blocked until user gesture
      }
    }

    if (ctx.state !== 'running') {
      this.needsInteraction = true;
      this.isPlaying = false;
      this.emit();
      return false;
    }

    if (this.isPlaying) {
      this.needsInteraction = false;
      this.emit();
      return true;
    }

    this.masterGain = this.buildAudioGraph(ctx);
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.95, now + 1.4);

    this.isPlaying = true;
    this.needsInteraction = false;
    this.step = 0;
    this.emit();

    this.tick();
    this.schedulerId = window.setInterval(this.tick, 650);
    return true;
  }

  public stop() {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    this.isPlaying = false;
    this.needsInteraction = false;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      const oldMaster = this.masterGain;
      try {
        oldMaster.gain.cancelScheduledValues(now);
        oldMaster.gain.setValueAtTime(Math.max(0.0001, oldMaster.gain.value), now);
        oldMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      } catch {
        // Ignore ramp errors if context closed
      }
      window.setTimeout(() => {
        try {
          oldMaster.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      }, 650);
      this.masterGain = null;
    }

    this.emit();
  }
}

export const introMusic = new AmbientIntroMusic();
