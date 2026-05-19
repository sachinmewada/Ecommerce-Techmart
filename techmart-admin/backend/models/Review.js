const pool = require('../config/db');

class Review {
    static async create(productId, userId, data) {
        const { rating, title, body } = data;
        const sql = `INSERT INTO reviews (product_id, user_id, rating, title, body) VALUES (?, ?, ?, ?, ?)`;
        const [result] = await pool.execute(sql, [productId, userId, rating, title, body]);
        return result;
    }

    static async getByProduct(productId, page = 1, limit = 10) {
        const offset = (page - 1) * limit;
        const sql = `
            SELECT r.*, u.name as user_name 
            FROM reviews r
            JOIN users u ON r.user_id = u.user_id
            WHERE r.product_id = ?
            ORDER BY r.helpful_count DESC, r.created_at DESC
            LIMIT ? OFFSET ?
        `;
        const [rows] = await pool.execute(sql, [productId, limit, offset]);
        return rows;
    }

    static async markHelpful(reviewId) {
        const sql = `UPDATE reviews SET helpful_count = helpful_count + 1 WHERE review_id = ?`;
        const [result] = await pool.execute(sql, [reviewId]);
        return result;
    }

    static async hasUserOrdered(productId, userId) {
        const sql = `
            SELECT 1 FROM orders o
            JOIN order_items oi ON o.order_id = oi.order_id
            WHERE o.user_id = ? AND oi.product_id = ? AND o.status = 'Delivered'
            LIMIT 1
        `;
        const [rows] = await pool.execute(sql, [userId, productId]);
        return rows.length > 0;
    }
}

module.exports = Review;
