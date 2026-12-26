/**
 * Детерминированный генератор случайных чисел
 * Позволяет воспроизводить одинаковые последовательности при одном seed
 */
export class SeededRandom {
  constructor(seed) {
    this.seed = seed || Date.now();
    this.initialSeed = this.seed;
  }

  // Генерация следующего числа (0-1)
  next() {
    // Алгоритм линейного конгруэнтного генератора
    this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
    return this.seed / 4294967296;
  }

  // Случайное целое число в диапазоне [min, max]
  range(min, max) {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  // Случайное дробное число [min, max)
  float(min, max) {
    return this.next() * (max - min) + min;
  }

  // Случайный элемент из массива
  element(array) {
    if (!array || array.length === 0) return null;
    const index = this.range(0, array.length - 1);
    return array[index];
  }

  // Случайное булево значение с заданной вероятностью
  boolean(chance = 0.5) {
    return this.next() < chance;
  }

  // Перемешивание массива
  shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = this.range(0, i);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Сброс к начальному seed
  reset() {
    this.seed = this.initialSeed;
  }

  // Получить текущий seed
  getSeed() {
    return this.seed;
  }

  // Установить новый seed
  setSeed(newSeed) {
    this.seed = newSeed;
    this.initialSeed = newSeed;
  }
}

// Глобальный генератор для удобства
export class GameRandom extends SeededRandom {
  constructor(seed) {
    super(seed);
    this.history = [];
  }

  next() {
    const value = super.next();
    this.history.push(value);
    return value;
  }

  // Генерация предмета на основе вероятностей
  generateItem(floor = 1) {
    const roll = this.next();
    let rarity;
    
    if (roll < 0.05) rarity = 'legendary';
    else if (roll < 0.2) rarity = 'rare';
    else if (roll < 0.5) rarity = 'uncommon';
    else rarity = 'common';
    
    return { rarity };
  }

  // Генерация врага
  generateEnemy(floor, deaths) {
    const isBoss = floor % 3 === 0;
    const isElite = !isBoss && this.next() < 0.2;
    
    const type = isBoss ? 'boss' : isElite ? 'elite' : 'normal';
    
    return {
      type,
      scale: 1 + deaths * 0.2 + floor * 0.15,
      isBoss,
      isElite
    };
  }

  // Получить историю случайных чисел
  getHistory() {
    return [...this.history];
  }
}

// Создание генератора на основе строки
export function createSeedFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Конвертация в 32-битное целое
  }
  return Math.abs(hash);
}