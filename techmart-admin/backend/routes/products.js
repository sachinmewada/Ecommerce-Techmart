const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const reviewController = require('../controllers/reviewController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// MOVE: router.use(verifyToken);
// We will apply this specifically to non-GET routes below mapping stably natively safely

// GET /api/products/low-stock -> Must be placed before /:id to prevent routing overlap
router.get('/low-stock', productController.getLowStockProducts);

// GET /api/products -> Fetch all products
router.get('/', productController.getAllProducts);

// GET /api/products/batch -> Fetch multiple products by IDs mapping natively
router.get('/batch', productController.getProductsByIds);

// GET /api/products/categories -> Fetch all categories
router.get('/categories', productController.getAllCategories);

// AI Search Suggestions - MUST be before /:id to prevent 'search' being used as an ID
router.get('/search/suggest', productController.searchSuggestions);

// AI Recommendations mapping natively
router.get('/similar/:id', productController.getSimilarProducts);
router.get('/accessories/:categoryId', productController.getAccessories);

// GET /api/products/:id/reviews -> Fetch product reviews mapping natively
router.get('/:id/reviews', reviewController.getProductReviews);

// POST /api/products/:id/reviews -> Add review mapping natively
router.post('/:id/reviews', verifyToken, reviewController.addReview);

// GET /api/products/:id -> Fetch single product
router.get('/:id', productController.getProductById);

// POST /api/products -> Add new product (admin only)
router.post('/', verifyAdmin, productController.addProduct);

// PUT /api/products/:id -> Update product details/price/stock
router.put('/:id', verifyAdmin, productController.updateProduct);

// DELETE /api/products/:id -> Delete product (admin only)
router.delete('/:id', verifyAdmin, productController.deleteProduct);

module.exports = router;
