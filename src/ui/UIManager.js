import { eventBus } from '../core/EventBus.js';

export class UIManager {
  constructor(game) {
    this.game = game;
    this.elements = {};
    
    this.cacheElements();
    this.initEventListeners();
  }

  cacheElements() {
    this.elements = {
      playerHpFill: document.getElementById('player-hp-fill'),
      playerHpText: document.getElementById('player-hp-text'),
      phoenixFlame: document.getElementById('phoenix-flame'),
      ashCount: document.getElementById('ash-count'),
      currentFloor: document.getElementById('current-floor'),
      deathCount: document.getElementById('death-count'),
      sacrificeType: document.getElementById('sacrifice-type'),
      giftsContainer: document.getElementById('gifts-container'),
      inventoryContainer: document.getElementById('inventory-container'),
      runeSlots: document.getElementById('rune-slots'),
      availableRunes: document.getElementById('available-runes'),
      logContainer: document.getElementById('log-container'),
      enemyContainer: document.getElementById('enemy-container'),
      giftButtons: document.getElementById('gift-buttons'),
      sparksCount: document.getElementById('sparks-count'),
      deathsIndicator: document.getElementById('deaths-indicator'),
      activateRunesBtn: document.getElementById('activate-runes-btn'),
      altarSparks: document.getElementById('altar-sparks'),
      altarLevel: document.getElementById('altar-level'),
    };
  }

  initEventListeners() {
    eventBus.on('log:added', (entry) => this.addLogEntry(entry));
    eventBus.on('runes:updated', () => this.updateRunes());
    eventBus.on('inventory:added', () => this.updateInventory());
    eventBus.on('item:used', () => this.updateInventory());
    eventBus.on('gift:added', () => this.updateGifts());
    eventBus.on('gift:used', () => this.updateGifts());
    eventBus.on('state:changed', () => this.updateStats());
  }

  updateAll() {
    this.updateHP();
    this.updateStats();
    this.updateInventory();
    this.updateGifts();
    this.updateRunes();
    this.updateEnemy();
    this.updateDeathIndicator();
  }

  updateHP() {
    const { playerHpFill, playerHpText } = this.elements;
    if (!playerHpFill || !playerHpText) return;
    
    const hp = this.game.state.get('player.hp') || 0;
    const maxHp = this.game.state.get('player.maxHp') || 100;
    const percent = Math.max(0, (hp / maxHp) * 100);
    
    playerHpFill.style.width = percent + '%';
    playerHpText.textContent = Math.floor(hp) + '/' + maxHp;
    
    if (percent < 25) {
      playerHpFill.style.background = 'linear-gradient(90deg, #ff0000, #ff4444)';
    } else if (percent < 50) {
      playerHpFill.style.background = 'linear-gradient(90deg, #ff6600, #ffaa00)';
    } else {
      playerHpFill.style.background = 'linear-gradient(90deg, #ff4500, #ff6b35)';
    }
  }

  updateStats() {
    const { phoenixFlame, ashCount, currentFloor, deathCount, sacrificeType, sparksCount, altarSparks, altarLevel } = this.elements;
    
    if (phoenixFlame) phoenixFlame.textContent = this.game.state.get('run.phoenixFlame') || 0;
    if (ashCount) ashCount.textContent = this.game.state.get('run.ash') || 0;
    if (currentFloor) currentFloor.textContent = this.game.state.get('run.circle') || 1;
    if (deathCount) deathCount.textContent = (this.game.state.get('run.deaths') || 0) + '/10';
    if (sacrificeType) sacrificeType.textContent = this.game.state.get('run.sacrifice') || 'Нет';
    if (sparksCount) sparksCount.textContent = this.game.state.get('meta.sparks') || 0;
    if (altarSparks) altarSparks.textContent = this.game.state.get('meta.sparks') || 0;
    if (altarLevel) altarLevel.textContent = this.game.state.get('meta.altarLevel') || 1;
  }

  updateInventory() {
    const container = this.elements.inventoryContainer;
    if (!container) return;
    
    const inventory = this.game.state.get('player.inventory') || [];
    
    if (inventory.length === 0) {
      container.innerHTML = '<p class="text-muted small">Пусто</p>';
      return;
    }
    
    container.innerHTML = inventory.map((item, i) => 
      `<button class="btn btn-sm skill-btn m-1" onclick="window.PhoenixProtocol.useItem(${i})">${item.name}</button>`
    ).join('');
  }

  updateGifts() {
    const container = this.elements.giftsContainer;
    const buttonsContainer = this.elements.giftButtons;
    if (!container) return;
    
    const gifts = this.game.state.get('player.gifts') || [];
    
    if (gifts.length === 0) {
      container.innerHTML = '<p class="text-muted small">Нет даров</p>';
      if (buttonsContainer) buttonsContainer.innerHTML = '';
      return;
    }
    
    container.innerHTML = gifts.map(g => 
      `<span class="badge bg-danger bg-opacity-25 text-warning p-2 m-1 ${g.cooldown > 0 ? 'opacity-50' : ''}">
        ${g.name} ${g.cooldown > 0 ? '(' + g.cooldown + ')' : ''}
      </span>`
    ).join('');
    
    if (buttonsContainer) {
      buttonsContainer.innerHTML = gifts.map((g, i) => 
        `<button class="btn skill-btn ${g.cooldown > 0 ? 'cd' : ''}" onclick="window.PhoenixProtocol.useGift(${i})">
          ${g.name} ${g.cooldown > 0 ? '<span class="badge bg-dark ms-1">' + g.cooldown + '</span>' : ''}
        </button>`
      ).join('');
    }
  }

