export class SaveManager {
  constructor() {
    this.saveKey = 'phoenix_protocol_save';
    this.metaKey = 'phoenix_protocol_meta';
  }

  saveRun(data) {
    try {
      const saveData = {
        run: data.run,
        player: data.player,
        floor: data.floor,
        enemy: data.enemy, // Сохраняем врага
        timestamp: Date.now(),
        version: '2.0.0'
      };
      localStorage.setItem(this.saveKey, JSON.stringify(saveData));
      console.log('💾 Игра сохранена (включая врага)');
      return true;
    } catch (e) {
      console.error('Ошибка сохранения:', e);
      return false;
    }
  }

  loadRun() {
    try {
      const data = localStorage.getItem(this.saveKey);
      if (!data) return null;
      
      const parsed = JSON.parse(data);
      console.log('📂 Сохранение загружено (с врагом)');
      return parsed;
    } catch (e) {
      console.error('Ошибка загрузки:', e);
      return null;
    }
  }

  hasSave() {
    return localStorage.getItem(this.saveKey) !== null;
  }

  saveMeta(meta) {
    try {
      localStorage.setItem(this.metaKey, JSON.stringify({
        ...meta,
        timestamp: Date.now(),
        version: '2.0.0'
      }));
      return true;
    } catch (e) {
      console.error('Ошибка сохранения мета:', e);
      return false;
    }
  }

  loadMeta() {
    try {
      const data = localStorage.getItem(this.metaKey);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  deleteSave() {
    localStorage.removeItem(this.saveKey);
  }

  deleteAll() {
    localStorage.removeItem(this.saveKey);
    localStorage.removeItem(this.metaKey);
  }
}