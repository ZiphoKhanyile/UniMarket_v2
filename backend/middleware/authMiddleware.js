/* ================================================================
   middleware/authMiddleware.js
   Verifies the JWT sent in the Authorization header.
   Usage: router.get('/protected', protect, controller)
   ================================================================ */

'use strict';

const jwt = require('jsonwebtoken');

/**
 * protect – checks for a valid Bearer JWT in Authorization header.
 * Attaches decoded payload to req.user so downstream controllers
 * can access req.user.userId, req.user.role, etc.
 */
function protect(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided. Please log in.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;   // { userId, role, email, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

/**
 * adminOnly – use AFTER protect. Rejects non-admin users.
 */
function adminOnly(req, res, next) {
  if (req.user?.role !== 'Admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  next();
}

module.exports = { protect, adminOnly };