  updateRunes() {
    const slotsContainer = this.elements.runeSlots;
    const runesContainer = this.elements.availableRunes;
    const activateBtn = this.elements.activateRunesBtn;
    
    const slots = this.game.state.get('runes.slots') || [null, null, null, null];
    const available = this.game.state.get('runes.available') || [];
    
    if (slotsContainer) {
      slotsContainer.innerHTML = slots.map((rune, i) => 
        `<div class="rune-slot ${rune ? 'rune-filled' : ''}" onclick="window.PhoenixProtocol.removeRune(${i})">
          ${rune || ''}
        </div>`
      ).join('');
    }
    
    if (runesContainer) {
      runesContainer.innerHTML = available.map(rune => 
        `<span class="badge bg-dark text-warning p-2 m-1" style="cursor:pointer" 
               onclick="window.PhoenixProtocol.placeRune('${rune}', ${slots.findIndex(s => !s)})">
          ${rune}
        </span>`
      ).join('');
    }
    
    if (activateBtn) {
      activateBtn.style.display = slots.every(s => s) ? 'inline-block' : 'none';
    }
  }

  updateEnemy() {
    const container = this.elements.enemyContainer;
    if (!container) return;
    
    const enemy = this.game.enemy;
    
    if (!enemy) {
      container.innerHTML = `
        <div class="text-center mt-4">
          <p class="text-muted">✨ Комната пуста</p>
          <small class="text-muted">Нажми "Атака"</small>
        </div>`;
      return;
    }
    
    const hpPercent = (enemy.hp / enemy.maxHp) * 100;
    
    container.innerHTML = `
      <h5 class="${enemy.isBoss ? 'text-danger' : ''}">
        ${enemy.sprite || '👾'} ${enemy.name}
        ${enemy.isBoss ? '<span class="badge bg-danger ms-1">БОСС</span>' : ''}
      </h5>
      <div class="hp-bar mb-2">
        <div class="hp-fill ${enemy.isBoss ? 'boss' : 'enemy'}" style="width: ${hpPercent}%"></div>
      </div>
      <small>${Math.floor(enemy.hp)}/${enemy.maxHp}</small>
      ${enemy.buffs && enemy.buffs.length > 0 ? 
        '<div class="mt-2">' + enemy.buffs.map(b => `<span class="badge bg-danger bg-opacity-75 me-1">${b}</span>`).join('') + '</div>' 
        : ''}
      ${enemy.isBoss && enemy.currentPhase === 2 ? '<small class="text-warning d-block mt-1">⭐ Фаза 2</small>' : ''}
    `;
  }

  updateEnemyHP() {
    this.updateEnemy();
  }

  updateDeathIndicator() {
    const container = this.elements.deathsIndicator;
    if (!container) return;
    
    const deaths = this.game.state.get('run.deaths') || 0;
    
    container.innerHTML = Array.from({length: 10}, (_, i) => 
      `<span class="death-skull ${i >= deaths ? 'used' : ''}"></span>`
    ).join('');
  }

  addLogEntry(entry) {
    const container = this.elements.logContainer;
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = 'log-entry small';
    div.textContent = entry.message;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    
    if (container.children.length > 20) {
      container.removeChild(container.firstChild);
    }
  }

  showDeathModal(deathNumber) {
    const sacrifices = [
      { type: 'maxHp', name: '-20% HP', desc: 'Уменьшение максимального HP на 20%' },
      { type: 'ash', name: 'Весь пепел', desc: 'Потеря всего накопленного пепла' },
      { type: 'gift', name: 'Потеря дара', desc: 'Потеря случайного дара Феникса' }
    ];
    
    const content = document.getElementById('death-modal-content');
    if (!content) return;
    
    content.innerHTML = `
      <p>Смерть #<strong>${deathNumber}</strong> из 10</p>
      <p>🔥 Бафф Феникса: +${deathNumber}% урона</p>
      <p class="text-muted">Выбери жертву для возрождения:</p>
      <div class="d-flex gap-2 justify-content-center mt-3 flex-wrap">
        ${sacrifices.map(s => 
          `<button class="btn btn-outline-warning" onclick="window.PhoenixProtocol.revivePlayer('${s.type}'); bootstrap.Modal.getInstance(document.getElementById('deathModal')).hide()">
            ${s.name}<br><small class="text-muted">${s.desc}</small>
          </button>`
        ).join('')}
      </div>
      <small class="text-muted mt-2 d-block">Выбор жертвы обязателен для возрождения</small>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('deathModal'));
    modal.show();
  }

  showFinalDeath() {
    const content = document.getElementById('death-modal-content');
    if (!content) return;
    
    const sparks = (this.game.state.get('run.circle') || 1) * 10;
    
    content.innerHTML = `
      <h4>💀 ФИНАЛЬНАЯ СМЕРТЬ</h4>
      <p>Круг: <strong>${this.game.state.get('run.circle')}</strong></p>
      <p>✨ Получено Искр: <strong>${sparks}</strong></p>
      <button class="btn btn-warning btn-lg" onclick="window.PhoenixProtocol.startNewRun(); bootstrap.Modal.getInstance(document.getElementById('deathModal')).hide()">
        🔄 Новый забег
      </button>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('deathModal'));
    modal.show();
  }

  showVictory() {
    const content = document.getElementById('death-modal-content');
    if (!content) return;
    
    content.innerHTML = `
      <h3>🏆 ПОБЕДА!</h3>
      <p>Ты прошёл все круги Чистилища!</p>
      <p>✨ +100 Искр</p>
      <button class="btn btn-warning btn-lg" onclick="window.PhoenixProtocol.startNewRun(); bootstrap.Modal.getInstance(document.getElementById('deathModal')).hide()">
        🔄 Новый забег
      </button>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('deathModal'));
    modal.show();
  }
}