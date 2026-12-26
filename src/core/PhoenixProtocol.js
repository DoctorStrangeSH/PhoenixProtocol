import { StateManager } from './StateManager.js';
import { eventBus } from './EventBus.js';
import { SaveManager } from './SaveManager.js';
import { Player } from '../entities/Player.js';
import { Enemy } from '../entities/Enemy.js';
import { Boss } from '../entities/Boss.js';
import { CombatSystem } from '../systems/CombatSystem.js';
import { RuneSystem } from '../systems/RuneSystem.js';
import { GiftSystem } from '../systems/GiftSystem.js';
import { CanvasRenderer } from '../ui/CanvasRenderer.js';
import { UIManager } from '../ui/UIManager.js';
import { EffectsManager } from '../ui/EffectsManager.js';
import { AudioManager } from '../ui/AudioManager.js';
import { Logger } from '../utils/logger.js';

export class PhoenixProtocol {
  constructor() {
    this.logger = new Logger('PhoenixProtocol');
    this.state = new StateManager();
    this.eventBus = eventBus;
    this.saveManager = new SaveManager();
    
    this.player = new Player(this.state);
    this.combat = new CombatSystem(this.state, this.player);
    this.runeSystem = new RuneSystem(this.state);
    this.giftSystem = new GiftSystem(this.state);
    
    this.renderer = null;
    this.ui = null;
    this.effects = new EffectsManager();
    this.audio = new AudioManager();
    
    this.enemy = null;
    this.isRunning = false;
    this.isPaused = false;
    this.currentRun = null;
    this.initialized = false;
  }
  
  async init() {
    this.logger.info('Initializing...');
    
    const meta = this.saveManager.loadMeta();
    if (meta) {
      this.state.set('meta', meta);
    }
    
    this.renderer = new CanvasRenderer(this.state, this);
    this.ui = new UIManager(this);
    
    this.initEventListeners();
    this.applyAltarUpgrades();
    
    this.initialized = true;
    this.logger.info('Initialized');
    
    return true;
  }
  
  initEventListeners() {
    this.eventBus.on('player:died', () => this.handleDeath());
    this.eventBus.on('enemy:defeated', (enemy) => this.onEnemyDefeated(enemy));
    this.eventBus.on('game:victory', () => this.handleVictory());
  }
  
  applyAltarUpgrades() {
    const upgrades = this.state.get('meta.upgrades') || {};
    
    if (upgrades.maxHp) {
      const bonus = upgrades.maxHp * 10;
      this.state.set('player.maxHp', 100 + bonus);
      this.state.set('player.hp', 100 + bonus);
    }
    
    if (upgrades.damage) {
      const bonus = upgrades.damage * 2;
      this.state.set('player.baseDamage', 12 + bonus);
    }
    
    if (upgrades.startAsh) {
      this.state.set('run.ash', (this.state.get('run.ash') || 0) + upgrades.startAsh * 10);
    }
  }
  
  startNewRun() {
    this.logger.info('Starting new run...');
    
    this.state.resetRun();
    this.applyAltarUpgrades();
    
    this.currentRun = {
      startTime: Date.now(),
      floor: 1,
      enemiesKilled: 0,
      bossesKilled: 0
    };
    
    this.isRunning = true;
    
    if (this.renderer) this.renderer.start();
    
    this.generateEnemy();
    
    this.state.addLog('🔥 Новое приключение начинается!');
    this.eventBus.emit('run:started');
    
    if (this.ui) this.ui.updateAll();
  }
  
  loadGame() {
    this.logger.info('Loading saved game...');
    
    const saveData = this.saveManager.loadRun();
    
    if (!saveData) {
      this.startNewRun();
      return;
    }
    
    try {
      if (saveData.run) {
        this.state.set('run', saveData.run);
      }
      
      if (saveData.player) {
        this.state.set('player', saveData.player);
      }
      
      if (saveData.floor) {
        this.state.set('floor', saveData.floor);
      }
      
      this.isRunning = true;
      this.currentRun = {
        startTime: Date.now(),
        floor: saveData.run?.circle || 1,
        enemiesKilled: 0,
        bossesKilled: 0
      };
      
      if (this.renderer) this.renderer.start();
      
      // Восстанавливаем врага
      if (saveData.enemy && saveData.enemy.hp > 0) {
        if (saveData.enemy.isBoss) {
          this.enemy = new Boss(saveData.enemy, this.state);
        } else {
          this.enemy = new Enemy(saveData.enemy, this.state);
        }
        this.enemy.hp = saveData.enemy.hp;
        this.enemy.maxHp = saveData.enemy.maxHp;
        this.enemy.buffs = saveData.enemy.buffs || [];
        
        this.state.set('enemy', this.enemy);
        this.combat.startCombat(this.enemy);
      } else {
        this.generateEnemy();
      }
      
      this.state.addLog('📂 Игра загружена');
      
      if (this.ui) this.ui.updateAll();
      
    } catch (error) {
      this.logger.error('Failed to load game', error);
      this.startNewRun();
    }
  }
  
