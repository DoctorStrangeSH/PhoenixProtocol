import { eventBus } from '../core/EventBus.js';
import { ENEMIES } from '../config/enemies.js';

export class FloorSystem {
  constructor(state) {
    this.state = state;
    this.currentFloor = 1;
    this.totalFloors = 10;
    this.floorHistory = [];
  }

  init() {
    eventBus.on('floor:completed', () => this.nextFloor());
  }

  generateFloor(floorNumber) {
    this.currentFloor = floorNumber;
    
    const floor = {
      number: floorNumber,
      type: this.getFloorType(floorNumber),
      name: this.getFloorName(floorNumber),
      isBoss: floorNumber % 3 === 0,
      isRest: floorNumber % 5 === 0 && floorNumber % 3 !== 0,
      isTreasure: Math.random() < 0.2 && floorNumber % 3 !== 0,
      enemy: this.selectEnemy(floorNumber),
    };
    
    this.state.set('floor', floor);
    this.floorHistory.push(floor);
    
    eventBus.emit('floor:generated', floor);
    
    return floor;
  }

  getFloorType(floor) {
    if (floor % 3 === 0) return 'boss';
    if (floor % 5 === 0) return 'rest';
    if (Math.random() < 0.2) return 'treasure';
    return 'battle';
  }

  getFloorName(floor) {
    if (floor === 1) return '🔥 Врата Чистилища';
    if (floor % 3 === 0) return '💀 Логово Босса';
    if (floor % 5 === 0) return '🕊 Оазис Покоя';
    if (floor === 10) return '🏆 Вершина Чистилища';
    
    const names = [
      'Пепельная пустошь', 'Огненный зал', 'Теневой лабиринт',
      'Зал испытаний', 'Путь пепла', 'Грот теней'
    ];
    
    return names[Math.floor(Math.random() * names.length)];
  }

  selectEnemy(floor) {
    const isBoss = floor % 3 === 0;
    const isElite = !isBoss && Math.random() < 0.2;
    
    let pool;
    
    if (isBoss) {
      pool = Object.values(ENEMIES).filter(e => e.isBoss);
    } else if (isElite) {
      pool = Object.values(ENEMIES).filter(e => e.isElite);
    } else {
      pool = Object.values(ENEMIES).filter(e => !e.isBoss && !e.isElite);
    }
    
    if (pool.length === 0) {
      // Fallback
      return ENEMIES.ash_spirit;
    }
    
    return { ...pool[Math.floor(Math.random() * pool.length)] };
  }

  nextFloor() {
    const nextFloor = this.currentFloor + 1;
    
    if (nextFloor > this.totalFloors) {
      eventBus.emit('game:victory');
      return;
    }
    
    const floor = this.generateFloor(nextFloor);
    this.state.addLog(`📍 ${floor.name} (Этаж ${nextFloor})`);
    
    return floor;
  }

  getCurrentFloor() {
    return this.state.get('floor');
  }

  getFloorHistory() {
    return [...this.floorHistory];
  }

  isBossFloor() {
    return this.currentFloor % 3 === 0;
  }

  isRestFloor() {
    return this.currentFloor % 5 === 0;
  }

  getProgress() {
    return {
      current: this.currentFloor,
      total: this.totalFloors,
      percent: (this.currentFloor / this.totalFloors) * 100,
      isBoss: this.isBossFloor(),
      isRest: this.isRestFloor(),
    };
  }
}