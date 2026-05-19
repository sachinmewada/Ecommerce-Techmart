const pool = require('../config/db');

class Return {
    static async request(orderId, data) {
        const { reason, description, images } = data;
        const imagesJson = JSON.stringify(images || []);
        const sql = `INSERT INTO order_returns (order_id, reason, description, images) VALUES (?, ?, ?, ?)`;
        const [result] = await pool.execute(sql, [orderId, reason, description, imagesJson]);
        return result;
    }

    static async listAll() {
        const sql = `
            SELECT r.*, o.user_id, u.name as customer_name
            FROM order_returns r
            JOIN orders o ON r.order_id = o.order_id
            JOIN users u ON o.user_id = u.user_id
            ORDER BY r.created_at DESC
        `;
        const [rows] = await pool.execute(sql);
        return rows;
    }

    static async updateStatus(returnId, status) {
        const sql = `UPDATE order_returns SET status = ? WHERE return_id = ?`;
        const [result] = await pool.execute(sql, [status, returnId]);
        return result;
    }
}

module.exports = Return;
