/* ================================================================
   routes/reviewRoutes.js
   GET    /api/reviews/:productId  – get reviews for a product
   POST   /api/reviews             – submit a review (auth required)
   DELETE /api/reviews/:id         – delete a review (auth required)
   ================================================================ */

'use strict';

const express  = require('express');
const router   = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getReviewsByProduct, createReview, deleteReview } = require('../controllers/reviewController');

router.get('/:productId', getReviewsByProduct);
router.post('/',          protect, createReview);
router.delete('/:id',     protect, deleteReview);

module.exports = router;
