const express = require('express');
const router = express.Router();
const { searchProviders } = require('../controllers/searchController');

router.get('/', searchProviders);

module.exports = router;