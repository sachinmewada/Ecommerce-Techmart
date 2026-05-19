const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Require authentication for all inventory routes
router.use(verifyToken);

// GET /api/inventory -> All products with stock levels
router.get('/', inventoryController.getAllInventory);

// GET /api/inventory/metrics -> SKU count, Low, Out
router.get('/metrics', inventoryController.getInventoryMetrics);

// GET /api/inventory/:id/logs -> Restock history
router.get('/:id/logs', inventoryController.getRestockLogs);

// GET /api/inventory/low-stock -> Items below threshold
router.get('/low-stock', inventoryController.getLowStock);

// PUT /api/inventory/:id -> Update stock level (logs if restock)
router.put('/:id', verifyAdmin, inventoryController.updateStock);

// POST /api/inventory/alert -> Set low stock threshold
router.post('/alert', verifyAdmin, inventoryController.setAlertThreshold);

// GET /api/inventory/alerts -> Fetch active database map
router.get('/alerts', inventoryController.getAlerts);

// PUT /api/inventory/alerts/:id/dismiss -> Hide alert mapping
router.put('/alerts/:id/dismiss', verifyAdmin, inventoryController.dismissAlert);

module.exports = router;
