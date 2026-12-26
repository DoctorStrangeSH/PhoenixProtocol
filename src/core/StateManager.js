import { eventBus } from './EventBus.js';

export class StateManager {
  constructor() {
    this.state = {
      meta: { 
        sparks: 0, 
        altarLevel: 1, 
        upgrades: {}, 
        totalDeaths: 0, 
        bestFloor: 0, 
        totalRuns: 0, 
        victories: 0 
      },
      run: { 
        deaths: 0, 
        circle: 1, 
        phoenixFlame: 0, 
        ash: 0, 
        sacrifice: null, 
        seed: 'phoenix_seed' 
      },
      player: { 
        name: 'Феникс', 
        hp: 100, 
        maxHp: 100, 
        baseDamage: 12, 
        critChance: 0.1, 
        inventory: [], 
        gifts: [] 
      },
      enemy: null,
      floor: { 
        current: 1, 
        type: 'battle' 
      },
      runes: { 
        available: ['О','Г','Н','Ь','Щ','И','Т','В','Е','Р'], 
        slots: [null, null, null, null], 
        history: [] 
      },
      log: []
    };
    this.subscribers = [];
  }
  
  get(path) {
    if (!path) return this.state;
    const keys = path.split('.');
    let value = this.state;
    for (const key of keys) {
      if (value === null || value === undefined) return undefined;
      value = value[key];
    }
    return value;
  }
  
  set(path, value) {
    const keys = path.split('.');
    const last = keys.pop();
    const target = keys.reduce((obj, key) => {
      if (!obj[key]) obj[key] = {};
      return obj[key];
    }, this.state);
    
    // Для врага - сохраняем только данные, без циклических ссылок
    if (path === 'enemy' && value && typeof value === 'object') {
      const enemyData = {
        id: value.id || 'enemy',
        name: value.name || 'Враг',
        hp: value.hp || 0,
        maxHp: value.maxHp || 1,
        damage: value.damage || 10,
        buffs: value.buffs ? [...value.buffs] : [],
        isBoss: value.isBoss || false,
        isElite: value.isElite || false,
        color: value.color || '#cc0000',
        sprite: value.sprite || '👾',
        currentPhase: value.currentPhase || 1
      };
      this.state.enemy = enemyData;
      this.notify(path, enemyData);
      return;
    }
    
    target[last] = value;
    this.notify(path, value);
  }
  
  update(path, updater) {
    const current = this.get(path);
    if (typeof updater === 'function') {
      this.set(path, updater(current));
    } else {
      this.set(path, { ...current, ...updater });
    }
  }
  
  notify(path, value) {
    this.subscribers.forEach(cb => {
      try {
        cb({ path, value });
      } catch (e) {
        console.error('Subscriber error:', e);
      }
    });
    eventBus.emit('state:changed', { path, value });
  }
  
  addLog(msg) {
    const entry = { 
      message: msg, 
      timestamp: Date.now() 
    };
    this.state.log.push(entry);
    if (this.state.log.length > 50) {
      this.state.log.shift();
    }
    eventBus.emit('log:added', entry);
  }
  
  resetRun() {
    const meta = this.state.meta;
    this.state.run = { 
      deaths: 0, 
      circle: 1, 
      phoenixFlame: 0, 
      ash: 10, 
      sacrifice: null, 
      seed: 'phoenix_' + Date.now() 
    };
    this.state.player = { 
      name: 'Феникс', 
      hp: this.state.player.maxHp || 100, 
      maxHp: this.state.player.maxHp || 100, 
      baseDamage: this.state.player.baseDamage || 12, 
      critChance: this.state.player.critChance || 0.1, 
      inventory: [], 
      gifts: [] 
    };
    this.state.enemy = null;
    this.state.floor = { current: 1, type: 'battle' };
    this.state.runes = { 
      available: ['О','Г','Н','Ь','Щ','И','Т','В','Е','Р'], 
      slots: [null, null, null, null], 
      history: [] 
    };
    this.state.log = [];
  }
  
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  getEnemyData() {
    return this.state.enemy;
  }
}