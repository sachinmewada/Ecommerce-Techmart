const pool = require('../config/db');

/**
 * TechMart Cart Controller mapping natively
 * Handles data persistence for customer shopping carts
 */
const cartController = {
    // 1. Get Cart for Logged-in User
    getCart: async (req, res) => {
        try {
            const userId = req.user.userId;
            const [rows] = await pool.execute(`
                SELECT c.cart_id, c.product_id, c.quantity, c.variant, p.name, p.brand, p.price, p.sale_price, p.on_sale, p.image_url, p.stock_quantity
                FROM cart c
                JOIN products p ON c.product_id = p.product_id
                WHERE c.user_id = ?
            `, [userId]);
            res.json(rows);
        } catch (err) {
            res.status(500).json({ error: 'Failed to fetch cart: ' + err.message });
        }
    },

    // 2. Add to Cart
    addToCart: async (req, res) => {
        try {
            const userId = req.user.userId;
            const { product_id, quantity, variant } = req.body;

            // Check if product exists and has stock
            const [pRows] = await pool.execute('SELECT stock_quantity FROM products WHERE product_id = ?', [product_id]);
            if (pRows.length === 0) return res.status(404).json({ error: 'Product not found' });
            if (pRows[0].stock_quantity < quantity) return res.status(400).json({ error: 'Insufficient stock' });

            // Check if item already in cart
            const [existing] = await pool.execute('SELECT cart_id, quantity FROM cart WHERE user_id = ? AND product_id = ?', [userId, product_id]);
            
            if (existing.length > 0) {
                const newQty = existing[0].quantity + (quantity || 1);
                if (pRows[0].stock_quantity < newQty) return res.status(400).json({ error: 'Max stock reached' });
                
                await pool.execute('UPDATE cart SET quantity = ? WHERE cart_id = ?', [newQty, existing[0].cart_id]);
                return res.json({ message: 'Cart updated', action: 'update' });
            } else {
                await pool.execute('INSERT INTO cart (user_id, product_id, quantity, variant) VALUES (?, ?, ?, ?)', [userId, product_id, quantity || 1, variant]);
                return res.status(201).json({ message: 'Added to cart', action: 'insert' });
            }
        } catch (err) {
            res.status(500).json({ error: 'Add to cart failed: ' + err.message });
        }
    },

    // 3. Update Quantity
    updateQuantity: async (req, res) => {
        try {
            const userId = req.user.userId;
            const { cart_id, quantity } = req.body;

            if (quantity < 1) return res.status(400).json({ error: 'Min quantity is 1' });

            // Check stock via join or lookup
            const [item] = await pool.execute('SELECT c.product_id, p.stock_quantity FROM cart c JOIN products p ON c.product_id = p.product_id WHERE c.cart_id = ? AND c.user_id = ?', [cart_id, userId]);
            if (item.length === 0) return res.status(404).json({ error: 'Cart item not found' });
            if (item[0].stock_quantity < quantity) return res.status(400).json({ error: 'Insufficient stock' });

            await pool.execute('UPDATE cart SET quantity = ? WHERE cart_id = ?', [quantity, cart_id]);
            res.json({ message: 'Quantity updated' });
        } catch (err) {
            res.status(500).json({ error: 'Update failed: ' + err.message });
        }
    },

    // 4. Remove from Cart
    removeFromCart: async (req, res) => {
        try {
            const userId = req.user.userId;
            const { cart_id } = req.params;

            await pool.execute('DELETE FROM cart WHERE cart_id = ? AND user_id = ?', [cart_id, userId]);
            res.json({ message: 'Item removed' });
        } catch (err) {
            res.status(500).json({ error: 'Removal failed: ' + err.message });
        }
    },

    // 5. Bulk Remove
    removeSelected: async (req, res) => {
        try {
            const userId = req.user.userId;
            const { cart_ids } = req.body; // Expect array

            if (!Array.isArray(cart_ids) || cart_ids.length === 0) return res.json({ message: 'Nothing to remove' });

            const placeholders = cart_ids.map(() => '?').join(',');
            await pool.execute(`DELETE FROM cart WHERE user_id = ? AND cart_id IN (${placeholders})`, [userId, ...cart_ids]);
            res.json({ message: 'Selected items removed' });
        } catch (err) {
            res.status(500).json({ error: 'Bulk removal failed' });
        }
    },

    // 6. Sync Cart (Guest to Account)
    syncCart: async (req, res) => {
        try {
            const userId = req.user.userId;
            const { items } = req.body; // Array of { product_id, quantity, variant }

            if (!Array.isArray(items)) return res.status(400).json({ error: 'Invalid items format' });

            for (const item of items) {
                const [existing] = await pool.execute('SELECT cart_id, quantity FROM cart WHERE user_id = ? AND product_id = ?', [userId, item.product_id]);
                if (existing.length > 0) {
                    await pool.execute('UPDATE cart SET quantity = ? WHERE cart_id = ?', [Math.max(existing[0].quantity, item.quantity), existing[0].cart_id]);
                } else {
                    await pool.execute('INSERT INTO cart (user_id, product_id, quantity, variant) VALUES (?, ?, ?, ?)', [userId, item.product_id, item.quantity, item.variant]);
                }
            }
            res.json({ message: 'Cart synced successfully' });
        } catch (err) {
            res.status(500).json({ error: 'Sync failed: ' + err.message });
        }
    },

    // 7. Apply Coupon
    applyCoupon: async (req, res) => {
        const { code } = req.body;
        const coupons = {
            'TECH10': { discount: 0.1, type: 'percent', message: '10% OFF applied!' },
            'SAVE5000': { discount: 5000, type: 'fixed', message: '₹5,000 flat discount applied!' }
        };

        const coupon = coupons[code.toUpperCase()];
        if (coupon) {
            res.json({ success: true, ...coupon });
        } else {
            res.status(400).json({ success: false, error: 'Invalid coupon code' });
        }
    },

    // 8. Wishlist Toggle
    moveToWishlist: async (req, res) => {
        try {
            const userId = req.user.userId;
            const { cart_id, product_id } = req.body;

            // 1. Add to wishlist
            await pool.execute('INSERT OR IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)', [userId, product_id]);
            
            // 2. Remove from cart if cart_id provided
            if (cart_id) {
                await pool.execute('DELETE FROM cart WHERE cart_id = ? AND user_id = ?', [cart_id, userId]);
            }

            res.json({ message: 'Moved to wishlist' });
        } catch (err) {
            res.status(500).json({ error: 'Wishlist move failed: ' + err.message });
        }
    }
};

module.exports = cartController;
