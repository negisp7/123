/**
 * Ember - Audio Engine
 * Design: Dark Luxury - programmatic audio synthesis
 * 
 * Synthesizes realistic cigarette burning sounds:
 * - Crackling/sizzling (white noise + bandpass filter)
 * - Completion chime (warm bell tone)
 * - Ignition sound (brief crackle burst)
 */

let audioCtx: AudioContext | null = null;
let crackleInterval: ReturnType<typeof setInterval> | null = null;
let masterGain: GainNode | null = null;

export function initAudio(): void {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.6;
    masterGain.connect(audioCtx.destination);
  } catch (e) {
    console.warn('Audio not available:', e);
  }
}

export function resumeAudio(): void {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

export function setMasterVolume(vol: number): void {
  if (masterGain) {
    masterGain.gain.value = vol;
  }
}

/**
 * Play ignition sound - brief crackle burst
 */
export function playIgnition(): void {
  if (!audioCtx || !masterGain) return;
  resumeAudio();

  const duration = 0.3;
  const bufferSize = audioCtx.sampleRate * duration;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.5);
  }

  const source = audioCtx.createBufferSource();
  source.buffer = buffer;

  const bandpass = audioCtx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 1800;
  bandpass.Q.value = 0.8;

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

  source.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(masterGain);
  source.start();
  source.stop(audioCtx.currentTime + duration);
}

/**
 * Start continuous crackling sound while burning
 */
export function startCrackling(): void {
  if (!audioCtx || !masterGain) return;
  stopCrackling();

  const playOneCrackle = () => {
    if (!audioCtx || !masterGain) return;
    resumeAudio();

    const duration = 0.05 + Math.random() * 0.08;
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1200 + Math.random() * 800;
    bandpass.Q.value = 1.2;

    const gain = audioCtx.createGain();
    const vol = 0.03 + Math.random() * 0.06;
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    source.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(masterGain);
    source.start();
    source.stop(audioCtx.currentTime + duration + 0.01);
  };

  // Random crackle every 400-1200ms
  const scheduleNext = () => {
    const delay = 400 + Math.random() * 800;
    crackleInterval = setTimeout(() => {
      playOneCrackle();
      scheduleNext();
    }, delay) as unknown as ReturnType<typeof setInterval>;
  };
  scheduleNext();
}

export function stopCrackling(): void {
  if (crackleInterval) {
    clearTimeout(crackleInterval as unknown as ReturnType<typeof setTimeout>);
    crackleInterval = null;
  }
}

/**
 * Play completion chime - warm bell tone
 */
export function playCompletion(): void {
  if (!audioCtx || !masterGain) return;
  resumeAudio();

  const notes = [261.63, 329.63, 392.00, 523.25]; // C4 E4 G4 C5
  notes.forEach((freq, i) => {
    if (!audioCtx || !masterGain) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;

    const startTime = audioCtx.currentTime + i * 0.18;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.5);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + 1.5);
  });

  // Add a soft reverb-like tail with noise
  setTimeout(() => {
    if (!audioCtx || !masterGain) return;
    const bufferSize = audioCtx.sampleRate * 0.5;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3) * 0.02;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 400;
    source.connect(lp);
    lp.connect(masterGain);
    source.start();
  }, 700);
}

/**
 * Play pause sound - soft click
 */
export function playPause(): void {
  if (!audioCtx || !masterGain) return;
  resumeAudio();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
}
