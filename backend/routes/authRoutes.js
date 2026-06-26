/* ================================================================
   routes/authRoutes.js
   POST /api/auth/signup  – register a new student
   POST /api/auth/login   – login and receive JWT
   ================================================================ */

'use strict';

const express = require('express');
const router  = express.Router();
const { signup, login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login',  login);

module.exports = router;
