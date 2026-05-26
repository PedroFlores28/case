/**
 * AETHER STUDIO - NATIVE MECHANICAL HAPTIC SOUND SYNTHESIZER
 * 
 * Genera clics y estampados realistas en tiempo real mediante Web Audio API.
 * Evita la descarga de archivos de audio .mp3/.wav lentos y pesados.
 */

let audioCtx = null;
let soundEnabled = true;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const setSoundEnabled = (enabled) => {
  soundEnabled = enabled;
};

export const isSoundEnabled = () => {
  return soundEnabled;
};

// Clic Mecánico - Usado para botones, selectores y cambios de menú rápidos
export const playMechanicalClick = () => {
  if (!soundEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1300, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.04);
    
    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (error) {
    console.warn("Audio clicks could not play due to user interaction policy:", error);
  }
};

// Impacto sordo (Stamp Thud) - Usado para simular la presión hidráulica de un grabado sobre cuero
export const playStampThud = () => {
  if (!soundEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.14);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(160, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.18);
  } catch (error) {
    console.warn("Audio thud could not play due to user interaction policy:", error);
  }
};
