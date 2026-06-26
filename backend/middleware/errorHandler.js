/* ================================================================
   middleware/errorHandler.js
   Global Express error handler — catches any error passed via
   next(err) and returns a consistent JSON response.
   ================================================================ */

'use strict';

function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message);

  const status  = err.status  || 500;
  const message = err.message || 'Internal server error';

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
