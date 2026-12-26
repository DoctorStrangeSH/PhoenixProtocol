import { eventBus } from '../core/EventBus.js';

/**
 * Контроллер анимаций для PhoenixProtocol
 * Управляет анимациями атак, эффектов и переходов
 */
export class AnimationController {
  constructor() {
    this.animations = [];
    this.activeAnimations = new Map();
    this.defaultDuration = 300;
  }

  // Добавить анимацию
  addAnimation(config) {
    const animation = {
      id: Date.now(),
      ...config,
      progress: 0,
      isComplete: false,
      isPlaying: false,
      startTime: null,
    };
    
    this.animations.push(animation);
    return animation.id;
  }

  // Запустить анимацию
  play(id) {
    const animation = this.animations.find(a => a.id === id);
    if (!animation) return;
    
    animation.isPlaying = true;
    animation.startTime = performance.now();
    this.activeAnimations.set(id, animation);
    
    return id;
  }

  // Остановить анимацию
  stop(id) {
    const animation = this.animations.find(a => a.id === id);
    if (!animation) return;
    
    animation.isPlaying = false;
    this.activeAnimations.delete(id);
  }

  // Обновление всех активных анимаций
  update() {
    const now = performance.now();
    
    this.activeAnimations.forEach((animation, id) => {
      if (!animation.isPlaying) return;
      
      const elapsed = now - animation.startTime;
      const duration = animation.duration || this.defaultDuration;
      
      animation.progress = Math.min(1, elapsed / duration);
      
      if (animation.onUpdate) {
        animation.onUpdate(animation.progress);
      }
      
      if (animation.progress >= 1) {
        animation.isComplete = true;
        animation.isPlaying = false;
        
        if (animation.onComplete) {
          animation.onComplete();
        }
        
        this.activeAnimations.delete(id);
      }
    });
    
    // Очистка завершённых анимаций
    this.animations = this.animations.filter(a => !a.isComplete || a.loop);
  }

  // Анимация атаки
  playAttackAnimation(target = 'enemy') {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = target === 'enemy' ? rect.width - 150 : 150;
    const y = rect.height / 2;
    
    // Создаём частицы атаки
    for (let i = 0; i < 10; i++) {
      const particle = document.createElement('div');
      particle.className = 'attack-particle';
      particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 8px;
        height: 8px;
        background: #ff4500;
        border-radius: 50%;
        pointer-events: none;
        z-index: 100;
        box-shadow: 0 0 10px #ff4500;
        animation: particleBurst 0.5s ease-out forwards;
        animation-delay: ${Math.random() * 0.1}s;
      `;
      
      const angle = (Math.PI * 2 / 10) * i;
      const speed = 50 + Math.random() * 30;
      const dx = Math.cos(angle) * speed;
      const dy = Math.sin(angle) * speed;
      
      particle.style.setProperty('--dx', `${dx}px`);
      particle.style.setProperty('--dy', `${dy}px`);
      
      document.body.appendChild(particle);
      
      setTimeout(() => particle.remove(), 600);
    }
    
    // Тряска canvas
    canvas.classList.add('shake');
    setTimeout(() => canvas.classList.remove('shake'), 500);
  }

  // Анимация смерти врага
  playEnemyDeathAnimation() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = rect.width - 150;
    const y = rect.height / 2;
    
    // Частицы распада
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 6px;
        height: 6px;
        background: ${i % 2 === 0 ? '#ff0000' : '#ff6600'};
        border-radius: 50%;
        pointer-events: none;
        z-index: 100;
        animation: particleFadeOut 1s ease-out forwards;
        animation-delay: ${Math.random() * 0.2}s;
      `;
      
      const angle = Math.random() * Math.PI * 2;
      const speed = 30 + Math.random() * 50;
      particle.style.setProperty('--dx', `${Math.cos(angle) * speed}px`);
      particle.style.setProperty('--dy', `${Math.sin(angle) * speed}px`);
      
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1200);
    }
  }

  // Анимация возрождения
  playReviveAnimation() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = 150;
    const y = rect.height / 2;
    
    // Золотые частицы
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: #ffd700;
        border-radius: 50%;
        pointer-events: none;
        z-index: 100;
        box-shadow: 0 0 10px #ffd700;
        animation: reviveParticle 1.5s ease-out forwards;
        animation-delay: ${Math.random() * 0.3}s;
      `;
      
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1800);
    }
    
    // Вспышка
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #ffd700;
      pointer-events: none;
      z-index: 99;
      animation: flashFade 1s ease-out;
    `;
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 1000);
  }

  // Анимация активации рун
  playRuneAnimation() {
    const runeSlots = document.getElementById('rune-slots');
    if (!runeSlots) return;
    
    runeSlots.style.animation = 'runeActivate 0.5s ease';
    setTimeout(() => runeSlots.style.animation = '', 500);
  }

  // Анимация получения предмета
  playItemAnimation() {
    const inventory = document.getElementById('inventory-container');
    if (!inventory) return;
    
    inventory.style.animation = 'itemGlow 0.5s ease';
    setTimeout(() => inventory.style.animation = '', 500);
  }

  // Плавное появление элемента
  fadeIn(element, duration = 300) {
    if (!element) return;
    
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  }

  // Плавное исчезновение элемента
  fadeOut(element, duration = 300) {
    if (!element) return;
    
    element.style.transition = `opacity ${duration}ms ease`;
    element.style.opacity = '0';
    
    setTimeout(() => {
      if (element.parentNode) {
        element.parentNode.removeChild(element);
      }
    }, duration);
  }

  // Анимация числа (счётчик)
  animateNumber(element, start, end, duration = 500) {
    if (!element) return;
    
    const startTime = performance.now();
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3); // Ease out
      
      const current = Math.floor(start + (end - start) * eased);
      element.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    
    requestAnimationFrame(update);
  }

  // Очистка
  clear() {
    this.animations = [];
    this.activeAnimations.clear();
  }
}

// Добавляем CSS анимации в документ
const style = document.createElement('style');
style.textContent = `
  @keyframes particleBurst {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
  }
  
  @keyframes particleFadeOut {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
  }
  
  @keyframes reviveParticle {
    0% { transform: translate(0, 0) scale(0); opacity: 1; }
    50% { transform: translate(var(--dx, 20px), var(--dy, -30px)) scale(1.5); opacity: 1; }
    100% { transform: translate(var(--dx, 40px), var(--dy, -60px)) scale(0); opacity: 0; }
  }
  
  @keyframes flashFade {
    0% { opacity: 0.5; }
    100% { opacity: 0; }
  }
  
  @keyframes runeActivate {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); filter: brightness(1.5); }
  }
  
  @keyframes itemGlow {
    0%, 100% { box-shadow: 0 0 5px rgba(255, 215, 0, 0.3); }
    50% { box-shadow: 0 0 20px rgba(255, 215, 0, 0.8); }
  }
`;
document.head.appendChild(style);