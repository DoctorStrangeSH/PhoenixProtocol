import { eventBus } from '../core/EventBus.js';
import { ALTAR } from '../config/constants.js';

export class AltarSystem {
  constructor(state) {
    this.state = state;
    this.upgrades = ALTAR.UPGRADES;
  }

  init() {
    eventBus.on('altar:upgrade', (type) => this.buyUpgrade(type));
  }

  buyUpgrade(type) {
    const upgrade = this.upgrades[type];
    if (!upgrade) {
      console.warn(`Улучшение ${type} не найдено`);
      return { success: false, message: 'Улучшение не найдено' };
    }

    const currentLevel = this.state.get(`meta.upgrades.${type}`) || 0;
    
    // Проверка максимального уровня
    if (currentLevel >= (upgrade.maxLevel || 10)) {
      return { success: false, message: 'Достигнут максимальный уровень!' };
    }

    // Расчёт стоимости (растёт с уровнем)
    const cost = upgrade.cost * (currentLevel + 1);
    const sparks = this.state.get('meta.sparks') || 0;

    if (sparks < cost) {
      return { 
        success: false, 
        message: `Недостаточно искр! Нужно ${cost}, есть ${sparks}` 
      };
    }

    // Списываем искры
    this.state.set('meta.sparks', sparks - cost);
    
    // Повышаем уровень
    this.state.set(`meta.upgrades.${type}`, currentLevel + 1);
    
    // Повышаем общий уровень алтаря
    const altarLevel = (this.state.get('meta.altarLevel') || 1) + 1;
    this.state.set('meta.altarLevel', altarLevel);
    
    // Применяем улучшение сразу
    this.applyUpgrade(type, upgrade);

    eventBus.emit('altar:upgraded', { 
      type, 
      level: currentLevel + 1,
      cost 
    });
    
    this.state.addLog(`🪶 Алтарь улучшен! ${upgrade.description}`);

    return { 
      success: true, 
      message: `${upgrade.description} (уровень ${currentLevel + 1})`,
      newLevel: currentLevel + 1,
      cost 
    };
  }

  applyUpgrade(type, upgrade) {
    switch (type) {
      case 'maxHp':
        const currentMaxHp = this.state.get('player.maxHp') || 100;
        this.state.set('player.maxHp', currentMaxHp + upgrade.value);
        this.state.set('player.hp', currentMaxHp + upgrade.value);
        break;
        
      case 'damage':
        const currentDamage = this.state.get('player.baseDamage') || 12;
        this.state.set('player.baseDamage', currentDamage + upgrade.value);
        break;
        
      case 'critChance':
        const currentCrit = this.state.get('player.critChance') || 0.1;
        this.state.set('player.critChance', Math.min(0.5, currentCrit + upgrade.value));
        break;
        
      case 'startGift':
        // Применяется при старте нового забега
        break;
        
      case 'revive':
        // Увеличивает количество бесплатных возрождений
        break;
        
      case 'startAsh':
        // Применяется при старте нового забега
        break;
    }
  }

  getUpgradeInfo(type) {
    const upgrade = this.upgrades[type];
    if (!upgrade) return null;
    
    const currentLevel = this.state.get(`meta.upgrades.${type}`) || 0;
    const maxLevel = upgrade.maxLevel || 10;
    const cost = upgrade.cost * (currentLevel + 1);
    const sparks = this.state.get('meta.sparks') || 0;
    
    return {
      type,
      name: upgrade.description,
      currentLevel,
      maxLevel,
      cost,
      canAfford: sparks >= cost && currentLevel < maxLevel,
      isMaxed: currentLevel >= maxLevel
    };
  }

  getAllUpgrades() {
    return Object.keys(this.upgrades).map(type => this.getUpgradeInfo(type));
  }

  getAltarLevel() {
    return this.state.get('meta.altarLevel') || 1;
  }

  getTotalSparks() {
    return this.state.get('meta.sparks') || 0;
  }
}