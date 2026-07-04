require('dotenv').config();

const requiredEnvVars = ['OPENAI_API_KEY', 'TELEGRAM_BOT_TOKEN'];

const missingVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingVars.length > 0) {
  throw new Error(
    `Faltan variables de entorno requeridas: ${missingVars.join(', ')}`
  );
}

const telegramMode = (process.env.TELEGRAM_MODE || 'polling').toLowerCase();

if (!['polling', 'webhook'].includes(telegramMode)) {
  throw new Error('TELEGRAM_MODE debe ser "polling" o "webhook"');
}

if (telegramMode === 'webhook' && !process.env.TELEGRAM_WEBHOOK_URL) {
  throw new Error(
    'TELEGRAM_WEBHOOK_URL es requerida cuando TELEGRAM_MODE=webhook'
  );
}

let telegramWebhookPath = null;

if (telegramMode === 'webhook') {
  try {
    const webhookUrl = new URL(process.env.TELEGRAM_WEBHOOK_URL);
    telegramWebhookPath = webhookUrl.pathname;
  } catch {
    throw new Error('TELEGRAM_WEBHOOK_URL debe ser una URL válida (HTTPS)');
  }
}

module.exports = {
  port: process.env.PORT || 3000,
  openaiApiKey: process.env.OPENAI_API_KEY,
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
  telegramMode,
  telegramWebhookUrl: process.env.TELEGRAM_WEBHOOK_URL,
  telegramWebhookPath,
  telegramWebhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET || null,
};
