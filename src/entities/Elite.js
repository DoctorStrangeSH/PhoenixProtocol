import { Enemy } from './Enemy.js';
import { eventBus } from '../core/EventBus.js';

export class Elite extends Enemy {
  constructor(config, state) {
    super({ ...config, isElite: true }, state);
    
    // Усиление для элитных врагов
    this.maxHp = Math.floor(this.baseHp * 1.5);
    this.hp = this.maxHp;
    this.damage = Math.floor(this.damage * 1.3);
    
    // Дополнительные способности
    this.eliteAbilities = config.eliteAbilities || ['elite_rage'];
    this.hasEnrage = true;
    this.enraged = false;
  }

  takeDamage(amount) {
    const actualDamage = super.takeDamage(amount);
    
    // Элитные враги впадают в ярость при 30% HP
    if (this.hasEnrage && !this.enraged && this.hp <= this.maxHp * 0.3) {
      this.enrage();
    }
    
    return actualDamage;
  }

  enrage() {
    this.enraged = true;
    this.damage = Math.floor(this.damage * 1.5);
    this.addBuff('💢 Ярость');
    eventBus.emit('elite:enraged', this);
  }

  decideAction(turn) {
    this.turnCounter++;
    
    if (this.enraged) {
      // В ярости атакует чаще и сильнее
      return { 
        type: 'attack', 
        damage: Math.floor(this.damage * 1.3) + Math.floor(Math.random() * 15)
      };
    }
    
    if (this.abilities.length > 0 && Math.random() < 0.4) {
      const ability = this.abilities[Math.floor(Math.random() * this.abilities.length)];
      return { 
        type: 'ability', 
        damage: Math.floor(this.damage * 1.2) + Math.floor(Math.random() * 10),
        ability 
      };
    }
    
    return { 
      type: 'attack', 
      damage: this.damage + Math.floor(Math.random() * 10) 
    };
  }

  // Увеличенные награды за элитного врага
  getRewards() {
    return {
      ash: 25,
      sparks: 15,
      itemChance: 0.5
    };
  }
}