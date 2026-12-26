export const ITEMS = {
  // Зелья лечения
  health_potion: {
    id: 'health_potion',
    name: '🧪 Зелье здоровья',
    type: 'heal',
    value: 40,
    rarity: 'common',
    description: 'Восстанавливает 40 HP'
  },
  
  greater_health_potion: {
    id: 'greater_health_potion',
    name: '🧪 Большое зелье',
    type: 'heal',
    value: 75,
    rarity: 'uncommon',
    description: 'Восстанавливает 75 HP'
  },
  
  phoenix_tear: {
    id: 'phoenix_tear',
    name: '💧 Слеза Феникса',
    type: 'heal',
    value: 100,
    rarity: 'rare',
    description: 'Полностью восстанавливает HP'
  },
  
  // Бомбы
  ash_bomb: {
    id: 'ash_bomb',
    name: '💣 Пепельная бомба',
    type: 'damage',
    value: 30,
    rarity: 'common',
    description: 'Наносит 30 урона врагу'
  },
  
  fire_bomb: {
    id: 'fire_bomb',
    name: '💣 Огненная бомба',
    type: 'damage',
    value: 50,
    rarity: 'uncommon',
    description: 'Наносит 50 урона врагу'
  },
  
  // Баффы
  strength_potion: {
    id: 'strength_potion',
    name: '💪 Зелье силы',
    type: 'buff',
    effects: { damage: 8 },
    duration: 3,
    rarity: 'uncommon',
    description: '+8 урона на 3 хода'
  },
  
  shield_scroll: {
    id: 'shield_scroll',
    name: '📜 Свиток щита',
    type: 'buff',
    effects: { armor: 20 },
    duration: 3,
    rarity: 'uncommon',
    description: '+20 брони на 3 хода'
  },
  
  speed_elixir: {
    id: 'speed_elixir',
    name: '⚡ Эликсир скорости',
    type: 'buff',
    effects: { speed: 3 },
    duration: 2,
    rarity: 'rare',
    description: '+3 скорости на 2 хода'
  },
  
  // Особые предметы
  phoenix_feather: {
    id: 'phoenix_feather',
    name: '🪶 Перо Феникса',
    type: 'special',
    effect: 'revive',
    rarity: 'legendary',
    description: 'Автоматическое возрождение при смерти'
  },
  
  rune_shard: {
    id: 'rune_shard',
    name: '🔮 Осколок руны',
    type: 'special',
    effect: 'add_rune',
    rarity: 'rare',
    description: 'Добавляет случайную руну'
  },
};

// Таблицы дропа
export const DROP_TABLES = {
  common: ['health_potion', 'ash_bomb'],
  uncommon: ['greater_health_potion', 'fire_bomb', 'strength_potion', 'shield_scroll'],
  rare: ['phoenix_tear', 'speed_elixir', 'rune_shard'],
  legendary: ['phoenix_feather'],
};