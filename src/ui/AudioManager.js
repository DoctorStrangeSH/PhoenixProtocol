export class AudioManager {
  constructor() {
    this.enabled = true;
    this.audioContext = null;
  }

  initAudio() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.log('Audio not supported');
    }
  }

  playSound(name) {
    if (!this.enabled || !this.audioContext) return;
    
    // Простые звуки через осциллятор
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    
    gain.gain.value = 0.1;
    
    switch (name) {
      case 'attack':
        osc.frequency.value = 440;
        osc.type = 'square';
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.1);
        break;
      case 'death':
        osc.frequency.value = 300;
        osc.type = 'sawtooth';
        osc.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.5);
        break;
      case 'victory':
        [523, 659, 784].forEach((freq, i) => {
          const o = this.audioContext.createOscillator();
          const g = this.audioContext.createGain();
          o.connect(g);
          g.connect(this.audioContext.destination);
          o.frequency.value = freq;
          g.gain.value = 0.1;
          g.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + i * 0.2 + 0.3);
          o.start(this.audioContext.currentTime + i * 0.2);
          o.stop(this.audioContext.currentTime + i * 0.2 + 0.3);
        });
        break;
      case 'item':
        osc.frequency.value = 660;
        osc.type = 'sine';
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.15);
        break;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && !this.audioContext) {
      this.initAudio();
    }
  }
}