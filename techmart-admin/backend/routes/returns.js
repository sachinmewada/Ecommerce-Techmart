const express = require('express');
const router = express.Router();
const returnController = require('../controllers/returnController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Customer
router.post('/orders/:id/return', verifyToken, returnController.requestReturn);

// Admin
router.get('/admin', verifyAdmin, returnController.listAllReturns);
router.put('/admin/:id', verifyAdmin, returnController.updateReturnStatus);

module.exports = router;
