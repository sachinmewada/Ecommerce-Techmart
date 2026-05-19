const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Public tracking route mapping natively
router.get('/:id/track', orderController.getTrackingInfo);

// All other order routes are protected
router.use(verifyToken);

// ━━━━ SPECIFIC ROUTES FIRST (Crucial for Express) ━━━━

// GET /api/orders/my-orders -> Logged in user's orders
router.get('/my-orders', orderController.getMyOrders);

// POST /api/orders/guest -> Guest Checkout mapping
router.post('/guest', orderController.createGuestOrder);

// ━━━━ GENERAL ROUTES LAST ━━━━

// GET /api/orders -> All orders with customer info
router.get('/', orderController.getAllOrders);

// GET /api/orders/:id -> Single order with all items
router.get('/:id', orderController.getOrderById);

// POST /api/orders -> Create new order
router.post('/', orderController.createOrder);

// PUT /api/orders/:id/status -> Update order status
router.put('/:id/status', verifyAdmin, orderController.updateOrderStatus);

// DELETE /api/orders/:id -> Cancel order
router.delete('/:id', orderController.cancelOrder);

module.exports = router;
