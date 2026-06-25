/* ================================================================
   server.js – UniMarket Express Server
   Entry point for the Node.js backend.

   Start:  node server.js
   Dev:    nodemon server.js

   API base: http://localhost:3000/api
   ================================================================ */

'use strict';

require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const rateLimit  = require('express-rate-limit');

const authRoutes    = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const reviewRoutes  = require('./routes/reviewRoutes');
const userRoutes    = require('./routes/userRoutes');
const errorHandler  = require('./middleware/errorHandler');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Security middleware ───────────────────────────────────── */

// Helmet sets secure HTTP headers (XSS protection, no sniff, etc.)
app.use(helmet());

// CORS — only allow requests from your frontend origin
app.use(cors({
  origin:      process.env.CLIENT_ORIGIN || 'http://127.0.0.1:5500',
  credentials: true,
  methods:     ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

// Rate limiting — max 100 requests per 15 min per IP (prevents brute force)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      100,
  message:  { error: 'Too many requests. Please slow down.' }
});
app.use('/api/', limiter);

// Stricter limiter on auth endpoints only (max 10 per 15 min)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      10,
  message:  { error: 'Too many login attempts. Try again later.' }
});
app.use('/api/auth/', authLimiter);

/* ── Body parser ───────────────────────────────────────────── */
app.use(express.json({ limit: '10kb' }));  // reject oversized bodies

/* ── Health check ──────────────────────────────────────────── */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/* ── API routes ────────────────────────────────────────────── */
app.use('/api/auth',     authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/reviews',  reviewRoutes);
app.use('/api/users',    userRoutes);

/* ── 404 handler ───────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` });
});

/* ── Global error handler ──────────────────────────────────── */
app.use(errorHandler);

/* ── Start server ──────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`UniMarket API running on http://localhost:${PORT}/api`);
});

module.exports = app;
