/**
 * Математические утилиты для PhoenixProtocol
 */

// Ограничение значения между min и max
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// Случайное целое число в диапазоне [min, max]
export function randomRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Случайное дробное число в диапазоне [min, max)
export function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

// Линейная интерполяция
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Плавная интерполяция (easing)
export function smoothLerp(a, b, t) {
  const smoothT = t * t * (3 - 2 * t);
  return lerp(a, b, smoothT);
}

// Расчёт урона с учётом всех модификаторов
export function calculateDamage(baseDamage, modifiers = {}) {
  let damage = baseDamage;
  
  // Крит
  if (modifiers.isCrit) {
    damage *= (modifiers.critMultiplier || 1.5);
  }
  
  // Баффы
  if (modifiers.damageBuff) {
    damage += modifiers.damageBuff;
  }
  
  // Броня цели
  if (modifiers.armor) {
    damage = Math.max(0, damage - modifiers.armor);
  }
  
  // Сопротивление (в процентах)
  if (modifiers.resistance) {
    damage *= (1 - modifiers.resistance);
  }
  
  // Разброс урона (±10%)
  const variance = damage * 0.1;
  damage += randomFloat(-variance, variance);
  
  return Math.floor(Math.max(1, damage));
}

// Расчёт HP врага в зависимости от этажа и смертей
export function scaleEnemyHP(baseHp, floor, deaths, isBoss = false) {
  let scaled = baseHp;
  
  // Масштабирование от этажа
  scaled *= (1 + (floor - 1) * 0.15);
  
  // Масштабирование от смертей
  scaled *= (1 + deaths * 0.2);
  
  // Бонус для боссов
  if (isBoss) {
    scaled *= 2.5;
  }
  
  return Math.floor(scaled);
}

// Расчёт награды в пепле
export function calculateAshReward(baseAsh, floor, isBoss = false) {
  let reward = baseAsh + Math.floor(Math.random() * 10);
  
  // Бонус за этаж
  reward += Math.floor(floor * 2);
  
  // Бонус за босса
  if (isBoss) {
    reward += 30;
  }
  
  return reward;
}

// Расчёт награды в искрах
export function calculateSparkReward(baseSparks, floor, isBoss = false) {
  let reward = baseSparks + Math.floor(Math.random() * 5);
  
  reward += Math.floor(floor * 1.5);
  
  if (isBoss) {
    reward += 25;
  }
  
  return reward;
}

// Процент от значения
export function percentOf(value, percent) {
  return Math.floor(value * (percent / 100));
}

// Шанс события (true с вероятностью chance)
export function rollChance(chance) {
  return Math.random() < chance;
}

// Получить случайный элемент из массива
export function randomElement(array) {
  if (!array || array.length === 0) return null;
  return array[Math.floor(Math.random() * array.length)];
}

// Перемешивание массива (Fisher-Yates)
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Взвешенный случайный выбор
export function weightedRandom(items, weights) {
  if (!items || !weights || items.length !== weights.length) return null;
  
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;
  
  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) return items[i];
  }
  
  return items[items.length - 1];
}

// Генерация числа с нормальным распределением (Box-Muller)
export function normalRandom(mean = 0, stdDev = 1) {
  let u1 = 0, u2 = 0;
  while (u1 === 0) u1 = Math.random();
  while (u2 === 0) u2 = Math.random();
  
  const normal = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return normal * stdDev + mean;
}

// Форматирование числа с разделителями
export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Конвертация градусов в радианы
export function degToRad(degrees) {
  return degrees * (Math.PI / 180);
}

// Дистанция между двумя точками
export function distance(x1, y1, x2, y2) {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}