import { eventBus } from '../core/EventBus.js';

export class RuneSystem {
  constructor(state) {
    this.state = state;
    this.runeWords = {
      'ОГОНЬ': { damageBonus: 5, message: '✨ +5% урона навсегда!' },
      'ЩИТ': { healPercent: 100, message: '🛡 Полное восстановление HP!' },
      'ВЕТЕР': { speedBonus: 2, message: '💨 +2 скорости атаки!' },
      'ТЬМА': { damage: 50, message: '🌑 50 урона врагу!' }
    };
  }

  placeRune(rune, slotIndex) {
    const slots = this.state.get('runes.slots') || [null, null, null, null];
    const available = this.state.get('runes.available') || [];
    
    if (slotIndex < 0 || slotIndex >= 4) return false;
    
    const runeIndex = available.indexOf(rune);
    if (runeIndex === -1) return false;
    
    // Возвращаем старую руну если слот занят
    if (slots[slotIndex]) {
      available.push(slots[slotIndex]);
    }
    
    slots[slotIndex] = rune;
    available.splice(runeIndex, 1);
    
    this.state.set('runes.slots', [...slots]);
    this.state.set('runes.available', [...available]);
    eventBus.emit('runes:updated');
    return true;
  }

  removeRune(slotIndex) {
    const slots = this.state.get('runes.slots') || [null, null, null, null];
    const available = this.state.get('runes.available') || [];
    
    if (slotIndex < 0 || slotIndex >= 4 || !slots[slotIndex]) return false;
    
    available.push(slots[slotIndex]);
    slots[slotIndex] = null;
    
    this.state.set('runes.slots', [...slots]);
    this.state.set('runes.available', [...available]);
    eventBus.emit('runes:updated');
    return true;
  }

  activate() {
    const slots = this.state.get('runes.slots') || [];
    const word = slots.join('');
    
    if (slots.some(s => !s)) {
      this.state.addLog('❌ Заполните все слоты рун!');
      return null;
    }
    
    const effect = this.runeWords[word];
    
    if (!effect) {
      this.state.addLog('❌ Неизвестная комбинация рун');
      // Очищаем слоты
      const available = this.state.get('runes.available') || [];
      slots.forEach(rune => rune && available.push(rune));
      this.state.set('runes.slots', [null, null, null, null]);
      this.state.set('runes.available', [...available]);
      return null;
    }
    
    // Применяем эффект
    if (effect.damageBonus) {
      const currentDmg = this.state.get('player.baseDamage');
      this.state.set('player.baseDamage', currentDmg + effect.damageBonus);
    }
    
    if (effect.healPercent) {
      this.state.set('player.hp', this.state.get('player.maxHp'));
    }
    
    if (effect.damage) {
      const enemy = this.state.get('enemy');
      if (enemy) {
        enemy.hp -= effect.damage;
        if (enemy.hp <= 0) {
          eventBus.emit('enemy:defeated', enemy);
        }
      }
    }
    
    // Очищаем слоты
    const available = this.state.get('runes.available') || [];
    slots.forEach(rune => rune && available.push(rune));
    this.state.set('runes.slots', [null, null, null, null]);
    this.state.set('runes.available', [...available]);
    
    eventBus.emit('runes:activated', { word, effect });
    return { message: effect.message, word, effect };
  }
}