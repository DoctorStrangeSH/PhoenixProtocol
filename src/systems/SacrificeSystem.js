import { eventBus } from '../core/EventBus.js';
import { SACRIFICES } from '../config/constants.js';

export class SacrificeSystem {
  constructor(state) {
    this.state = state;
    this.sacrificesMade = [];
    this.currentSacrifice = null;
  }

  init() {
    eventBus.on('sacrifice:apply', (type) => this.applySacrifice(type));
  }

  // Применение жертвы
  applySacrifice(type) {
    const sacrifice = SACRIFICES[type];
    
    if (!sacrifice) {
      return { success: false, message: 'Неизвестный тип жертвы' };
    }

    // Проверка возможности
    if (type === 'free') {
      const freeRevives = this.state.get('meta.upgrades.revive') || 0;
      if (freeRevives <= 0) {
        return { success: false, message: 'Нет бесплатных возрождений' };
      }
    }

    if (type === 'gift') {
      const gifts = this.state.get('player.gifts') || [];
      if (gifts.length === 0) {
        return { success: false, message: 'Нет даров для жертвы' };
      }
    }

    // Применяем штраф
    const result = this.executeSacrifice(type, sacrifice);
    
    if (result.success) {
      this.sacrificesMade.push({
        type,
        timestamp: Date.now(),
        description: sacrifice.description
      });
      
      this.currentSacrifice = type;
      this.state.set('run.sacrifice', sacrifice.name);
      
      eventBus.emit('sacrifice:applied', { type, sacrifice, result });
    }

    return result;
  }

  executeSacrifice(type, sacrifice) {
    switch (type) {
      case 'maxHp': {
        const currentMaxHp = this.state.get('player.maxHp');
        const newMaxHp = Math.floor(currentMaxHp * 0.8);
        this.state.set('player.maxHp', newMaxHp);
        this.state.set('player.hp', newMaxHp);
        return { 
          success: true, 
          penalty: `HP снижен с ${currentMaxHp} до ${newMaxHp}`,
          newMaxHp 
        };
      }
      
      case 'ash': {
        const lostAsh = this.state.get('run.ash') || 0;
        this.state.set('run.ash', 0);
        return { 
          success: true, 
          penalty: `Потеряно ${lostAsh} пепла`,
          lostAsh 
        };
      }
      
      case 'gift': {
        const gifts = this.state.get('player.gifts') || [];
        if (gifts.length === 0) {
          return { success: false, message: 'Нет даров' };
        }
        
        const removedGift = gifts.pop();
        this.state.set('player.gifts', [...gifts]);
        return { 
          success: true, 
          penalty: `Потерян дар: ${removedGift.name}`,
          removedGift 
        };
      }
      
      case 'free': {
        const freeRevives = this.state.get('meta.upgrades.revive') || 0;
        if (freeRevives <= 0) {
          return { success: false, message: 'Нет бесплатных возрождений' };
        }
        
        this.state.set('meta.upgrades.revive', freeRevives - 1);
        return { 
          success: true, 
          penalty: 'Бесплатное возрождение использовано',
          remaining: freeRevives - 1
        };
      }
      
      default:
        return { success: false, message: 'Неизвестный тип жертвы' };
    }
  }

  // Получить доступные жертвы
  getAvailableSacrifices() {
    const sacrifices = [];
    
    for (const [type, info] of Object.entries(SACRIFICES)) {
      const available = this.isSacrificeAvailable(type);
      
      sacrifices.push({
        type,
        name: info.name,
        description: info.description,
        available,
        disabled: !available
      });
    }
    
    return sacrifices;
  }

  isSacrificeAvailable(type) {
    switch (type) {
      case 'free':
        return (this.state.get('meta.upgrades.revive') || 0) > 0;
      case 'gift':
        return (this.state.get('player.gifts') || []).length > 0;
      case 'ash':
        return (this.state.get('run.ash') || 0) > 0;
      case 'maxHp':
        return true; // Всегда доступно
      default:
        return false;
    }
  }

  // История жертв
  getSacrificeHistory() {
    return [...this.sacrificesMade];
  }

  // Текущая жертва
  getCurrentSacrifice() {
    return this.currentSacrifice;
  }

  // Сброс
  reset() {
    this.sacrificesMade = [];
    this.currentSacrifice = null;
    this.state.set('run.sacrifice', null);
  }
}