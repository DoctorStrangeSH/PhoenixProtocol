import { eventBus } from '../core/EventBus.js';

export class Player {
  constructor(state) {
    this.state = state;
    this.buffs = new Map();
    this.stats = {
      battlesWon: 0,
      bossesKilled: 0,
      damageDealt: 0,
      damageTaken: 0
    };
  }

  get hp() {
    return this.state.get('player.hp') || 100;
  }

  set hp(value) {
    const maxHp = this.state.get('player.maxHp') || 100;
    const newHp = Math.max(0, Math.min(maxHp, Math.floor(value)));
    this.state.set('player.hp', newHp);

    eventBus.emit('player:hpChanged', { current: newHp, max: maxHp });

    if (newHp <= 0) {
      eventBus.emit('player:died');
    }
  }

  get maxHp() {
    return this.state.get('player.maxHp') || 100;
  }

  get damage() {
    const base = this.state.get('player.baseDamage') || 12;
    const phoenixFlame = this.state.get('run.phoenixFlame') || 0;
    const bonus = Math.floor(base * (phoenixFlame * 0.01));
    return base + bonus + this.getBuffBonus('damage');
  }

  get critChance() {
    const base = this.state.get('player.critChance') || 0.1;
    return Math.min(0.5, base + this.getBuffBonus('critChance'));
  }

  getBuffBonus(stat) {
    let total = 0;
    this.buffs.forEach(buff => {
      if (buff.effects[stat]) total += buff.effects[stat];
    });
    return total;
  }

  addBuff(id, effects, duration = 3) {
    if (this.buffs.size >= 5) {
      const firstKey = this.buffs.keys().next().value;
      this.buffs.delete(firstKey);
    }

    this.buffs.set(id, { effects, duration, remaining: duration });
    eventBus.emit('player:buffAdded', { id, effects, duration });

    if (duration > 0) {
      const timer = setInterval(() => {
        const buff = this.buffs.get(id);
        if (!buff) { clearInterval(timer); return; }
        buff.remaining--;
        if (buff.remaining <= 0) {
          this.buffs.delete(id);
          clearInterval(timer);
          eventBus.emit('player:buffRemoved', { id });
        }
      }, 1000);
    }
  }

  removeBuff(id) {
    this.buffs.delete(id);
    eventBus.emit('player:buffRemoved', { id });
  }

  hasBuff(id) {
    return this.buffs.has(id);
  }

  takeDamage(amount, source = 'enemy') {
    const armor = this.hasBuff('shield') ? 15 : 0;
    const evade = this.hasBuff('evade') && Math.random() < 0.2;

    if (evade) {
      eventBus.emit('player:evaded');
      return 0;
    }

    const actualDamage = Math.max(0, amount - armor);
    this.hp -= actualDamage;
    this.stats.damageTaken += actualDamage;

    eventBus.emit('player:damaged', { amount: actualDamage, source });
    return actualDamage;
  }

  heal(amount) {
    const oldHp = this.hp;
    this.hp += amount;
    const healed = this.hp - oldHp;
    eventBus.emit('player:healed', { amount: healed });
    return healed;
  }

  dealDamage(baseDamage) {
    let damage = baseDamage;
    const isCrit = Math.random() < this.critChance;

    if (isCrit) {
      damage = Math.floor(damage * 1.5);
    }

    damage += Math.floor(Math.random() * 10);
    this.stats.damageDealt += damage;

    return { damage, isCrit };
  }

  addToInventory(item) {
    const inventory = this.state.get('player.inventory') || [];
    if (inventory.length >= 10) return false;
    inventory.push(item);
    this.state.set('player.inventory', [...inventory]);
    eventBus.emit('inventory:added', item);
    return true;
  }

  useItem(index) {
    const inventory = this.state.get('player.inventory') || [];
    if (index < 0 || index >= inventory.length) return null;

    const item = inventory[index];
    inventory.splice(index, 1);
    this.state.set('player.inventory', [...inventory]);
    eventBus.emit('item:used', item);
    return item;
  }

  getStats() {
    return {
      ...this.stats,
      hp: this.hp,
      maxHp: this.maxHp,
      damage: this.damage,
      critChance: this.critChance,
      buffs: Array.from(this.buffs.keys()),
      inventorySize: (this.state.get('player.inventory') || []).length
    };
  }
}