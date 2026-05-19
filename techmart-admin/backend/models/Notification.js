const pool = require('../config/db');

class Notification {
    static async create(userId, type, message) {
        const sql = `INSERT INTO notifications (user_id, type, message) VALUES (?, ?, ?)`;
        const [result] = await pool.execute(sql, [userId, type, message]);
        
        if (global.io) {
            global.io.to(`user_${userId}`).emit('notification', {
                notification_id: result.insertId,
                type,
                message,
                created_at: new Date()
            });
        }
        return result;
    }

    static async getAll(userId) {
        const sql = `SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC`;
        const [rows] = await pool.execute(sql, [userId]);
        return rows;
    }

    static async markAllRead(userId) {
        const sql = `UPDATE notifications SET is_read = 1 WHERE user_id = ?`;
        const [result] = await pool.execute(sql, [userId]);
        return result;
    }

    static async notifyWishlisters(productId, type, message) {
        const sql = `SELECT user_id FROM wishlist WHERE product_id = ?`;
        const [rows] = await pool.execute(sql, [productId]);
        for (const row of rows) {
            await this.create(row.user_id, type, message);
        }
    }
}

module.exports = Notification;
