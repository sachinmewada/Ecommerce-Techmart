const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// All customer routes are protected by default explicitly
router.use(verifyToken);

// Admin View for All Customers
router.get('/admin/all', verifyAdmin, customerController.adminGetAllCustomers);

// Profile mapping
router.get('/profile', customerController.getProfile);
router.put('/profile', customerController.updateProfile);

// Addresses mapping
router.get('/addresses', customerController.getAddresses);
router.post('/addresses', customerController.addAddress);
router.put('/addresses/:id', customerController.updateAddress);
router.delete('/addresses/:id', customerController.deleteAddress);

module.exports = router;
