const pool = require('../config/db');
const Notification = require('../models/Notification');

exports.getAllProducts = async (req, res) => {
    try {
        const { sale, category, limit, search, brand, minPrice, maxPrice, minRating, minDiscount, inStock, sort, page } = req.query;
        let query = `
            SELECT p.*, c.category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.category_id
            WHERE 1=1
        `;
        const params = [];

        // Dynamic Filtering mapping natively
        if (sale === 'true') {
            query += ' AND p.on_sale = 1';
        }

        if (category) {
            query += ' AND (c.category_name = ? OR p.category_id = ?)';
            params.push(category, category);
        }

        if (brand) {
            const brandList = brand.split(',').map(b => b.trim());
            query += ` AND p.brand IN (${brandList.map(() => '?').join(',')})`;
            params.push(...brandList);
        }

        if (minPrice) {
            query += ' AND (CASE WHEN p.on_sale = 1 THEN p.sale_price ELSE p.price END) >= ?';
            params.push(parseFloat(minPrice));
        }

        if (maxPrice) {
            query += ' AND (CASE WHEN p.on_sale = 1 THEN p.sale_price ELSE p.price END) <= ?';
            params.push(parseFloat(maxPrice));
        }

        if (minRating) {
            query += ' AND p.rating >= ?';
            params.push(parseFloat(minRating));
        }

        if (minDiscount) {
            query += ' AND p.discount >= ?';
            params.push(parseInt(minDiscount));
        }

        if (inStock === 'true') {
            query += ' AND p.stock_quantity > 0';
        }

        if (search) {
            query += ' AND (p.name LIKE ? OR p.description LIKE ? OR p.brand LIKE ?)';
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        // Sorting mapping intelligently stably
        if (sort) {
            switch (sort) {
                case 'price_low':
                    query += ' ORDER BY p.price ASC';
                    break;
                case 'price_high':
                    query += ' ORDER BY p.price DESC';
                    break;
                case 'newest':
                    query += ' ORDER BY p.created_at DESC';
                    break;
                case 'rating':
                    query += ' ORDER BY p.rating DESC';
                    break;
                case 'popularity':
                case 'relevance':
                    query += ' ORDER BY p.review_count DESC';
                    break;
                default:
                    query += ' ORDER BY p.created_at DESC';
            }
        } else {
            query += ' ORDER BY p.created_at DESC';
        }

        // Pagination mapping natively safely
        if (limit) {
            const pLimit = parseInt(limit);
            const pOffset = page ? (parseInt(page) - 1) * pLimit : 0;
            query += ' LIMIT ? OFFSET ?';
            params.push(pLimit, pOffset);
        }

        const [rows] = await pool.execute(query, params);
        
        const products = rows.map(p => ({
            id: p.product_id,
            name: p.name,
            brand: p.brand,
            category: p.category_name,
            price: p.price,
            originalPrice: p.original_price,
            discount: p.discount,
            rating: parseFloat(p.rating),
            reviewCount: p.review_count,
            stock: p.stock_quantity,
            description: p.description,
            image: p.image_url,
            images: p.images ? JSON.parse(p.images) : [p.image_url],
            onSale: p.on_sale === 1,
            isAvailable: p.is_available === 1
        }));

        res.status(200).json(products);
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

exports.getAllCategories = async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM categories ORDER BY category_name ASC');
        res.status(200).json(rows);
    } catch (err) {
        console.error('Error fetching categories:', err);
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
};

exports.getLowStockProducts = async (req, res) => {
    try {
        const query = `
            SELECT p.*, c.category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.category_id
            WHERE p.stock_quantity <= p.low_stock_threshold
            ORDER BY p.stock_quantity ASC
        `;
        const [rows] = await pool.execute(query);
        res.status(200).json(rows);
    } catch (err) {
        console.error('Error fetching low stock products:', err);
        res.status(500).json({ error: 'Failed to fetch low stock products' });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
            SELECT p.*, c.category_name,
            (SELECT AVG(rating) FROM reviews WHERE product_id = p.product_id) as db_avg_rating,
            (SELECT COUNT(*) FROM reviews WHERE product_id = p.product_id) as total_reviews_count
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.category_id
            WHERE p.product_id = ?
        `;
        const [rows] = await pool.execute(query, [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        const p = rows[0];
        const product = {
            id: p.product_id,
            name: p.name,
            brand: p.brand,
            category: p.category_name,
            price: p.price,
            originalPrice: p.original_price,
            discount: p.discount,
            rating: parseFloat(p.rating),
            reviewCount: p.review_count,
            stock: p.stock_quantity,
            description: p.description,
            specifications: p.specifications ? JSON.parse(p.specifications) : {},
            highlights: p.highlights ? JSON.parse(p.highlights) : [],
            images: p.images ? JSON.parse(p.images) : [p.image_url],
            image: p.image_url,
            deliveryInfo: p.delivery_info || 'Usually delivered in 2-3 days',
            warranty: p.warranty || '1 Year Brand Warranty',
            seller: p.seller || 'TechMart Retail',
            isAvailable: p.is_available === 1
        };
        
        res.status(200).json(product);
    } catch (err) {
        console.error('Error fetching product:', err);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
};

exports.getProductReviews = async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
            SELECT r.*, u.name as user_name 
            FROM reviews r
            JOIN users u ON r.user_id = u.user_id
            WHERE r.product_id = ?
            ORDER BY r.created_at DESC
        `;
        const [rows] = await pool.execute(query, [id]);
        res.status(200).json(rows);
    } catch (err) {
        console.error('Error fetching reviews:', err);
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
};

exports.addProduct = async (req, res) => {
    try {
        const { 
            category_id, name, description, price, stock_quantity, low_stock_threshold, image_url,
            brand, original_price, discount, rating, review_count, specifications, highlights,
            delivery_info, warranty, seller, is_available
        } = req.body;
        
        // validate required fields
        if (!name || price === undefined || !category_id) {
            return res.status(400).json({ error: 'Name, price, and category_id are required fields.' });
        }

        const query = `
            INSERT INTO products (
                category_id, name, description, price, stock_quantity, low_stock_threshold, image_url,
                brand, original_price, discount, rating, review_count, specifications, highlights,
                delivery_info, warranty, seller, is_available
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        const params = [
            category_id, name, description || null, price, 
            stock_quantity !== undefined ? stock_quantity : 0, 
            low_stock_threshold !== undefined ? low_stock_threshold : 10, 
            image_url || null,
            brand || null, original_price || price, discount || 0,
            rating || 0, review_count || 0, specifications || '{}', highlights || '[]',
            delivery_info || null, warranty || null, seller || null,
            is_available !== undefined ? is_available : 1
        ];

        const [result] = await pool.execute(query, params);
        
        res.status(201).json({ 
            message: 'Product created successfully', 
            productId: result.insertId 
        });
    } catch (err) {
        console.error('Error adding product:', err);
        res.status(500).json({ error: 'Failed to add product' });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        
        if (Object.entries(updates).length === 0) {
            return res.status(400).json({ error: 'No fields provided to update.' });
        }

        // Check if product exists mapping natively
        const [existing] = await pool.execute('SELECT product_id, price, sale_price, name FROM products WHERE product_id = ?', [id]);
        if (existing.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        const productBefore = existing[0];

        // Prepare dynamic update query
        let updateFields = [];
        let params = [];
        
        const allowedFields = [
            'category_id', 'name', 'description', 'price', 'stock_quantity', 'low_stock_threshold', 'image_url',
            'brand', 'original_price', 'discount', 'rating', 'review_count', 'specifications', 'highlights',
            'delivery_info', 'warranty', 'seller', 'is_available', 'on_sale', 'sale_price'
        ];
        
        for (const [key, value] of Object.entries(updates)) {
            if (allowedFields.includes(key)) {
                updateFields.push(`${key} = ?`);
                params.push(value);
            }
        }

        if (updateFields.length === 0) {
            return res.status(400).json({ error: 'No valid fields provided for update.' });
        }

        const query = `UPDATE products SET ${updateFields.join(', ')} WHERE product_id = ?`;
        params.push(id);

        await pool.execute(query, params);
        
        // Price Drop Detection mapping natively
        const newPrice = updates.on_sale ? updates.sale_price : updates.price;
        const oldPrice = productBefore.on_sale ? productBefore.sale_price : productBefore.price;
        
        if (newPrice && oldPrice && newPrice < oldPrice) {
            await Notification.notifyWishlisters(id, 'PRICE_DROP', `Good news! '${productBefore.name}' just dropped in price to ₹${newPrice.toLocaleString()}!`);
        }

        res.status(200).json({ message: 'Product updated successfully' });
    } catch (err) {
        console.error('Error updating product:', err);
        res.status(500).json({ error: 'Failed to update product' });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        // check if product exists
        const [existing] = await pool.execute('SELECT product_id FROM products WHERE product_id = ?', [id]);
        if (existing.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Check for pending orders
        const pendingQuery = `
            SELECT o.status 
            FROM order_items oi 
            JOIN orders o ON oi.order_id = o.order_id 
            WHERE oi.product_id = ? AND o.status IN ('Pending', 'Processing')
            LIMIT 1
        `;
        const [pendingOrders] = await pool.execute(pendingQuery, [id]);

        if (pendingOrders.length > 0) {
            return res.status(400).json({ 
                error: 'Cannot delete product: It is currently part of a pending or processing order.' 
            });
        }

        await pool.execute('DELETE FROM products WHERE product_id = ?', [id]);
        
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).json({ error: 'Failed to delete product' });
    }
};

// AI Recommendations mapping natively
exports.getSimilarProducts = async (req, res) => {
    try {
        const { id } = req.params;
        const [product] = await pool.execute('SELECT category_id, price FROM products WHERE product_id = ?', [id]);
        if (product.length === 0) return res.status(404).json({ error: 'Product not found' });
        
        const { category_id, price } = product[0];
        const query = `
            SELECT * FROM products 
            WHERE category_id = ? AND product_id != ? 
            ORDER BY ABS(price - ?) ASC 
            LIMIT 5
        `;
        const [similar] = await pool.execute(query, [category_id, id, price]);
        res.status(200).json(similar);
    } catch (err) { res.status(500).json({ error: 'Recommendation engine drop.' }); }
};

exports.getAccessories = async (req, res) => {
    try {
        const { categoryId } = req.params;
        // Logic mapping: Laptops (4) -> Accessories (9), Mobiles (1) -> Accessories (9)
        // Hardcoded mapping for rule-based AI natively
        const accessoryMap = { '1': 9, '4': 9, '3': 9 };
        const targetCategory = accessoryMap[categoryId] || 9;
        
        const [rows] = await pool.execute('SELECT * FROM products WHERE category_id = ? LIMIT 6', [targetCategory]);
        res.status(200).json(rows);
    } catch (err) { res.status(500).json({ error: 'Accessory lookup failed.' }); }
};

// AI Search Suggestions mapping natively
exports.searchSuggestions = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q || q.length < 2) return res.status(200).json({ products: [], categories: [] });

        const [products] = await pool.execute(
            'SELECT product_id, name, price, image_url FROM products WHERE name LIKE ? OR brand LIKE ? LIMIT 5',
            [`%${q}%`, `%${q}%`]
        );
        
        const [categories] = await pool.execute(
            'SELECT * FROM categories WHERE category_name LIKE ? LIMIT 3',
            [`%${q}%`]
        );

        res.status(200).json({ products, categories, trending: ['iPhone 16', 'Gaming Laptops', 'Samsung TV'] });
    } catch (err) { res.status(500).json({ error: 'Suggestion logic timeout.' }); }
};

exports.getProductsByIds = async (req, res) => {
    try {
        const { ids } = req.query;
        if (!ids) return res.status(200).json([]);
        
        const idList = ids.split(',').map(id => parseInt(id)).filter(id => !isNaN(id));
        if (idList.length === 0) return res.status(200).json([]);

        const query = `
            SELECT p.*, c.category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.category_id
            WHERE p.product_id IN (${idList.map(() => '?').join(',')})
        `;
        const [rows] = await pool.execute(query, idList);
        
        const products = rows.map(p => ({
            id: p.product_id,
            name: p.name,
            brand: p.brand,
            category: p.category_name,
            price: p.price,
            originalPrice: p.original_price,
            discount: p.discount,
            rating: parseFloat(p.rating),
            reviewCount: p.review_count,
            stock: p.stock_quantity,
            image: p.image_url
        }));

        res.status(200).json(products);
    } catch (err) {
        console.error('Error fetching batch products:', err);
        res.status(500).json({ error: 'Failed to fetch batch products' });
    }
};
