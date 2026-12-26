import { eventBus } from '../core/EventBus.js';

export class GiftSystem {
  constructor(state) {
    this.state = state;
    
    this.giftDefinitions = {
      fireball: { id: 'fireball', name: '🔥 Огненный шар', branch: 'flame', damage: 30, cooldown: 2, description: 'Наносит 30 урона' },
      ashShield: { id: 'ashShield', name: '🛡 Пепельный щит', branch: 'ash', heal: 25, shield: 15, cooldown: 3, description: '+25 HP и щит' },
      dive: { id: 'dive', name: '🦅 Пике', branch: 'wings', damage: 25, cooldown: 2, description: 'Наносит 25 урона' },
      firestorm: { id: 'firestorm', name: '🌪 Огненный шторм', branch: 'flame', damage: 50, cooldown: 3, description: 'Наносит 50 урона' },
      memoryBurn: { id: 'memoryBurn', name: '🔥 Ожог памяти', branch: 'memory', damage: 20, heal: 10, cooldown: 2, description: '20 урона + 10 HP' },
    };
  }

  addRandomGift() {
    const gifts = Object.values(this.giftDefinitions);
    const gift = gifts[Math.floor(Math.random() * gifts.length)];
    return this.addGift(gift.id);
  }

  addGift(giftId) {
    const definition = this.giftDefinitions[giftId];
    if (!definition) return false;
    
    const playerGifts = this.state.get('player.gifts') || [];
    
    if (playerGifts.length >= 5) {
      eventBus.emit('gift:full');
      return false;
    }
    
    const gift = { ...definition, cooldown: 0 };
    playerGifts.push(gift);
    this.state.set('player.gifts', [...playerGifts]);
    
    this.state.addLog(`🎁 Получен дар: ${gift.name}`);
    eventBus.emit('gift:added', gift);
    return gift;
  }

  useGift(index) {
    const playerGifts = this.state.get('player.gifts') || [];
    if (index < 0 || index >= playerGifts.length) return null;
    
    const gift = playerGifts[index];
    if (gift.cooldown > 0) {
      this.state.addLog('Дар на перезарядке!');
      return null;
    }
    
    const result = {
      damage: gift.damage || 0,
      heal: gift.heal || 0,
      shield: gift.shield || 0
    };
    
    gift.cooldown = gift.cooldown || 2;
    this.state.set('player.gifts', [...playerGifts]);
    
    // Таймер кулдауна
    const timer = setInterval(() => {
      const gifts = this.state.get('player.gifts') || [];
      const g = gifts.find(g => g.id === gift.id);
      if (!g) { clearInterval(timer); return; }
      
      g.cooldown--;
      if (g.cooldown <= 0) {
        g.cooldown = 0;
        clearInterval(timer);
      }
      
      this.state.set('player.gifts', [...gifts]);
    }, 1000);
    
    this.state.addLog(`✨ Использован: ${gift.name}`);
    eventBus.emit('gift:used', { gift, result });
    return result;
  }
}