  generateEnemy() {
    const circle = this.state.get('run.circle') || 1;
    const deaths = this.state.get('run.deaths') || 0;
    const seed = this.state.get('run.seed') || 'phoenix_seed';
    const isBoss = circle % 3 === 0;
    const scale = 1 + deaths * 0.2 + circle * 0.15;
    
    const seedNum = this.hashCode(seed + circle);
    const rng = this.seededRandom(seedNum);
    
    if (isBoss) {
      const bosses = [
        { id: 'ash_demon', name: 'Архидемон Пепла', baseHp: 250, damage: 22, color: '#ff00ff', sprite: '👹', isBoss: true },
        { id: 'fallen_phoenix', name: 'Падший Феникс', baseHp: 300, damage: 20, color: '#ff0000', sprite: '🐦', isBoss: true, canRebirth: true }
      ];
      const config = bosses[Math.floor(rng() * bosses.length)];
      this.enemy = new Boss(config, this.state);
      this.enemy.scale(scale);
    } else {
      const enemies = [
        { id: 'ash_spirit', name: 'Пепельный дух', baseHp: 60, damage: 8, color: '#cc0000', sprite: '👻' },
        { id: 'fire_golem', name: 'Огненный голем', baseHp: 90, damage: 12, color: '#ff6600', sprite: '🗿' },
        { id: 'shadow_wraith', name: 'Теневой призрак', baseHp: 70, damage: 14, color: '#663399', sprite: '👤' }
      ];
      const config = enemies[Math.floor(rng() * enemies.length)];
      this.enemy = new Enemy(config, this.state);
      this.enemy.scale(scale);
    }
    
    this.state.set('enemy', this.enemy);
    this.state.addLog(`👹 Появляется ${this.enemy.name}!`);
    
    if (isBoss) {
      this.state.addLog('💀 БОСС! Готовься к тяжелой битве!');
    }
    
    this.combat.startCombat(this.enemy);
    
    if (this.ui) this.ui.updateEnemy();
  }
  
  hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
  
