const logger = require('../utils/logger');

/**
 * Middleware global de manejo de errores para Express.
 */
function errorHandler(err, req, res, _next) {
  logger.error('Error en la aplicación:', err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Error interno del servidor',
  });
}

module.exports = errorHandler;
