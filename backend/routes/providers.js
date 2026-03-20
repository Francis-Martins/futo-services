const express = require('express');
const router = express.Router();
const {
  createProvider,
  getAllProviders,
  getProviderById,
  trackWhatsApp,
  updateProvider,
  getMyProfile
} = require('../controllers/providerController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/',                        getAllProviders);
router.get('/me/profile', protect,     getMyProfile);
router.get('/:id',                     getProviderById);
router.post('/:id/track-whatsapp',     trackWhatsApp);

// Protected routes
router.post('/',    protect, createProvider);
router.put('/',     protect, updateProvider);

module.exports = router;