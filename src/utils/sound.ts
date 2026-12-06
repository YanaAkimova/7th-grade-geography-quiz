let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  type: 'correct' | 'wrong' | 'click' | 'complete',
  enabled: boolean
) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    startTime: number,
    duration: number,
    wave: OscillatorType = 'sine',
    volume = 0.08
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  };

  if (type === 'click') {
    playNote(520, now, 0.06, 'sine', 0.04);
  } else if (type === 'correct') {
    playNote(523.25, now, 0.14, 'triangle', 0.07);
    playNote(659.25, now + 0.08, 0.16, 'triangle', 0.07);
    playNote(783.99, now + 0.16, 0.25, 'triangle', 0.08);
  } else if (type === 'wrong') {
    playNote(280, now, 0.14, 'sine', 0.06);
    playNote(220, now + 0.12, 0.22, 'sine', 0.05);
  } else if (type === 'complete') {
    playNote(523.25, now, 0.16, 'triangle', 0.07);
    playNote(659.25, now + 0.1, 0.16, 'triangle', 0.07);
    playNote(783.99, now + 0.2, 0.18, 'triangle', 0.07);
    playNote(1046.5, now + 0.32, 0.4, 'triangle', 0.09);
  }
}
