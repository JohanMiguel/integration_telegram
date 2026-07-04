# StyleMate AI

Asistente de imagen personal impulsado por OpenAI, accesible mediante Telegram.

## Requisitos

- Node.js 18+
- Cuenta de OpenAI con API key
- Bot de Telegram creado con [@BotFather](https://t.me/BotFather)

## Instalación

```bash
npm install
```

## Configuración

Copia `.env.example` a `.env` y completa las variables:

```env
PORT=3000
OPENAI_API_KEY=tu_api_key_de_openai
TELEGRAM_BOT_TOKEN=tu_token_de_telegram

# polling (desarrollo local) | webhook (producción)
TELEGRAM_MODE=polling
TELEGRAM_WEBHOOK_URL=https://tudominio.com/telegram/webhook
TELEGRAM_WEBHOOK_SECRET=opcional_token_secreto
```

### Modos de Telegram

| Modo | Variable | Uso |
|------|----------|-----|
| **polling** | `TELEGRAM_MODE=polling` | Desarrollo local. El servidor consulta Telegram periódicamente. |
| **webhook** | `TELEGRAM_MODE=webhook` | Producción. Telegram envía mensajes a tu URL HTTPS pública. |

Para webhook, configura `TELEGRAM_WEBHOOK_URL` con la URL completa del endpoint, por ejemplo:

```
https://tudominio.com/telegram/webhook
```

El path (`/telegram/webhook`) debe coincidir con la ruta registrada en Express.

## Ejecución

```bash
# Desarrollo (con recarga automática)
npm run dev

# Producción
npm start
```

## Estructura del proyecto

```
src/
├── config/          # Variables de entorno y configuración
├── controllers/   # Orquestación de lógica de negocio
├── routes/          # Rutas HTTP (health check, futuras APIs)
├── services/        # Comunicación con servicios externos (OpenAI)
├── prompts/         # System prompts para IA
├── middleware/      # Middleware de Express
├── telegram/        # Módulo del bot de Telegram
├── utils/           # Utilidades compartidas (logger, etc.)
├── app.js           # Configuración de Express
└── server.js        # Punto de entrada
```

## Flujo de mensajes

```
Usuario → Telegram Bot → Controller → OpenAI Service → Respuesta → Telegram
```

## Roadmap

- [ ] WhatsApp
- [ ] Base de datos y memoria de usuario
- [ ] Gestión de guardarropa
- [ ] Recomendaciones de outfits
- [ ] Reconocimiento de prendas
