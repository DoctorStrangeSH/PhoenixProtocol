/**
 * Валидаторы данных для PhoenixProtocol
 */

// Валидация HP
export function validateHP(hp, maxHp) {
  if (typeof hp !== 'number' || isNaN(hp)) return maxHp || 100;
  if (hp < 0) return 0;
  if (hp > maxHp) return maxHp;
  return Math.floor(hp);
}

// Валидация урона
export function validateDamage(damage) {
  if (typeof damage !== 'number' || isNaN(damage)) return 0;
  return Math.max(0, Math.floor(damage));
}

// Валидация этажа
export function validateFloor(floor, maxFloors = 10) {
  if (typeof floor !== 'number' || isNaN(floor)) return 1;
  if (floor < 1) return 1;
  if (floor > maxFloors) return maxFloors;
  return Math.floor(floor);
}

// Валидация смертей
export function validateDeaths(deaths, maxDeaths = 10) {
  if (typeof deaths !== 'number' || isNaN(deaths)) return 0;
  if (deaths < 0) return 0;
  if (deaths > maxDeaths) return maxDeaths;
  return Math.floor(deaths);
}

// Валидация искр
export function validateSparks(sparks) {
  if (typeof sparks !== 'number' || isNaN(sparks)) return 0;
  return Math.max(0, Math.floor(sparks));
}

// Валидация пепла
export function validateAsh(ash) {
  if (typeof ash !== 'number' || isNaN(ash)) return 0;
  return Math.max(0, Math.floor(ash));
}

// Валидация инвентаря
export function validateInventory(inventory, maxSize = 10) {
  if (!Array.isArray(inventory)) return [];
  if (inventory.length > maxSize) return inventory.slice(0, maxSize);
  return inventory.filter(item => item !== null && item !== undefined);
}

// Валидация даров
export function validateGifts(gifts, maxGifts = 5) {
  if (!Array.isArray(gifts)) return [];
  if (gifts.length > maxGifts) return gifts.slice(0, maxGifts);
  return gifts.filter(gift => gift && gift.id);
}

// Валидация рунных слотов
export function validateRuneSlots(slots, maxSlots = 4) {
  if (!Array.isArray(slots)) return new Array(maxSlots).fill(null);
  if (slots.length !== maxSlots) {
    const newSlots = new Array(maxSlots).fill(null);
    slots.forEach((rune, i) => {
      if (i < maxSlots) newSlots[i] = rune || null;
    });
    return newSlots;
  }
  return slots.map(rune => rune || null);
}

// Валидация имени игрока
export function validatePlayerName(name) {
  if (!name || typeof name !== 'string') return 'Феникс';
  const trimmed = name.trim();
  if (trimmed.length === 0) return 'Феникс';
  if (trimmed.length > 20) return trimmed.substring(0, 20);
  // Удаляем потенциально опасные символы
  return trimmed.replace(/[<>{}]/g, '');
}

// Валидация seed
export function validateSeed(seed) {
  if (!seed) return Date.now().toString();
  if (typeof seed === 'number') return seed.toString();
  if (typeof seed === 'string' && seed.length > 0) return seed;
  return Date.now().toString();
}

// Валидация шанса (0-1)
export function validateChance(chance, defaultValue = 0.1) {
  if (typeof chance !== 'number' || isNaN(chance)) return defaultValue;
  return Math.min(1, Math.max(0, chance));
}

// Валидация кулдауна
export function validateCooldown(cooldown, defaultValue = 2) {
  if (typeof cooldown !== 'number' || isNaN(cooldown)) return defaultValue;
  return Math.max(0, Math.floor(cooldown));
}

// Валидация баффов
export function validateBuffs(buffs, maxBuffs = 5) {
  if (!Array.isArray(buffs)) return [];
  if (buffs.length > maxBuffs) return buffs.slice(0, maxBuffs);
  return buffs.filter(buff => buff && typeof buff === 'string');
}

// Валидация всего состояния игры
export function validateGameState(state) {
  const issues = [];
  
  if (!state) {
    issues.push('Состояние игры отсутствует');
    return { valid: false, issues };
  }
  
  // Проверка игрока
  if (state.player) {
    if (state.player.hp < 0) issues.push('HP игрока меньше 0');
    if (state.player.hp > state.player.maxHp) issues.push('HP игрока больше максимума');
    if (state.player.baseDamage < 1) issues.push('Урон игрока меньше 1');
  } else {
    issues.push('Данные игрока отсутствуют');
  }
  
  // Проверка врага
  if (state.enemy) {
    if (state.enemy.hp < 0) issues.push('HP врага меньше 0');
    if (state.enemy.hp > state.enemy.maxHp) issues.push('HP врага больше максимума');
  }
  
  // Проверка забега
  if (state.run) {
    if (state.run.deaths < 0) issues.push('Отрицательное количество смертей');
    if (state.run.deaths > 10) issues.push('Смертей больше 10');
    if (state.run.circle < 1) issues.push('Круг меньше 1');
    if (state.run.circle > 10) issues.push('Круг больше 10');
  }
  
  return {
    valid: issues.length === 0,
    issues
  };
}

// Автоисправление состояния
export function autoFixState(state) {
  if (!state) return state;
  
  if (state.player) {
    state.player.hp = validateHP(state.player.hp, state.player.maxHp);
    state.player.maxHp = Math.max(50, state.player.maxHp || 100);
    state.player.baseDamage = Math.max(5, state.player.baseDamage || 12);
    state.player.inventory = validateInventory(state.player.inventory);
    state.player.gifts = validateGifts(state.player.gifts);
  }
  
  if (state.enemy) {
    state.enemy.hp = validateHP(state.enemy.hp, state.enemy.maxHp);
    state.enemy.maxHp = Math.max(10, state.enemy.maxHp || 60);
  }
  
  if (state.run) {
    state.run.deaths = validateDeaths(state.run.deaths);
    state.run.circle = validateFloor(state.run.circle);
    state.run.ash = validateAsh(state.run.ash);
    state.run.phoenixFlame = Math.max(0, state.run.phoenixFlame || 0);
  }
  
  if (state.meta) {
    state.meta.sparks = validateSparks(state.meta.sparks);
    state.meta.altarLevel = Math.max(1, state.meta.altarLevel || 1);
  }
  
  return state;
}

// Проверка на читерство (подозрительные значения)
export function detectCheating(state) {
  const warnings = [];
  
  if (state.meta && state.meta.sparks > 10000) {
    warnings.push('Подозрительно много искр');
  }
  
  if (state.player && state.player.baseDamage > 100) {
    warnings.push('Подозрительно высокий урон');
  }
  
  if (state.player && state.player.maxHp > 500) {
    warnings.push('Подозрительно много HP');
  }
  
  if (state.run && state.run.ash > 1000) {
    warnings.push('Подозрительно много пепла');
  }
  
  return {
    suspicious: warnings.length > 0,
    warnings
  };
}