  seededRandom(seed) {
    let s = seed;
    return function() {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  }
  
  playerAttack(type = 'basic', extraData = {}) {
    if (!this.isRunning || !this.enemy) {
      this.state.addLog('Некого атаковать!');
      return;
    }
    
    this.combat.executePlayerAttack(type, extraData);
    this.renderer.shake(5);
    this.audio.playSound('attack');
    
    this.state.set('enemy', this.enemy);
    
    if (this.ui) {
      this.ui.updateHP();
      this.ui.updateEnemyHP();
    }
  }
  
  useItem(index) {
    const inventory = this.state.get('player.inventory') || [];
    if (index < 0 || index >= inventory.length) return;
    
    const item = inventory[index];
    inventory.splice(index, 1);
    this.state.set('player.inventory', [...inventory]);
    
    if (item.type === 'heal') {
      const hp = this.state.get('player.hp');
      this.state.set('player.hp', Math.min(this.state.get('player.maxHp'), hp + item.value));
      this.state.addLog(`🧪 Восстановлено ${item.value} HP`);
    } else if (item.type === 'damage' && this.enemy) {
      this.enemy.hp -= item.value;
      this.state.addLog(`💣 Нанесено ${item.value} урона`);
      this.state.set('enemy', this.enemy);
      this.combat.checkEnemyDeath();
    }
    
    this.audio.playSound('item');
    if (this.ui) {
      this.ui.updateInventory();
      this.ui.updateHP();
      this.ui.updateEnemyHP();
    }
  }
  
  useGift(index) {
    if (!this.giftSystem) return;
    
    const gifts = this.state.get('player.gifts') || [];
    if (index < 0 || index >= gifts.length) return;
    
    const result = this.giftSystem.useGift(index);
    
    if (result) {
      if (result.damage && this.enemy) {
        this.enemy.hp -= result.damage;
        this.state.set('enemy', this.enemy);
        this.combat.checkEnemyDeath();
      }
      
      if (result.heal) {
        const hp = this.state.get('player.hp');
        this.state.set('player.hp', Math.min(this.state.get('player.maxHp'), hp + result.heal));
      }
      
      this.audio.playSound('gift');
      this.renderer.shake(8);
      
      if (this.ui) {
        this.ui.updateGifts();
        this.ui.updateHP();
        this.ui.updateEnemyHP();
      }
    }
  }
  
  placeRune(rune, slotIndex) {
    if (!this.runeSystem) return;
    this.runeSystem.placeRune(rune, slotIndex);
    if (this.ui) this.ui.updateRunes();
  }
  
  removeRune(slotIndex) {
    if (!this.runeSystem) return;
    this.runeSystem.removeRune(slotIndex);
    if (this.ui) this.ui.updateRunes();
  }
  
  activateRunes() {
    if (!this.runeSystem) return;
    const result = this.runeSystem.activate();
    if (result) {
      this.state.addLog(result.message || 'Руны активированы!');
    }
    if (this.ui) this.ui.updateRunes();
  }
  
  sacrifice() {
    const hp = this.state.get('player.hp');
    const ash = this.state.get('run.ash');
    
    this.state.set('player.hp', Math.max(0, hp - 15));
    this.state.set('run.ash', ash + 20);
    this.state.addLog('💀 Принесена жертва: -15 HP, +20 Пепла');
    
    if (this.state.get('player.hp') <= 0) {
      this.handleDeath();
    }
    
    if (this.ui) this.ui.updateAll();
  }
  
  wait() {
    const hp = this.state.get('player.hp');
    const maxHp = this.state.get('player.maxHp');
    this.state.set('player.hp', Math.min(maxHp, hp + 5));
    this.state.addLog('⏳ Ожидание: +5 HP');
    
    if (this.enemy) {
      setTimeout(() => {
        if (this.enemy) {
          this.combat.enemyTurn();
          this.state.set('enemy', this.enemy);
          if (this.ui) {
            this.ui.updateHP();
            this.ui.updateEnemyHP();
          }
        }
      }, 300);
    }
    
    if (this.ui) this.ui.updateHP();
  }
  
  onEnemyDefeated(enemy) {
    this.state.addLog(enemy.isBoss ? '🎉 БОСС ПОВЕРЖЕН!' : '👹 Враг повержен!');
    
    const ashReward = enemy.isBoss ? 30 : 10;
    const sparksReward = enemy.isBoss ? 25 : 5;
    
    this.state.set('run.ash', (this.state.get('run.ash') || 0) + ashReward);
    this.state.set('meta.sparks', (this.state.get('meta.sparks') || 0) + sparksReward);
    
    if (Math.random() < 0.4) {
      const items = [
        { id: 'potion', name: '🧪 Зелье', type: 'heal', value: 40 },
        { id: 'bomb', name: '💣 Бомба', type: 'damage', value: 30 }
      ];
      const item = items[Math.floor(Math.random() * items.length)];
      const inventory = this.state.get('player.inventory') || [];
      inventory.push(item);
      this.state.set('player.inventory', [...inventory]);
      this.state.addLog(`🎁 Получено: ${item.name}`);
    }
    
    this.currentRun.enemiesKilled++;
    if (enemy.isBoss) {
      this.currentRun.bossesKilled++;
      this.effects.launchFireworks();
      this.audio.playSound('boss_death');
    }
    
    this.enemy = null;
    this.state.set('enemy', null);
    
    if (this.ui) this.ui.updateAll();
    
    setTimeout(() => this.nextCircle(), 1500);
  }
  
  nextCircle() {
    let circle = this.state.get('run.circle');
    circle++;
    this.state.set('run.circle', circle);
    
    if (circle > 10) {
      this.handleVictory();
      return;
    }
    
    this.generateEnemy();
    
    if (this.ui) this.ui.updateAll();
  }
  
  handleDeath() {
    let deaths = this.state.get('run.deaths');
    deaths++;
    this.state.set('run.deaths', deaths);
    this.state.set('run.phoenixFlame', deaths);
    this.isRunning = false;
    this.enemy = null;
    this.state.set('enemy', null);
    
    this.audio.playSound('death');
    
    if (deaths >= 10) {
      this.state.addLog('💀 ФИНАЛЬНАЯ СМЕРТЬ');
      this.state.set('meta.totalDeaths', (this.state.get('meta.totalDeaths') || 0) + 1);
      this.saveManager.saveMeta(this.state.get('meta'));
      
      if (this.ui) this.ui.showFinalDeath();
    } else {
      this.state.addLog(`💀 Смерть #${deaths} из 10`);
      if (this.ui) this.ui.showDeathModal(deaths);
    }
    
    if (this.ui) this.ui.updateAll();
  }
  
  revivePlayer(sacrificeType) {
    switch (sacrificeType) {
      case 'maxHp':
        const maxHp = this.state.get('player.maxHp');
        this.state.set('player.maxHp', Math.floor(maxHp * 0.8));
        this.state.set('run.sacrifice', 'Max HP -20%');
        break;
      case 'ash':
        this.state.set('run.ash', 0);
        this.state.set('run.sacrifice', 'Весь пепел');
        break;
      case 'gift':
        const gifts = this.state.get('player.gifts') || [];
        if (gifts.length > 0) {
          const removed = gifts.pop();
          this.state.set('player.gifts', [...gifts]);
          this.state.set('run.sacrifice', `Потерян дар: ${removed.name}`);
        }
        break;
    }
    
    this.isRunning = true;
    this.state.set('player.hp', this.state.get('player.maxHp'));
    this.state.addLog('🔄 Возрождение!');
    this.generateEnemy();
    
    if (this.ui) this.ui.updateAll();
  }
  
  handleVictory() {
    this.isRunning = false;
    this.state.addLog('🏆 ПОБЕДА! Ты прошёл Чистилище!');
    
    const sparks = 100 + (this.currentRun?.bossesKilled || 0) * 25;
    this.state.set('meta.sparks', (this.state.get('meta.sparks') || 0) + sparks);
    this.state.set('meta.victories', (this.state.get('meta.victories') || 0) + 1);
    this.saveManager.saveMeta(this.state.get('meta'));
    
    this.effects.playVictoryEffect();
    this.audio.playSound('victory');
    
    if (this.ui) this.ui.showVictory();
  }
  
  upgradeAltar(type) {
    const costs = { maxHp: 50, damage: 75, critChance: 100, startGift: 150, revive: 200, startAsh: 75 };
    const sparks = this.state.get('meta.sparks');
    
    if (sparks >= costs[type]) {
      this.state.set('meta.sparks', sparks - costs[type]);
      const upgrades = this.state.get('meta.upgrades') || {};
      upgrades[type] = (upgrades[type] || 0) + 1;
      this.state.set('meta.upgrades', upgrades);
      this.state.set('meta.altarLevel', (this.state.get('meta.altarLevel') || 1) + 1);
      this.saveManager.saveMeta(this.state.get('meta'));
      this.state.addLog('🪶 Алтарь улучшен!');
      if (this.ui) this.ui.updateAll();
    } else {
      this.state.addLog(`❌ Недостаточно искр! Нужно ${costs[type]}, есть ${sparks}`);
    }
  }
  
  saveGame() {
    const saved = this.saveManager.saveRun({
      run: this.state.get('run'),
      player: this.state.get('player'),
      floor: this.state.get('floor'),
      enemy: this.enemy ? {
        id: this.enemy.id,
        name: this.enemy.name,
        hp: this.enemy.hp,
        maxHp: this.enemy.maxHp,
        damage: this.enemy.damage,
        buffs: this.enemy.buffs || [],
        isBoss: this.enemy.isBoss || false,
        color: this.enemy.color,
        sprite: this.enemy.sprite,
        currentPhase: this.enemy.currentPhase || 1,
        baseHp: this.enemy.baseHp
      } : null,
      timestamp: Date.now()
    });
    
    if (saved) {
      this.state.addLog('💾 Игра сохранена');
    }
  }
  
  togglePause() {
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.renderer.stop();
    } else {
      this.renderer.start();
    }
  }
  
  getState() {
    return this.state.state;
  }
}