const pool = require('../config/db');

class Wishlist {
    static async add(userId, productId) {
        const sql = `INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)`;
        try {
            const [result] = await pool.execute(sql, [userId, productId]);
            return result;
        } catch (err) {
            if (err.message.includes('UNIQUE')) return { message: 'Already in wishlist' };
            throw err;
        }
    }

    static async remove(userId, productId) {
        const sql = `DELETE FROM wishlist WHERE user_id = ? AND product_id = ?`;
        const [result] = await pool.execute(sql, [userId, productId]);
        return result;
    }

    static async getAll(userId) {
        const sql = `
            SELECT w.*, p.name, p.price, p.image_url, p.on_sale, p.sale_price, p.stock_quantity
            FROM wishlist w
            JOIN products p ON w.product_id = p.product_id
            WHERE w.user_id = ?
        `;
        const [rows] = await pool.execute(sql, [userId]);
        return rows;
    }
}

module.exports = Wishlist;
