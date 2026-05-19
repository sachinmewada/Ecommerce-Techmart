const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middleware/auth');

// All cart routes require authentication for DB operations
// Guest operations will be handled purely on frontend via localStorage

router.get('/', verifyToken, cartController.getCart);
router.post('/add', verifyToken, cartController.addToCart);
router.put('/update', verifyToken, cartController.updateQuantity);
router.delete('/remove/:cart_id', verifyToken, cartController.removeFromCart);
router.post('/remove-selected', verifyToken, cartController.removeSelected);
router.post('/sync', verifyToken, cartController.syncCart);
router.post('/coupon', cartController.applyCoupon); // Coupon check doesn't strictly need auth
router.post('/wishlist', verifyToken, cartController.moveToWishlist);

module.exports = router;
