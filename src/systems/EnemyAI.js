import { AI_PATTERNS } from '../config/enemies.js';

export class EnemyAI {
  constructor(enemy) {
    this.enemy = enemy;
    this.pattern = enemy.ai || AI_PATTERNS.AGGRESSIVE;
    this.memory = {
      lastAction: null,
      consecutiveAttacks: 0,
      playerLowHp: false,
      selfLowHp: false
    };
  }

  decideAction(turn, playerHp, playerMaxHp) {
    this.updateMemory(playerHp, playerMaxHp);
    
    switch (this.pattern) {
      case AI_PATTERNS.AGGRESSIVE:
        return this.aggressiveAction();
      case AI_PATTERNS.DEFENSIVE:
        return this.defensiveAction();
      case AI_PATTERNS.BERSERK:
        return this.berserkAction();
      case AI_PATTERNS.TACTICAL:
        return this.tacticalAction(turn);
      case AI_PATTERNS.SUPPORT:
        return this.supportAction();
      default:
        return this.basicAttack();
    }
  }

  updateMemory(playerHp, playerMaxHp) {
    this.memory.playerLowHp = playerHp < playerMaxHp * 0.3;
    this.memory.selfLowHp = this.enemy.hp < this.enemy.maxHp * 0.3;
  }

  aggressiveAction() {
    // Агрессивный - всегда атакует, иногда использует способности
    if (this.enemy.abilities.length > 0 && Math.random() < 0.3) {
      return this.useAbility();
    }
    
    this.memory.consecutiveAttacks++;
    return this.basicAttack(1.1);
  }

  defensiveAction() {
    // Защитный - защищается при низком HP
    if (this.memory.selfLowHp && !this.enemy.buffs.includes('🛡 Защита')) {
      return this.defend();
    }
    
    // Контратакует
    if (this.memory.lastAction === 'defend') {
      return this.basicAttack(0.9);
    }
    
    return this.basicAttack(0.85);
  }

  berserkAction() {
    // Берсерк - становится сильнее при низком HP
    const multiplier = this.memory.selfLowHp ? 1.8 : 1.2;
    
    if (this.memory.selfLowHp && Math.random() < 0.5) {
      return this.useAbility(multiplier);
    }
    
    return this.basicAttack(multiplier);
  }

  tacticalAction(turn) {
    // Тактический - использует способности по расписанию
    if (turn % 3 === 0 && this.enemy.abilities.length > 0) {
      return this.useAbility(1.3);
    }
    
    if (turn % 4 === 0 && this.memory.selfLowHp) {
      return this.defend();
    }
    
    return this.basicAttack(1.0);
  }

  supportAction() {
    // Поддержка - лечится и баффается
    if (this.memory.selfLowHp && !this.enemy.buffs.includes('🔮 Магический щит')) {
      return this.buff('🔮 Магический щит');
    }
    
    if (this.enemy.abilities.length > 0 && Math.random() < 0.4) {
      return this.useAbility();
    }
    
    return this.basicAttack(0.8);
  }

  basicAttack(multiplier = 1.0) {
    const baseDamage = this.enemy.damage + Math.floor(Math.random() * 8);
    const damage = Math.floor(baseDamage * multiplier);
    
    this.memory.lastAction = 'attack';
    return { type: 'attack', damage };
  }

  useAbility(multiplier = 1.0) {
    const ability = this.enemy.abilities[
      Math.floor(Math.random() * this.enemy.abilities.length)
    ];
    
    const damage = Math.floor((this.enemy.damage + 10) * multiplier);
    
    this.memory.lastAction = 'ability';
    return { 
      type: 'ability', 
      damage, 
      ability 
    };
  }

  defend() {
    this.memory.lastAction = 'defend';
    return { 
      type: 'defend',
      buff: '🛡 Защита'
    };
  }

  buff(name) {
    this.memory.lastAction = 'buff';
    return {
      type: 'buff',
      buff: name
    };
  }
}