import { eventBus } from '../core/EventBus.js';

export class CombatSystem {
  constructor(state, player) {
    this.state = state;
    this.player = player;
    this.inCombat = false;
    this.currentEnemy = null;
    this.turnNumber = 0;
  }

  startCombat(enemy) {
    this.inCombat = true;
    this.currentEnemy = enemy;
    this.turnNumber = 0;
    this.state.set('enemy', enemy);
    eventBus.emit('combat:started', enemy);
  }

  executePlayerAttack(type = 'basic', extraData = {}) {
    if (!this.inCombat || !this.currentEnemy) return;

    this.turnNumber++;

    let result;

    switch (type) {
      case 'basic':
        result = this.player.dealDamage(this.player.damage);
        break;
      case 'ability':
        result = this.player.dealDamage(extraData.damage || this.player.damage * 1.5);
        break;
      case 'item':
        result = { damage: extraData.damage || 0, isCrit: false };
        break;
      default:
        result = this.player.dealDamage(this.player.damage);
    }

    const actualDamage = this.currentEnemy.takeDamage(result.damage);

    const message = result.isCrit
      ? `💥 КРИТ! ${actualDamage} урона`
      : `⚔️ Атака: ${actualDamage} урона`;

    this.state.addLog(message);
    eventBus.emit('player:attacked', { damage: actualDamage, isCrit: result.isCrit });

    if (this.currentEnemy.hp <= 0) {
      this.inCombat = false;
      return;
    }

    // Ответ врага
    setTimeout(() => this.enemyTurn(), 500);
  }

  enemyTurn() {
    if (!this.inCombat || !this.currentEnemy) return;

    const action = this.currentEnemy.decideAction(this.turnNumber);

    switch (action.type) {
      case 'attack':
        this.player.takeDamage(action.damage, this.currentEnemy.name);
        this.state.addLog(`👹 ${this.currentEnemy.name} атакует: ${action.damage} урона`);
        break;
      case 'ability':
        this.player.takeDamage(action.damage, action.ability);
        this.state.addLog(`👹 ${this.currentEnemy.name} использует ${action.ability}: ${action.damage} урона`);
        break;
    }

    eventBus.emit('enemy:attacked', { enemy: this.currentEnemy, action });
  }

  checkEnemyDeath() {
    if (this.currentEnemy && this.currentEnemy.hp <= 0) {
      this.inCombat = false;
      eventBus.emit('enemy:defeated', this.currentEnemy);
    }
  }

  endCombat() {
    this.inCombat = false;
    this.currentEnemy = null;
    this.state.set('enemy', null);
  }
}