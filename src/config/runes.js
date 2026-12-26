export const RUNE_WORDS = {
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
  'ЖИЗНЬ': {
    maxHpBonus: 10,
    description: '❤️ +10 к максимальному HP',
    type: 'permanent',
    message: '❤️ Руны: ЖИЗНЬ (+10 HP)'
  },
  'МОЩЬ': {
    damageBonus: 3,
    healAmount: 20,
    description: '⚡ +3 урона и +20 HP',
    type: 'instant',
    message: '⚡ Руны: МОЩЬ (+3 урона, +20 HP)'
  },
  'ПЕПЕЛ': {
    ashBonus: 30,
    description: '🪶 +30 Пепла',
    type: 'instant',
    message: '🪶 Руны: ПЕПЕЛ (+30 Пепла)'
  },
};

export const ALL_RUNES = [
  'О', 'Г', 'Н', 'Ь',  // ОГОНЬ
  'Щ', 'И', 'Т',       // ЩИТ
  'В', 'Е', 'Т', 'Р',  // ВЕТЕР
  'Т', 'Ь', 'М', 'А',  // ТЬМА
  'С', 'В', 'Е', 'Т',  // СВЕТ
  'Ж', 'И', 'З', 'Н',  // ЖИЗНЬ
  'М', 'О', 'Щ', 'Ь',  // МОЩЬ
  'П', 'Е', 'П', 'Л',  // ПЕПЕЛ
];

export const RUNE_COMBINATIONS = {
  'ОГОНЬ': ['О', 'Г', 'Н', 'Ь'],
  'ЩИТ': ['Щ', 'И', 'Т'],
  'ВЕТЕР': ['В', 'Е', 'Т', 'Е', 'Р'],
  'ТЬМА': ['Т', 'Ь', 'М', 'А'],
  'СВЕТ': ['С', 'В', 'Е', 'Т'],
  'ЖИЗНЬ': ['Ж', 'И', 'З', 'Н', 'Ь'],
  'МОЩЬ': ['М', 'О', 'Щ', 'Ь'],
  'ПЕПЕЛ': ['П', 'Е', 'П', 'Е', 'Л'],
};