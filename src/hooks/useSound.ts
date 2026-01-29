import { useCallback } from 'react';

export const useSound = () => {
  const playTone = useCallback((freq: number, type: 'sine' | 'triangle' | 'square', duration: number, volume: number = 0.1) => {
    // Safety check for SSR or environments without AudioContext
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }, []);

  const playClick = () => playTone(800, 'sine', 0.1, 0.05); // Soft Interaction
  const playHover = () => playTone(400, 'triangle', 0.05, 0.02); // Subtle Tick
  
  const playSuccess = () => { // Nice Ascending Chime
    setTimeout(() => playTone(600, 'sine', 0.2, 0.1), 0);
    setTimeout(() => playTone(800, 'sine', 0.2, 0.1), 100);
  };
  
  const playError = () => { // Low "Thud" Alert
    playTone(150, 'square', 0.3, 0.1); 
  };
  
  const playRun = () => { // Futuristic "Computing" Sweep
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.frequency.setValueAtTime(200, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.3);
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  };

  return { playClick, playHover, playSuccess, playError, playRun };
};