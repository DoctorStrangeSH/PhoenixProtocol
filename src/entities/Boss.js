import { Enemy } from './Enemy.js';
import { eventBus } from '../core/EventBus.js';

export class Boss extends Enemy {
  constructor(config, state) {
    super({ ...config, isBoss: true }, state);
    this.phases = config.phases || 1;
    this.currentPhase = 1;
    this.phaseThreshold = 0.5;
    this.phaseTwoActivated = false;
    this.canRebirth = config.canRebirth || false;
    this.hasRebirthed = false;
  }

  takeDamage(amount) {
    const actualDamage = super.takeDamage(amount);
    
    // Фаза 2 при 50% HP
    if (this.phases > 1 && !this.phaseTwoActivated && this.hp <= this.maxHp * this.phaseThreshold) {
      this.activatePhaseTwo();
    }
    
    // Возрождение при смерти
    if (this.canRebirth && !this.hasRebirthed && this.hp <= 0) {
      this.rebirth();
      return actualDamage;
    }
    
    return actualDamage;
  }

  activatePhaseTwo() {
    this.phaseTwoActivated = true;
    this.currentPhase = 2;
    this.damage = Math.floor(this.damage * 1.5);
    this.addBuff('🔥 Ярость');
    eventBus.emit('boss:phaseChange', { boss: this, phase: 2 });
  }

  rebirth() {
    this.hasRebirthed = true;
    this.hp = Math.floor(this.maxHp * 0.5);
    this.damage = Math.floor(this.damage * 1.2);
    this.addBuff('🔄 Возрождён');
    eventBus.emit('boss:rebirth', this);
  }

  decideAction(turn) {
    this.turnCounter++;
    
    // Босс использует способности чаще
    if (this.abilities.length > 0 && Math.random() < 0.5) {
      const ability = this.abilities[Math.floor(Math.random() * this.abilities.length)];
      return { 
        type: 'ability', 
        damage: Math.floor(this.damage * 1.3) + Math.floor(Math.random() * 15),
        ability 
      };
    }
    
    return { 
      type: 'attack', 
      damage: this.damage + Math.floor(Math.random() * 12) 
    };
  }
}