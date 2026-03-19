const express = require('express');
const router = express.Router();
const {
  createProvider,
  getAllProviders,
  getProviderById,
  updateProvider,
  getMyProfile
} = require('../controllers/providerController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/',     getAllProviders);
router.get('/:id',  getProviderById);

// Protected routes (must be logged in)
router.post('/',    protect, createProvider);
router.put('/',     protect, updateProvider);
router.get('/me/profile', protect, getMyProfile);

module.exports = router;