// Synthesizes cute chimes and background music using Web Audio API
class AudioHelper {
  constructor() {
    this.ctx = null;
    this.backgroundInterval = null;
    this.isPlaying = false;
    this.currentTempo = 0.25; // seconds per note
    this.notes = [
      // Ambient soft chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G7)
      // Represented by frequencies (Hz)
      // Cmaj7
      261.63, 329.63, 392.00, 493.88,
      // Am7
      220.00, 261.63, 329.63, 392.00,
      // Fmaj7
      174.61, 220.00, 261.63, 329.63,
      // G7
      196.00, 246.94, 293.66, 349.23
    ];
    this.noteIndex = 0;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a single soft crystal bell/chime note
  playChimeNode(freq, startTime, duration = 1.5, type = 'sine') {
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    
    // Add a tiny bit of vibrato or frequency glide for magic feel
    osc.frequency.exponentialRampToValueAtTime(freq * 1.005, startTime + duration);
    
    // Smooth bell-like envelope
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(0.25, startTime + 0.05); // quick attack
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration); // slow decay
    
    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  // Play the magical splash chime sound effect
  playMagicSplash() {
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    
    // Quick ascending scale of soft chimes for a magical opening feeling
    const scale = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    scale.forEach((freq, idx) => {
      this.playChimeNode(freq, now + idx * 0.08, 2.0, 'triangle');
      // Overlap with a sine wave for warmth
      this.playChimeNode(freq * 1.5, now + idx * 0.08 + 0.02, 1.5, 'sine');
    });
  }

  // Toggle background ambient chime arpeggiator
  toggleBackgroundMusic(onStateChange) {
    this.init();
    if (this.isPlaying) {
      this.stopBackgroundMusic();
      if (onStateChange) onStateChange(false);
    } else {
      this.startBackgroundMusic();
      if (onStateChange) onStateChange(true);
    }
  }

  startBackgroundMusic() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    
    const scheduleNextNotes = () => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      
      // Schedule 4 notes ahead in a cute pattern
      for (let i = 0; i < 4; i++) {
        const schedTime = now + i * 0.45;
        const currentFreq = this.notes[this.noteIndex];
        
        // Play soft chime arpeggio
        this.playChimeNode(currentFreq, schedTime, 2.5, 'sine');
        
        // Advance index
        this.noteIndex = (this.noteIndex + 1) % this.notes.length;
      }
    };

    // Schedule immediately, then run interval
    scheduleNextNotes();
    this.backgroundInterval = setInterval(scheduleNextNotes, 1800);
  }

  stopBackgroundMusic() {
    this.isPlaying = false;
    if (this.backgroundInterval) {
      clearInterval(this.backgroundInterval);
      this.backgroundInterval = null;
    }
  }
}

export const audio = new AudioHelper();
export default audio;
