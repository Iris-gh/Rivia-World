const makeAudioContext = () => {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  return new AudioContextClass();
};

const getAudioContext = () => {
  if (typeof window === 'undefined') return null;
  if (!window.__riviaAudioContext) {
    window.__riviaAudioContext = makeAudioContext();
  }
  return window.__riviaAudioContext;
};

const playTone = ({ frequency = 220, duration = 0.12, type = 'sine', volume = 0.06, spread = 0 }) => {
  const audioContext = getAudioContext();
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();

  oscillator.type = type;
  oscillator.frequency.value = frequency + spread;

  filter.type = 'lowpass';
  filter.frequency.value = 1800;

  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);

  oscillator.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
};

const getTrack = (src, volume = 0.5) => {
  if (typeof window === 'undefined') return null;
  if (!window.__riviaMusicTracks) {
    window.__riviaMusicTracks = {};
  }

  if (!window.__riviaMusicTracks[src]) {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = volume;
    audio.crossOrigin = 'anonymous';
    window.__riviaMusicTracks[src] = audio;
  }

  return window.__riviaMusicTracks[src];
};

let musicEnabled = true;

const stopTrack = (src) => {
  const track = getTrack(src);
  if (!track) return;
  track.pause();
  track.currentTime = 0;
};

const playTrack = (src, volume = 0.5) => {
  if (!musicEnabled || typeof window === 'undefined') return;
  const audioContext = getAudioContext();
  if (audioContext?.state === 'suspended') {
    audioContext.resume();
  }

  const track = getTrack(src, volume);
  if (!track) return;

  const playPromise = track.play();
  if (playPromise) {
    playPromise.catch(() => {});
  }
};

const stopAmbientSea = () => {
  stopTrack('/music/waves.mp3');
  stopTrack('/music/mysterious-sea-song.mp3');
};

const startAmbientSea = () => {
  if (!musicEnabled) return;
  playTrack('/music/waves.mp3', 0.2);
  playTrack('/music/mysterious-sea-song.mp3', 0.55);
};

export const sounds = {
  musicEnabled: () => musicEnabled,
  setMusicEnabled: (enabled) => {
    musicEnabled = Boolean(enabled);
    if (musicEnabled) {
      startAmbientSea();
    } else {
      stopAmbientSea();
    }
  },
  ambientSea: {
    play: () => {
      startAmbientSea();
    },
    stop: () => stopAmbientSea(),
    playing: () => musicEnabled,
  },
  waves: {
    play: () => {
      if (!musicEnabled) return;
      playTrack('/music/waves.mp3', 0.18);
    },
    stop: () => stopTrack('/music/waves.mp3'),
  },
  journey: {
    play: () => {
      if (!musicEnabled) return;
      playTrack('/music/mysterious-sea-song.mp3', 0.6);
    },
    stop: () => stopTrack('/music/mysterious-sea-song.mp3'),
  },
  click: {
    play: () => {
      const audioContext = getAudioContext();
      if (audioContext?.state === 'suspended') {
        audioContext.resume();
      }
      playTone({ frequency: 480, duration: 0.09, type: 'square', volume: 0.05 });
      playTone({ frequency: 340, duration: 0.12, type: 'triangle', volume: 0.035, spread: 8 });
    },
  },
  typewriter: {
    play: () => {
      const audioContext = getAudioContext();
      if (audioContext?.state === 'suspended') {
        audioContext.resume();
      }
      playTone({ frequency: 660, duration: 0.04, type: 'sine', volume: 0.015 });
    },
  },
};