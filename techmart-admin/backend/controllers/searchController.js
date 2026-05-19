const pool = require('../config/db');

exports.smartSearch = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.status(400).json({ error: 'Search query required.' });

        const searchPattern = `%${q}%`;
        
        // Search Products mapping natively
        const [products] = await pool.execute(`
            SELECT p.*, c.category_name 
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.category_id
            WHERE p.name LIKE ? OR p.description LIKE ?
            LIMIT 20
        `, [searchPattern, searchPattern]);

        // Search Categories mapping natively
        const [categories] = await pool.execute(`
            SELECT * FROM categories WHERE category_name LIKE ?
        `, [searchPattern]);

        res.status(200).json({ products, categories });
    } catch (err) {
        res.status(500).json({ error: 'Search execution failed.' });
    }
};

exports.getSuggestions = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.status(400).json({ error: 'Query required.' });

        const searchPattern = `${q}%`;
        const [rows] = await pool.execute(`
            SELECT name FROM products WHERE name LIKE ? LIMIT 5
        `, [searchPattern]);

        const suggestions = rows.map(r => r.name);
        res.status(200).json(suggestions);
    } catch (err) {
        res.status(500).json({ error: 'Suggestion fetch failed.' });
    }
};
