let audioCtx = null;

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

// Retro coin sound: 2 quick tones rising
export const playStartSound = () => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(880.00, now + 0.08); // A5
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {
    console.error('Failed to play start sound:', e);
  }
};

// Short high pip warning
export const playWarningSound = () => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now); // B5
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.08);
  } catch (e) {
    console.error('Failed to play warning sound:', e);
  }
};

// Cute melodic 8-bit fanfare
export const playFinishSound = () => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const playNote = (freq, startTime, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    playNote(523.25, now, 0.12); // C5
    playNote(659.25, now + 0.12, 0.12); // E5
    playNote(783.99, now + 0.24, 0.12); // G5
    playNote(1046.50, now + 0.36, 0.4); // C6
  } catch (e) {
    console.error('Failed to play finish sound:', e);
  }
};

// Retro arcade sweep for Level Up
export const playLevelUpSound = () => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const playNote = (freq, startTime, duration, type = 'square') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0.12, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    const tempo = 0.08;
    playNote(261.63, now, tempo, 'square'); // C4
    playNote(329.63, now + tempo, tempo, 'square'); // E4
    playNote(392.00, now + tempo * 2, tempo, 'square'); // G4
    playNote(523.25, now + tempo * 3, tempo, 'square'); // C5
    playNote(659.25, now + tempo * 4, tempo, 'square'); // E5
    playNote(783.99, now + tempo * 5, tempo, 'square'); // G5
    playNote(1046.50, now + tempo * 6, 0.45, 'triangle'); // C6
  } catch (e) {
    console.error('Failed to play level up sound:', e);
  }
};
