const TelegramBot = require('node-telegram-bot-api');
const {
  telegramBotToken,
  telegramMode,
  telegramWebhookUrl,
  telegramWebhookPath,
  telegramWebhookSecret,
} = require('../config/env');
const { handleChatMessage } = require('../controllers/chat.controller');
const logger = require('../utils/logger');

let bot = null;

async function handleIncomingMessage(msg) {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (!text) {
    await bot.sendMessage(
      chatId,
      'Por ahora solo puedo procesar mensajes de texto. ¿En qué puedo ayudarte con tu estilo?'
    );
    return;
  }

  if (text.startsWith('/start')) {
    await bot.sendMessage(
      chatId,
      'Hola 👋\n\nSoy StyleMate AI.\n\nTu asesor de imagen personal.\n\n¿En qué puedo ayudarte hoy?'
    );
    return;
  }

  try {
    await bot.sendChatAction(chatId, 'typing');

    const response = await handleChatMessage(text);

    await bot.sendMessage(chatId, response);
  } catch (error) {
    logger.error('Error al procesar mensaje de Telegram:', error.message);

    await bot.sendMessage(
      chatId,
      'Lo siento, ocurrió un error al procesar tu mensaje. Por favor, inténtalo de nuevo.'
    );
  }
}

function registerMessageHandlers(botInstance) {
  botInstance.on('message', handleIncomingMessage);

  botInstance.on('polling_error', (error) => {
    logger.error('Error de polling de Telegram:', error.message);
  });
}

async function initPollingBot() {
  bot = new TelegramBot(telegramBotToken);

  await bot.deleteWebHook({ drop_pending_updates: false });
  bot.startPolling();
  registerMessageHandlers(bot);

  logger.info('Bot de Telegram iniciado en modo polling');

  return bot;
}

function registerWebhookRoute(app, botInstance) {
  app.post(telegramWebhookPath, (req, res) => {
    if (telegramWebhookSecret) {
      const token = req.headers['x-telegram-bot-api-secret-token'];

      if (token !== telegramWebhookSecret) {
        logger.warn('Webhook rechazado: secret token inválido');
        return res.sendStatus(403);
      }
    }

    botInstance.processUpdate(req.body);
    res.sendStatus(200);
  });
}

async function initWebhookBot(app) {
  bot = new TelegramBot(telegramBotToken);
  registerMessageHandlers(bot);
  registerWebhookRoute(app, bot);

  const webhookOptions = telegramWebhookSecret
    ? { secret_token: telegramWebhookSecret }
    : {};

  await bot.setWebHook(telegramWebhookUrl, webhookOptions);

  logger.info(`Bot de Telegram iniciado en modo webhook: ${telegramWebhookUrl}`);

  return bot;
}

/**
 * Inicializa el bot según TELEGRAM_MODE (polling | webhook).
 * En modo webhook requiere la instancia de Express para registrar la ruta POST.
 */
async function initTelegramBot(app) {
  if (telegramMode === 'webhook') {
    return initWebhookBot(app);
  }

  return initPollingBot();
}

function getBot() {
  return bot;
}

module.exports = { initTelegramBot, getBot };
