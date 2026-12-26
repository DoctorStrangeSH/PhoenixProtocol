export const AI_PATTERNS = {
  AGGRESSIVE: 'aggressive',
  DEFENSIVE: 'defensive',
  BERSERK: 'berserk',
  TACTICAL: 'tactical',
  SUPPORT: 'support',
};

export const ENEMIES = {
  // Обычные враги
  ash_spirit: {
    id: 'ash_spirit',
    name: 'Пепельный дух',
    baseHp: 60,
    damage: 8,
    speed: 1,
    abilities: [],
    buffs: [],
    ai: 'aggressive',
    sprite: '👻',
    color: '#cc0000',
    isBoss: false,
    isElite: false,
    description: 'Призрак, рождённый из пепла'
  },
  
  fire_golem: {
    id: 'fire_golem',
    name: 'Огненный голем',
    baseHp: 90,
    damage: 12,
    speed: 0.7,
    abilities: ['smash'],
    buffs: ['🛡 Броня (25%)'],
    ai: 'defensive',
    sprite: '🗿',
    color: '#ff6600',
    isBoss: false,
    isElite: false,
    description: 'Медленный, но защищённый'
  },
  
  shadow_wraith: {
    id: 'shadow_wraith',
    name: 'Теневой призрак',
    baseHp: 70,
    damage: 14,
    speed: 1.5,
    abilities: ['shadow_step'],
    buffs: ['👻 Уклонение (20%)'],
    ai: 'tactical',
    sprite: '👤',
    color: '#663399',
    isBoss: false,
    isElite: false,
    description: 'Быстрый и уклончивый'
  },
  
  ash_warrior: {
    id: 'ash_warrior',
    name: 'Пепельный воин',
    baseHp: 80,
    damage: 10,
    speed: 1,
    abilities: [],
    buffs: [],
    ai: 'aggressive',
    sprite: '💀',
    color: '#999999',
    isBoss: false,
    isElite: false,
    description: 'Воитель из пепла'
  },
  
  flame_elemental: {
    id: 'flame_elemental',
    name: 'Элементаль пламени',
    baseHp: 75,
    damage: 13,
    speed: 1.2,
    abilities: ['fire_blast'],
    buffs: ['🔥 Горение'],
    ai: 'berserk',
    sprite: '🔥',
    color: '#ff4500',
    isBoss: false,
    isElite: false,
    description: 'Живое воплощение огня'
  },
  
  // Элитные враги
  flame_knight: {
    id: 'flame_knight',
    name: 'Рыцарь Пламени',
    baseHp: 140,
    damage: 18,
    speed: 1,
    abilities: ['flame_slash', 'inferno'],
    buffs: ['🔥 Аура огня', '🛡 Усиленная броня (35%)'],
    ai: 'berserk',
    sprite: '⚔️',
    color: '#ff4500',
    isBoss: false,
    isElite: true,
    description: 'Элитный страж пламени'
  },
  
  ash_sorcerer: {
    id: 'ash_sorcerer',
    name: 'Пепельный колдун',
    baseHp: 110,
    damage: 16,
    speed: 0.8,
    abilities: ['ash_bolt', 'curse'],
    buffs: ['🔮 Магический щит'],
    ai: 'support',
    sprite: '🧙',
    color: '#999999',
    isBoss: false,
    isElite: true,
    description: 'Тёмный маг пепла'
  },
  
  // Боссы
  ash_demon: {
    id: 'ash_demon',
    name: 'Архидемон Пепла',
    baseHp: 250,
    damage: 22,
    speed: 1,
    abilities: ['meteor', 'summon', 'death_mark'],
    buffs: ['💀 Метка смерти', '🔥 Инферно аура'],
    ai: 'tactical',
    sprite: '👹',
    color: '#ff00ff',
    isBoss: true,
    isElite: false,
    phases: 2,
    canRebirth: false,
    description: 'Владыка пепельного легиона'
  },
  
  fallen_phoenix: {
    id: 'fallen_phoenix',
    name: 'Падший Феникс',
    baseHp: 300,
    damage: 20,
    speed: 1.2,
    abilities: ['rebirth', 'feather_storm', 'life_burn'],
    buffs: ['🔄 Возрождение'],
    ai: 'berserk',
    sprite: '🐦',
    color: '#ff0000',
    isBoss: true,
    isElite: false,
    phases: 1,
    canRebirth: true,
    description: 'Искажённый собрат Феникса'
  },
  
  void_lord: {
    id: 'void_lord',
    name: 'Владыка Бездны',
    baseHp: 350,
    damage: 25,
    speed: 0.9,
    abilities: ['void_blast', 'darkness', 'consume'],
    buffs: ['🌑 Аура тьмы'],
    ai: 'tactical',
    sprite: '🕳️',
    color: '#000000',
    isBoss: true,
    isElite: false,
    phases: 2,
    canRebirth: false,
    description: 'Порождение самой бездны'
  },
};