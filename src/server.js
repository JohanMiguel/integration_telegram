const app = require('./app');
const { port, telegramMode } = require('./config/env');
const { initTelegramBot } = require('./telegram/bot');
const logger = require('./utils/logger');

async function startServer() {
  try {
    await initTelegramBot(app);

    app.listen(port, () => {
      logger.info(`StyleMate AI corriendo en http://localhost:${port}`);
      logger.info(`Modo Telegram: ${telegramMode}`);
    });
  } catch (error) {
    logger.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
}

startServer();
