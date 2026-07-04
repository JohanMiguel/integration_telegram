const OpenAI = require('openai');
const { openaiApiKey } = require('../config/env');
const { SYSTEM_PROMPT } = require('../prompts/systemPrompt');

const openai = new OpenAI({ apiKey: openaiApiKey });

/**
 * Genera una respuesta utilizando OpenAI.
 * Única responsabilidad: comunicarse con la API de OpenAI.
 *
 * @param {string} message - Mensaje del usuario
 * @returns {Promise<string>} Respuesta generada
 */
async function generateResponse(message) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: message },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  const response = completion.choices[0]?.message?.content;

  if (!response) {
    throw new Error('OpenAI no devolvió una respuesta válida');
  }

  return response.trim();
}

module.exports = { generateResponse };
