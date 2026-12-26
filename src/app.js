import { PhoenixProtocol } from './core/PhoenixProtocol.js';

document.addEventListener('DOMContentLoaded', async () => {
  console.log('🔥 Phoenix Protocol - Starting...');
  
  try {
    const game = new PhoenixProtocol();
    const initialized = await game.init();
    
    if (!initialized) {
      console.error('Failed to initialize game');
      return;
    }
    
    window.PhoenixProtocol = game;
    
    // ПРОВЕРЯЕМ НАЛИЧИЕ СОХРАНЕНИЯ
    const hasSave = game.saveManager.hasSave();
    
    if (hasSave) {
      // Загружаем сохранение вместо нового забега
      console.log('📂 Найдено сохранение, загружаем...');
      game.loadGame();
    } else {
      // Начинаем новую игру
      console.log('🆕 Начинаем новую игру');
      game.startNewRun();
    }
    
    console.log('✅ Phoenix Protocol - Ready!');
    
  } catch (error) {
    console.error('Critical error:', error);
  }
});

// Горячие клавиши
document.addEventListener('keydown', (e) => {
  const game = window.PhoenixProtocol;
  if (!game || game.isPaused) return;
  
  switch (e.key.toLowerCase()) {
    case ' ':
      e.preventDefault();
      game.playerAttack('basic');
      break;
    case 'escape':
      game.togglePause();
      break;
  }
});

export { PhoenixProtocol };