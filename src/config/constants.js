export const GAME = {
  VERSION: '2.0.0',
  NAME: 'Phoenix Protocol',
  MAX_FLOORS: 10,
  MAX_DEATHS: 10,
  BOSS_INTERVAL: 3,
  STARTING_ASH: 10,
};

export const CANVAS = {
  WIDTH: 600,
  HEIGHT: 400,
  BG_COLOR: '#0d0d0d',
};

export const PLAYER = {
  BASE_HP: 100,
  BASE_MAX_HP: 100,
  BASE_DAMAGE: 12,
  DAMAGE_RANGE: 10,
  CRIT_CHANCE: 0.1,
  CRIT_MULTIPLIER: 1.5,
  INVENTORY_SIZE: 10,
  BUFF_LIMIT: 5,
  BASE_NAME: 'Феникс',
};

export const ENEMY_CONFIG = {
  SCALE_PER_DEATH: 0.2,
  SCALE_PER_FLOOR: 0.15,
  BOSS_HP_MULTIPLIER: 2.5,
  ELITE_HP_MULTIPLIER: 1.5,
  ELITE_CHANCE: 0.2,
};

export const ALTAR = {
  UPGRADES: {
    maxHp: { 
      cost: 50, 
      stat: 'maxHp', 
      value: 10, 
      description: '❤️ +10% HP',
      maxLevel: 10 
    },
    damage: { 
      cost: 75, 
      stat: 'baseDamage', 
      value: 2, 
      description: '⚔️ +2 Урона',
      maxLevel: 15 
    },
    critChance: { 
      cost: 100, 
      stat: 'critChance', 
      value: 0.05, 
      description: '💥 +5% Крит',
      maxLevel: 10 
    },
    startGift: { 
      cost: 150, 
      stat: 'startGift', 
      value: 1, 
      description: '🎁 +1 Дар',
      maxLevel: 3 
    },
    revive: { 
      cost: 200, 
      stat: 'freeRevives', 
      value: 1, 
      description: '🆓 Бесплатное возрождение',
      maxLevel: 5 
    },
    startAsh: { 
      cost: 75, 
      stat: 'startAsh', 
      value: 10, 
      description: '🪶 +10 Пепла',
      maxLevel: 10 
    },
  }
};

export const RUNES = {
  SLOTS: 4,
  AVAILABLE: ['О', 'Г', 'Н', 'Ь', 'Щ', 'И', 'Т', 'В', 'Е', 'Р', 'С', 'Т'],
  WORDS: {
    'ОГОНЬ': { 
      damageBonus: 5, 
      description: '🔥 +5 к урону навсегда',
      type: 'permanent',
      message: '✨ Руны: ОГОНЬ (+5 урона)'
    },
    'ЩИТ': { 
      healPercent: 100, 
      description: '🛡 Полное восстановление HP',
      type: 'instant',
      message: '🛡 Руны: ЩИТ (HP восстановлено)'
    },
    'ВЕТЕР': { 
      speedBonus: 2, 
      description: '💨 +2 к скорости',
      type: 'permanent',
      message: '💨 Руны: ВЕТЕР (+2 скорости)'
    },
    'ТЬМА': { 
      damage: 50, 
      description: '🌑 50 урона врагу',
      type: 'instant',
      message: '🌑 Руны: ТЬМА (50 урона врагу)'
    },
    'СВЕТ': { 
      sparks: 25, 
      description: '✨ +25 Искр',
      type: 'instant',
      message: '✨ Руны: СВЕТ (+25 Искр)'
    },
  }
};

export const SACRIFICES = {
  maxHp: {
    name: 'Max HP',
    description: '-20% максимального HP',
    penalty: 'maxHp'
  },
  ash: {
    name: 'Весь Пепел',
    description: 'Потеря всего пепла',
    penalty: 'ash'
  },
  gift: {
    name: 'Дар',
    description: 'Потеря случайного дара',
    penalty: 'gift'
  },
  free: {
    name: 'Бесплатно',
    description: 'Без потерь (ограничено)',
    penalty: 'free'
  }
};

export const GAME_CONFIG = {
  MAX_FLOORS: 10,
  MAX_DEATHS: 10,
  STARTING_ASH: 10,
};