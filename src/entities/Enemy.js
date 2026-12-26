import { eventBus } from '../core/EventBus.js';

export class Enemy {
  constructor(config, state) {
    this.id = config.id || 'enemy';
    this.name = config.name || 'Враг';
    this.baseHp = config.baseHp || 60;
    this.maxHp = config.baseHp || 60;
    this.hp = config.baseHp || 60;
    this.damage = config.damage || 10;
    this.buffs = config.buffs || [];
    this.isBoss = config.isBoss || false;
    this.isElite = config.isElite || false;
    this.color = config.color || '#cc0000';
    this.sprite = config.sprite || '👾';
    this.state = state;
    this.abilities = config.abilities || [];
    this.turnCounter = 0;
  }

  scale(scale) {
    this.maxHp = Math.floor(this.baseHp * scale);
    this.hp = this.maxHp;
    this.damage = Math.floor(this.damage * (1 + (scale - 1) * 0.5));
  }

  takeDamage(amount) {
    const armor = this.buffs.includes('🛡 Броня') ? Math.floor(amount * 0.25) : 0;
    const actualDamage = amount - armor;
    
    this.hp -= actualDamage;
    if (this.hp < 0) this.hp = 0;
    
    eventBus.emit('enemy:damaged', { enemy: this, damage: actualDamage });
    
    if (this.hp <= 0) {
      eventBus.emit('enemy:defeated', this);
    }
    
    return actualDamage;
  }

  decideAction(turn) {
    this.turnCounter++;
    
    // Агрессивное поведение
    if (this.hp < this.maxHp * 0.3) {
      // Берсерк - больше урона при низком HP
      return { 
        type: 'attack', 
        damage: Math.floor(this.damage * 1.5) + Math.floor(Math.random() * 10)
      };
    }
    
    if (this.abilities.length > 0 && Math.random() < 0.3) {
      const ability = this.abilities[Math.floor(Math.random() * this.abilities.length)];
      return { type: 'ability', damage: this.damage + 10, ability };
    }
    
    return { 
      type: 'attack', 
      damage: this.damage + Math.floor(Math.random() * 8) 
    };
  }

  addBuff(buff) {
    if (!this.buffs.includes(buff)) {
      this.buffs.push(buff);
    }
  }

  removeBuff(buff) {
    this.buffs = this.buffs.filter(b => b !== buff);
  }
}