const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

router.get('/', searchController.smartSearch);
router.get('/suggestions', searchController.getSuggestions);

module.exports = router;
