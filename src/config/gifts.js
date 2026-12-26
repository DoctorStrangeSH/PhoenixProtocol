export const GIFTS = {
  // Ветка Огня (Flame)
  fireball: {
    id: 'fireball',
    name: '🔥 Огненный шар',
    branch: 'flame',
    level: 1,
    damage: 30,
    cooldown: 2,
    description: 'Запускает огненный шар, наносящий 30 урона'
  },
  firestorm: {
    id: 'firestorm',
    name: '🌪 Огненный шторм',
    branch: 'flame',
    level: 2,
    damage: 50,
    cooldown: 3,
    aoe: true,
    description: 'Создаёт огненный шторм, наносящий 50 урона'
  },
  meteor: {
    id: 'meteor',
    name: '☄ Метеор',
    branch: 'flame',
    level: 3,
    damage: 80,
    cooldown: 4,
    description: 'Призывает метеор, наносящий 80 урона'
  },
  inferno: {
    id: 'inferno',
    name: '💥 Инферно',
    branch: 'flame',
    level: 4,
    damage: 100,
    cooldown: 5,
    aoe: true,
    description: 'Мощнейший взрыв, наносящий 100 урона'
  },
  
  // Ветка Пепла (Ash)
  ashShield: {
    id: 'ashShield',
    name: '🛡 Пепельный щит',
    branch: 'ash',
    level: 1,
    heal: 25,
    shield: 15,
    cooldown: 3,
    description: '+25 HP и щит на 15 урона'
  },
  ashArmor: {
    id: 'ashArmor',
    name: '⚜ Пепельная броня',
    branch: 'ash',
    level: 2,
    heal: 40,
    shield: 30,
    cooldown: 3,
    description: '+40 HP и щит на 30 урона'
  },
  phoenixRebirth: {
    id: 'phoenixRebirth',
    name: '🔄 Возрождение',
    branch: 'ash',
    level: 3,
    healPercent: 100,
    cooldown: 8,
    description: 'Полное восстановление HP (долгий кулдаун)'
  },
  ashStorm: {
    id: 'ashStorm',
    name: '💨 Пепельная буря',
    branch: 'ash',
    level: 4,
    damage: 60,
    heal: 30,
    cooldown: 4,
    description: '60 урона врагу и +30 HP'
  },
  
  // Ветка Крыльев (Wings)
  dive: {
    id: 'dive',
    name: '🦅 Пике',
    branch: 'wings',
    level: 1,
    damage: 25,
    cooldown: 2,
    description: 'Стремительное пике, наносящее 25 урона'
  },
  hurricane: {
    id: 'hurricane',
    name: '🌀 Ураган',
    branch: 'wings',
    level: 2,
    damage: 40,
    cooldown: 3,
    stun: true,
    description: '40 урона и оглушение врага'
  },
  skyStrike: {
    id: 'skyStrike',
    name: '⚡ Небесный удар',
    branch: 'wings',
    level: 3,
    damage: 70,
    cooldown: 4,
    critChance: 0.3,
    description: '70 урона с шансом крита 30%'
  },
  phoenixFlight: {
    id: 'phoenixFlight',
    name: '🕊 Полёт Феникса',
    branch: 'wings',
    level: 4,
    damage: 90,
    heal: 20,
    cooldown: 4,
    description: '90 урона и +20 HP'
  },
  
  // Ветка Памяти (Memory)
  memoryBurn: {
    id: 'memoryBurn',
    name: '🔥 Ожог памяти',
    branch: 'memory',
    level: 1,
    damage: 20,
    heal: 10,
    cooldown: 2,
    description: '20 урона и +10 HP'
  },
  timeWarp: {
    id: 'timeWarp',
    name: '⏰ Искажение времени',
    branch: 'memory',
    level: 2,
    buffs: { damage: 10, speed: 2 },
    cooldown: 4,
    duration: 3,
    description: '+10 урона и +2 скорости на 3 хода'
  },
  pastEcho: {
    id: 'pastEcho',
    name: '👻 Эхо прошлого',
    branch: 'memory',
    level: 3,
    damage: 50,
    stun: true,
    cooldown: 3,
    description: '50 урона и оглушение'
  },
  futureSight: {
    id: 'futureSight',
    name: '🔮 Предвидение',
    branch: 'memory',
    level: 4,
    damage: 40,
    buffs: { critChance: 0.5 },
    cooldown: 5,
    duration: 3,
    description: '40 урона и +50% крита на 3 хода'
  },
};

export const GIFT_BRANCHES = {
  flame: {
    name: 'Пламя',
    icon: '🔥',
    description: 'Мощные атакующие заклинания',
    gifts: ['fireball', 'firestorm', 'meteor', 'inferno']
  },
  ash: {
    name: 'Пепел',
    icon: '🪶',
    description: 'Защитные и восстанавливающие способности',
    gifts: ['ashShield', 'ashArmor', 'phoenixRebirth', 'ashStorm']
  },
  wings: {
    name: 'Крылья',
    icon: '🦅',
    description: 'Быстрые атаки и мобильность',
    gifts: ['dive', 'hurricane', 'skyStrike', 'phoenixFlight']
  },
  memory: {
    name: 'Память',
    icon: '💭',
    description: 'Контроль времени и баффы',
    gifts: ['memoryBurn', 'timeWarp', 'pastEcho', 'futureSight']
  },
};