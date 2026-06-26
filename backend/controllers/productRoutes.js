/* ================================================================
   routes/productRoutes.js
   GET    /api/products        – list all products (public)
   GET    /api/products/:id    – single product (public)
   POST   /api/products        – create listing (auth required)
   PUT    /api/products/:id    – update listing (auth required)
   DELETE /api/products/:id    – remove listing (auth required)
   ================================================================ */

'use strict';

const express  = require('express');
const router   = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.get('/',     getAllProducts);
router.get('/:id',  getProductById);
router.post('/',    protect, createProduct);
router.put('/:id',  protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
