const express = require('express');
const router = express.Router();
const {
  addService,
  getProviderServices,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect } = require('../middleware/auth');

// Public
router.get('/:provider_id', getProviderServices);

// Protected
router.post('/',                    protect, addService);
router.put('/:service_id',          protect, updateService);
router.delete('/:service_id',       protect, deleteService);

module.exports = router;