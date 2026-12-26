export const BALANCE = {
  // Масштабирование сложности
  difficultyScaling: 1.2,      // Множитель сложности за этаж
  deathScaling: 1.15,          // Множитель сложности за смерть
  bossMultiplier: 2.5,         // Множитель HP боссов
  eliteChance: 0.2,            // Шанс элитного врага
  
  // Награды
  baseAshReward: 10,           // Базовый пепел за победу
  bossAshBonus: 30,            // Бонус пепла за босса
  baseSparkReward: 5,          // Базовые искры за победу
  bossSparkBonus: 25,          // Бонус искр за босса
  victorySparks: 100,          // Искры за победу в забеге
  
  // Шансы
  itemDropChance: 0.4,         // Шанс выпадения предмета
  critBaseChance: 0.1,         // Базовый шанс крита
  dodgeChance: 0.15,           // Шанс уклонения
  
  // Лимиты
  maxInventorySize: 10,        // Максимальный инвентарь
  maxGifts: 5,                 // Максимум даров
  maxBuffs: 5,                 // Максимум баффов
  maxRuneSlots: 4,             // Слотов для рун
  
  // Тайминги (в миллисекундах)
  enemyTurnDelay: 500,         // Задержка перед ходом врага
  floorTransitionDelay: 1500,  // Задержка между этажами
  deathAnimationTime: 1000,    // Длительность анимации смерти
};