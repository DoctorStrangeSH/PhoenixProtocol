export class Logger {
  constructor(module = 'App') {
    this.module = module;
    this.enabled = true;
    this.level = 'info'; // debug, info, warn, error
    this.colors = {
      debug: '#7f8c8d',
      info: '#2ecc71',
      warn: '#f39c12',
      error: '#e74c3c'
    };
  }

  debug(message, ...args) {
    if (!this.enabled || this.level !== 'debug') return;
    console.log(
      `%c[${this.module}] %c🔍 ${message}`,
      'color: #888; font-weight: bold;',
      `color: ${this.colors.debug};`,
      ...args
    );
  }

  info(message, ...args) {
    if (!this.enabled || !['debug', 'info'].includes(this.level)) return;
    console.log(
      `%c[${this.module}] %cℹ️ ${message}`,
      'color: #888; font-weight: bold;',
      `color: ${this.colors.info};`,
      ...args
    );
  }

  warn(message, ...args) {
    if (!this.enabled || !['debug', 'info', 'warn'].includes(this.level)) return;
    console.warn(
      `%c[${this.module}] %c⚠️ ${message}`,
      'color: #888; font-weight: bold;',
      `color: ${this.colors.warn};`,
      ...args
    );
  }

  error(message, ...args) {
    console.error(
      `%c[${this.module}] %c❌ ${message}`,
      'color: #888; font-weight: bold;',
      `color: ${this.colors.error};`,
      ...args
    );
  }

  setLevel(level) {
    const levels = ['debug', 'info', 'warn', 'error'];
    if (levels.includes(level)) {
      this.level = level;
    }
  }

  enable() {
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
  }

  // Группировка логов
  group(label) {
    if (this.enabled) console.group(label);
  }

  groupEnd() {
    if (this.enabled) console.groupEnd();
  }

  // Таблица для данных
  table(data) {
    if (this.enabled && data) console.table(data);
  }

  // Логирование с таймером
  time(label) {
    if (this.enabled) console.time(label);
  }

  timeEnd(label) {
    if (this.enabled) console.timeEnd(label);
  }

  // Логирование состояния игры
  logGameState(state) {
    if (!this.enabled) return;
    
    this.group('🎮 PhoenixProtocol State');
    console.log('Player:', {
      hp: state.player?.hp,
      maxHp: state.player?.maxHp,
      damage: state.player?.baseDamage,
      floor: state.run?.circle,
      deaths: state.run?.deaths
    });
    
    if (state.enemy) {
      console.log('Enemy:', {
        name: state.enemy.name,
        hp: state.enemy.hp,
        maxHp: state.enemy.maxHp,
        isBoss: state.enemy.isBoss
      });
    }
    
    console.log('Meta:', {
      sparks: state.meta?.sparks,
      altarLevel: state.meta?.altarLevel,
      upgrades: state.meta?.upgrades
    });
    this.groupEnd();
  }
}

// Создаём глобальный логгер для отладки
export const globalLogger = new Logger('PhoenixProtocol');