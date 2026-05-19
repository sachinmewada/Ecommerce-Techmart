const express = require('express');
const router = express.Router();
const couponController = require('../controllers/couponController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Customer
router.post('/apply', verifyToken, couponController.applyCoupon);

// Admin
router.post('/admin', verifyAdmin, couponController.createCoupon);
router.get('/admin', verifyAdmin, couponController.listCoupons);
router.delete('/admin/:code', verifyAdmin, couponController.deleteCoupon);

module.exports = router;
