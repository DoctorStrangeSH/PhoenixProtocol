// ==================== СИСТЕМА СОБЫТИЙ ====================
export class EventBus {
  constructor() {
    this.events = {};
    this.debugMode = false;
  }

  on(event, callback, priority = 0) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push({ callback, priority });
    this.events[event].sort((a, b) => b.priority - a.priority);
    
    if (this.debugMode) {
      console.log(`[EventBus] Подписка на "${event}"`);
    }
    return () => this.off(event, callback);
  }

  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb.callback !== callback);
  }

  emit(event, ...args) {
    if (!this.events[event]) return;
    
    if (this.debugMode) {
      console.log(`[EventBus] Событие "${event}"`, args);
    }
    
    this.events[event].forEach(({ callback }) => {
      try {
        callback(...args);
      } catch (error) {
        console.error(`[EventBus] Ошибка в обработчике "${event}":`, error);
      }
    });
  }

  once(event, callback) {
    const wrapper = (...args) => {
      callback(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }

  clear() {
    this.events = {};
  }
}

// Глобальный экземпляр
export const eventBus = new EventBus();