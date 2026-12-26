import { eventBus } from '../core/EventBus.js';
import { ITEMS, DROP_TABLES } from '../config/items.js';

export class ItemSystem {
  constructor(state) {
    this.state = state;
  }

  // Использование предмета
  useItem(index) {
    const inventory = this.state.get('player.inventory') || [];
    
    if (index < 0 || index >= inventory.length) {
      return { success: false, message: 'Предмет не найден' };
    }
    
    const item = inventory[index];
    
    if (!item) {
      return { success: false, message: 'Неверный предмет' };
    }
    
    const result = this.applyItemEffect(item);
    
    if (result.success) {
      // Удаляем предмет из инвентаря
      inventory.splice(index, 1);
      this.state.set('player.inventory', [...inventory]);
      
      eventBus.emit('item:used', item);
      this.state.addLog(`Использован предмет: ${item.name}`);
    }
    
    return result;
  }

  // Применение эффекта предмета
  applyItemEffect(item) {
    switch (item.type) {
      case 'heal':
        return this.healEffect(item);
        
      case 'damage':
        return this.damageEffect(item);
        
      case 'buff':
        return this.buffEffect(item);
        
      case 'special':
        return this.specialEffect(item);
        
      default:
        return { success: false, message: 'Неизвестный тип предмета' };
    }
  }

  healEffect(item) {
    const currentHp = this.state.get('player.hp') || 0;
    const maxHp = this.state.get('player.maxHp') || 100;
    
    const healed = Math.min(maxHp - currentHp, item.value);
    this.state.set('player.hp', currentHp + healed);
    
    eventBus.emit('player:healed', { amount: healed });
    
    return { 
      success: true, 
      message: `Восстановлено ${healed} HP`,
      healAmount: healed 
    };
  }

  damageEffect(item) {
    const enemy = this.state.get('enemy');
    
    if (!enemy) {
      return { success: false, message: 'Нет цели для атаки!' };
    }
    
    enemy.hp -= item.value;
    
    eventBus.emit('enemy:damaged', { enemy, damage: item.value });
    
    if (enemy.hp <= 0) {
      eventBus.emit('enemy:defeated', enemy);
    }
    
    return { 
      success: true, 
      message: `Нанесено ${item.value} урона`,
      damage: item.value 
    };
  }

  buffEffect(item) {
    const buffs = item.effects || {};
    const duration = item.duration || 3;
    
    // Применяем каждый эффект
    Object.entries(buffs).forEach(([stat, value]) => {
      if (stat === 'damage') {
        const currentDamage = this.state.get('player.baseDamage');
        this.state.set('player.baseDamage', currentDamage + value);
        
        // Возвращаем через duration ходов
        setTimeout(() => {
          const dmg = this.state.get('player.baseDamage');
          this.state.set('player.baseDamage', Math.max(1, dmg - value));
        }, duration * 10000); // Упрощённо - сброс при следующем забеге
      }
      
      if (stat === 'armor') {
        eventBus.emit('player:buffAdded', { 
          id: 'item_shield', 
          effects: { armor: value }, 
          duration 
        });
      }
    });
    
    return { 
      success: true, 
      message: `${item.name} активирован на ${duration} хода`,
      buffs 
    };
  }

  specialEffect(item) {
    switch (item.effect) {
      case 'revive':
        // Автоматическое возрождение
        this.state.set('player.hasRevive', true);
        return { success: true, message: 'Теперь вы автоматически возродитесь при смерти' };
        
      case 'add_rune':
        // Добавление случайной руны
        const available = this.state.get('runes.available') || [];
        const allRunes = 'ОГНЬЩИТВЕРСТЬМАЖИЗН';
        const newRune = allRunes[Math.floor(Math.random() * allRunes.length)];
        available.push(newRune);
        this.state.set('runes.available', [...available]);
        return { success: true, message: `Получена руна: ${newRune}` };
        
      default:
        return { success: false, message: 'Неизвестный эффект' };
    }
  }

  // Генерация случайного предмета
  generateRandomItem(floor = 1) {
    const roll = Math.random();
    let rarity;
    
    if (roll < 0.6) rarity = 'common';
    else if (roll < 0.85) rarity = 'uncommon';
    else if (roll < 0.95) rarity = 'rare';
    else rarity = 'legendary';
    
    const pool = DROP_TABLES[rarity];
    if (!pool || pool.length === 0) return ITEMS.health_potion;
    
    const itemId = pool[Math.floor(Math.random() * pool.length)];
    const item = ITEMS[itemId];
    
    return item ? { ...item } : ITEMS.health_potion;
  }

  // Добавление предмета в инвентарь
  addItem(item) {
    const inventory = this.state.get('player.inventory') || [];
    
    if (inventory.length >= 10) {
      eventBus.emit('inventory:full');
      return { success: false, message: 'Инвентарь полон!' };
    }
    
    inventory.push({ ...item });
    this.state.set('player.inventory', [...inventory]);
    eventBus.emit('inventory:added', item);
    
    return { success: true, message: `Получено: ${item.name}` };
  }

  // Получение информации о предмете
  getItemInfo(itemId) {
    return ITEMS[itemId] || null;
  }

  // Сортировка инвентаря
  sortInventory() {
    const inventory = this.state.get('player.inventory') || [];
    
    inventory.sort((a, b) => {
      const order = { heal: 1, damage: 2, buff: 3, special: 4 };
      return (order[a.type] || 5) - (order[b.type] || 5);
    });
    
    this.state.set('player.inventory', [...inventory]);
  }
}