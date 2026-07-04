const { generateResponse } = require('../services/openai.service');
const logger = require('../utils/logger');

/**
 * Procesa un mensaje de chat y devuelve la respuesta de OpenAI.
 * Capa de orquestación desacoplada del canal (Telegram, WhatsApp, etc.).
 *
 * @param {string} message - Texto del mensaje del usuario
 * @returns {Promise<string>} Respuesta generada
 */
async function handleChatMessage(message) {
  if (!message || !message.trim()) {
    throw new Error('El mensaje no puede estar vacío');
  }

  logger.info('Procesando mensaje de chat');

  const response = await generateResponse(message.trim());

  return response;
}

module.exports = { handleChatMessage };
