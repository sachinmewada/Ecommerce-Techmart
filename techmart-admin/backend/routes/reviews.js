const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// PUT /api/reviews/:id/helpful -> Mark review as helpful mapping natively
router.put('/:id/helpful', reviewController.markHelpful);

module.exports = router;
