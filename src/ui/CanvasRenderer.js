export class CanvasRenderer {
  constructor(state, game) {
    this.state = state;
    this.game = game;
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.isRunning = false;
    this.shakeAmount = 0;
    this.shakeDuration = 0;
    this.particles = [];
    this.frameCount = 0;
    
    if (this.canvas) {
      this.canvas.width = 600;
      this.canvas.height = 400;
      this.ctx.imageSmoothingEnabled = true;
    }
  }

  start() {
    if (this.isRunning || !this.ctx) return;
    this.isRunning = true;
    this.loop();
  }

  stop() {
    this.isRunning = false;
  }

  loop() {
    if (!this.isRunning || !this.ctx) return;
    
    this.frameCount++;
    this.ctx.clearRect(0, 0, 600, 400);
    
    // Тряска экрана
    if (this.shakeDuration > 0) {
      const dx = (Math.random() - 0.5) * this.shakeAmount * 2;
      const dy = (Math.random() - 0.5) * this.shakeAmount * 2;
      this.ctx.translate(dx, dy);
      this.shakeDuration--;
    }
    
    this.drawBackground();
    this.drawPlayer();
    this.drawEnemy();
    this.drawParticles();
    this.drawHUD();
    
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    
    requestAnimationFrame(() => this.loop());
  }

  drawBackground() {
    const ctx = this.ctx;
    const grad = ctx.createRadialGradient(300, 200, 0, 300, 200, 350);
    grad.addColorStop(0, '#1a1005');
    grad.addColorStop(0.5, '#0d0d0d');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 400);
    
    // Фоновые частицы
    ctx.fillStyle = 'rgba(255, 69, 0, 0.03)';
    for (let i = 0; i < 8; i++) {
      const x = Math.sin(this.frameCount * 0.02 + i) * 200 + 300;
      const y = Math.cos(this.frameCount * 0.03 + i) * 150 + 200;
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawPlayer() {
    const ctx = this.ctx;
    const x = 150, y = 200;
    const player = this.state.get('player') || {};
    const phoenixFlame = this.state.get('run.phoenixFlame') || 0;
    
    ctx.save();
    ctx.translate(x, y);
    
    // Пульсация
    const pulse = Math.sin(this.frameCount * 0.05) * 0.05 + 1;
    const scale = 1 + pulse;
    ctx.scale(scale, scale);
    
    // Свечение
    ctx.shadowColor = '#ff4500';
    ctx.shadowBlur = 20 + phoenixFlame * 2;
    
    // Тело Феникса
    const gradient = ctx.createRadialGradient(0, 0, 10, 0, 0, 35);
    gradient.addColorStop(0, '#ffaa00');
    gradient.addColorStop(0.5, '#ff6600');
    gradient.addColorStop(1, '#cc3300');
    
    ctx.beginPath();
    ctx.arc(0, 0, 35, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Крылья
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 3;
    ctx.shadowBlur = 15;
    
    // Левое крыло
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(-50, -30, -70, -10);
    ctx.quadraticCurveTo(-50, 10, -20, 0);
    ctx.stroke();
    
    // Правое крыло
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.quadraticCurveTo(50, -30, 70, -10);
    ctx.quadraticCurveTo(50, 10, 20, 0);
    ctx.stroke();
    
    // Глаза
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-10, -5, 5, 0, Math.PI * 2);
    ctx.arc(10, -5, 5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(-8, -5, 2, 0, Math.PI * 2);
    ctx.arc(12, -5, 2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
    
    // Имя и HP
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(player.name || 'Феникс', x, y + 55);
    
    // Мини HP бар
    const hpPercent = (player.hp || 0) / (player.maxHp || 100);
    const barWidth = 80;
    const barHeight = 6;
    const barX = x - barWidth / 2;
    const barY = y + 62;
    
    ctx.fillStyle = '#333333';
    ctx.fillRect(barX, barY, barWidth, barHeight);
    
    ctx.fillStyle = hpPercent > 0.5 ? '#44ff44' : hpPercent > 0.25 ? '#ffaa00' : '#ff4444';
    ctx.fillRect(barX, barY, barWidth * hpPercent, barHeight);
  }

  drawEnemy() {
    const ctx = this.ctx;
    const enemy = this.game.enemy; // Берем врага напрямую из game
    
    if (!enemy) {
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = '16px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Пустая комната', 450, 200);
      return;
    }
    
    const x = 450, y = 200;
    
    ctx.save();
    ctx.translate(x, y);
    
    // Анимация парения
    const float = Math.sin(this.frameCount * 0.03) * 5;
    ctx.translate(0, float);
    
    // Свечение
    ctx.shadowColor = enemy.color || '#ff0000';
    ctx.shadowBlur = enemy.isBoss ? 35 : 20;
    
    // Тело врага
    const size = enemy.isBoss ? 40 : enemy.isElite ? 35 : 30;
    
    const gradient = ctx.createRadialGradient(0, 0, size * 0.3, 0, 0, size);
    gradient.addColorStop(0, enemy.color || '#cc0000');
    gradient.addColorStop(1, '#000000');
    
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Спрайт
    ctx.shadowBlur = 0;
    ctx.font = `${size}px serif`;
    ctx.textAlign = 'center';
    ctx.fillText(enemy.sprite || '👾', 0, size * 0.3);
    
    ctx.restore();
    
    // Имя врага
    ctx.fillStyle = '#ffffff';
    ctx.font = '13px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(enemy.name || 'Враг', x, y + 55);
    
    // HP бар врага
    const hpPercent = (enemy.hp || 0) / (enemy.maxHp || 1);
    const barWidth = 100;
    const barHeight = 8;
    const barX = x - barWidth / 2;
    const barY = y + 62;
    
    ctx.fillStyle = '#333333';
    ctx.fillRect(barX, barY, barWidth, barHeight);
    
    const hpGradient = ctx.createLinearGradient(barX, 0, barX + barWidth, 0);
    if (enemy.isBoss) {
      hpGradient.addColorStop(0, '#cc00ff');
      hpGradient.addColorStop(1, '#ff00ff');
    } else {
      hpGradient.addColorStop(0, '#ff4444');
      hpGradient.addColorStop(1, '#ff8888');
    }
    
    ctx.fillStyle = hpGradient;
    ctx.fillRect(barX, barY, barWidth * hpPercent, barHeight);
    
    // Текст HP
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.floor(enemy.hp || 0)}/${enemy.maxHp || 1}`, x, y + 58);
    
    // Баффы врага
    if (enemy.buffs && enemy.buffs.length > 0) {
      ctx.fillStyle = '#ffaaaa';
      ctx.font = '9px "Segoe UI", sans-serif';
      enemy.buffs.forEach((buff, i) => {
        ctx.fillText(buff, x, y + 73 + i * 12);
      });
    }
    
    // Фаза босса
    if (enemy.isBoss && enemy.currentPhase === 2) {
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillText('⭐ Фаза 2', x, y + 85);
    }
  }

  drawParticles() {
    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life -= 0.02;
      
      if (p.life > 0 && this.ctx) {
        this.ctx.save();
        this.ctx.globalAlpha = p.life;
        this.ctx.fillStyle = p.color;
        this.ctx.shadowColor = p.color;
        this.ctx.shadowBlur = 5;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
        return true;
      }
      return false;
    });
    
    if (this.particles.length > 200) {
      this.particles = this.particles.slice(-150);
    }
  }

  spawnParticles(x, y, count, color) {
    for (let i = 0; i < (count || 10); i++) {
      this.particles.push({
        x: x || 300 + Math.random() * 200 - 100,
        y: y || 200 + Math.random() * 100 - 50,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6 - 2,
        life: 1,
        size: Math.random() * 3 + 1,
        color: color || '#ff4500'
      });
    }
  }

  drawHUD() {
    const ctx = this.ctx;
    const circle = this.state.get('run.circle') || 1;
    
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Круг ${circle}/10`, 300, 25);
    
    // Подсказка по управлению
    if (!this.game.enemy) {
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillText('Нажми "Атака" для продолжения', 300, 370);
    }
  }

  shake(intensity = 5) {
    this.shakeAmount = intensity;
    this.shakeDuration = 10;
  }
}