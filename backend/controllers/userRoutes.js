/* ================================================================
   routes/userRoutes.js
   GET /api/users/me           – my profile (auth required)
   GET /api/users/activity     – my listings & purchases (auth required)
   GET /api/admin/users        – all users (admin only)
   DELETE /api/admin/users/:id – delete user (admin only)
   GET /api/admin/stats        – dashboard stats (admin only)
   ================================================================ */

'use strict';

const express  = require('express');
const router   = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  getMyProfile,
  getMyActivity,
  getAllUsers,
  deleteUser,
  getDashboardStats
} = require('../controllers/userController');

// Student routes
router.get('/me',       protect, getMyProfile);
router.get('/activity', protect, getMyActivity);

// Admin routes
router.get('/admin/users',        protect, adminOnly, getAllUsers);
router.delete('/admin/users/:id', protect, adminOnly, deleteUser);
router.get('/admin/stats',        protect, adminOnly, getDashboardStats);

module.exports = router;
