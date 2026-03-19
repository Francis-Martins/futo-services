const express = require('express');
const router = express.Router();
const {
  submitReview,
  getProviderReviews,
  deleteReview
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

// Public — anyone can read reviews
router.get('/:provider_id',   getProviderReviews);

// Protected — must be logged in
router.post('/:provider_id',          protect, submitReview);
router.delete('/:review_id/delete',   protect, deleteReview);

module.exports = router;