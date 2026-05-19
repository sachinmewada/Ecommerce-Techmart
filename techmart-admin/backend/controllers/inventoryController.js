const pool = require('../config/db');

exports.getAllInventory = async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT p.product_id, p.name, p.stock_quantity, p.low_stock_threshold, p.price, p.image_url, 
                   c.category_name 
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.category_id
            ORDER BY p.stock_quantity ASC
        `);
        res.status(200).json(rows);
    } catch (err) {
        console.error('Error fetching inventory:', err);
        res.status(500).json({ error: 'Failed to fetch inventory data.' });
    }
};

exports.getInventoryMetrics = async (req, res) => {
    try {
        const [[{ total_skus }]] = await pool.execute('SELECT COUNT(*) as total_skus FROM products');
        const [[{ low_stock }]] = await pool.execute('SELECT COUNT(*) as low_stock FROM products WHERE stock_quantity <= low_stock_threshold AND stock_quantity > 0');
        const [[{ out_of_stock }]] = await pool.execute('SELECT COUNT(*) as out_of_stock FROM products WHERE stock_quantity = 0');
        
        res.status(200).json({
            total_skus,
            low_stock,
            out_of_stock,
            trends: {
                skus: '+2%',
                low: '-5%',
                out: '+1'
            }
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to calculate inventory metrics.' });
    }
};

exports.getLowStock = async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT p.product_id, p.name, p.stock_quantity, p.low_stock_threshold, p.image_url, c.category_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.category_id
            WHERE p.stock_quantity <= p.low_stock_threshold 
            ORDER BY p.stock_quantity ASC
        `);
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed extracting low stock mappings.' });
    }
};

exports.getRestockLogs = async (req, res) => {
    try {
        const { id } = req.params;
        const [logs] = await pool.execute(`
            SELECT * FROM restock_logs 
            WHERE product_id = ? 
            ORDER BY created_at DESC 
            LIMIT 10
        `, [id]);
        res.status(200).json(logs);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch restock history.' });
    }
};

exports.updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const { stock_quantity, notes, is_restock } = req.body;

        if (stock_quantity === undefined || isNaN(stock_quantity)) {
            return res.status(400).json({ error: 'Valid stock count required.' });
        }

        const [existing] = await pool.execute('SELECT stock_quantity FROM products WHERE product_id = ?', [id]);
        if (existing.length === 0) return res.status(404).json({ error: 'Product not found.' });
        
        const oldStock = existing[0].stock_quantity;

        await pool.execute('UPDATE products SET stock_quantity = ? WHERE product_id = ?', [stock_quantity, id]);
        
        // Log restock if explicit or if stock increased
        if (is_restock || stock_quantity > oldStock) {
            const added = stock_quantity - oldStock;
            if (added > 0) {
                await pool.execute('INSERT INTO restock_logs (product_id, quantity_added, notes) VALUES (?, ?, ?)', [id, added, notes || 'Manual adjustment']);
            }
        }

        res.status(200).json({ message: 'Stock level updated and logged.' });
    } catch (err) {
        console.error('Error updating stock level:', err);
        res.status(500).json({ error: 'Failed to update stock level.' });
    }
};

exports.setAlertThreshold = async (req, res) => {
    try {
        const { product_id, threshold } = req.body;

        if (!product_id || threshold === undefined) {
            return res.status(400).json({ error: 'product_id and threshold are required.' });
        }

        const [existing] = await pool.execute('SELECT product_id FROM products WHERE product_id = ?', [product_id]);
        if (existing.length === 0) {
            return res.status(404).json({ error: 'Product not found.' });
        }

        await pool.execute('UPDATE products SET low_stock_threshold = ? WHERE product_id = ?', [threshold, product_id]);
        
        res.status(200).json({ message: 'Low stock threshold explicitly set.' });
    } catch (err) {
        console.error('Error setting stock threshold:', err);
        res.status(500).json({ error: 'Failed to set threshold.' });
    }
};

exports.getAlerts = async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT alert_id, product_id, message, created_at FROM low_stock_alerts WHERE is_dismissed = FALSE ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed extracting internal alert mappings.' });
    }
};

exports.dismissAlert = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.execute('UPDATE low_stock_alerts SET is_dismissed = TRUE WHERE alert_id = ?', [id]);
        res.status(200).json({ message: 'Alert permanently suppressed logically.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to disable tracker block map constraint locally.' });
    }
};
