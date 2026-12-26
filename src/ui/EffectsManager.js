export class EffectsManager {
  constructor() {
    this.fireworksInstance = null;
  }

  playDeathEffect() {
    document.body.style.animation = 'flash 0.5s ease';
    setTimeout(() => document.body.style.animation = '', 500);
  }

  playVictoryEffect() {
    this.launchFireworks();
  }

  playReviveEffect() {
    document.body.style.animation = 'flash 0.5s ease';
    setTimeout(() => document.body.style.animation = '', 500);
  }

  playCombatStartEffect() {
    console.log('Combat started!');
  }

  playEnemyDeathEffect(isBoss = false) {
    if (isBoss) {
      this.launchFireworks();
    }
  }

  playBossAppearEffect() {
    document.body.style.animation = 'shake 0.5s ease';
    setTimeout(() => document.body.style.animation = '', 500);
  }

  playRuneEffect() {
    console.log('Rune activated!');
  }

  playFloorTransition() {
    console.log('Floor transition');
  }

  playStartEffect() {
    console.log('Game started');
  }

  launchFireworks() {
    const container = document.getElementById('fireworks-container');
    if (!container || !window.Fireworks) return;
    
    if (this.fireworksInstance) {
      this.fireworksInstance.stop();
    }
    
    this.fireworksInstance = new Fireworks(container, {
      rocketsPoint: 50,
      speed: 3,
      particles: 100,
      explosion: 8
    });
    
    this.fireworksInstance.start();
    
    setTimeout(() => {
      this.fireworksInstance?.stop();
    }, 3000);
  }
}