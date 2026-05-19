const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// All reports must be firmly bounded to strictly authorized agents/admins
router.use(verifyToken);
router.use(verifyAdmin);

// GET /api/reports/analytics -> Unified dashboard data
router.get('/analytics', reportController.getUnifiedAnalytics);

// GET /api/reports/sales
router.get('/sales', reportController.getSalesReport);

// GET /api/reports/inventory
router.get('/inventory', reportController.getInventoryReport);

// GET /api/reports/orders
router.get('/orders', reportController.getOrdersReport);

module.exports = router;
