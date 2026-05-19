const pool = require('../config/db');

class Coupon {
    static async create(data) {
        const { code, discount_type, discount_value, min_order_amount, expiry_date, usage_limit } = data;
        const sql = `INSERT INTO coupons (code, discount_type, discount_value, min_order_amount, expiry_date, usage_limit) VALUES (?, ?, ?, ?, ?, ?)`;
        const [result] = await pool.execute(sql, [code, discount_type, discount_value, min_order_amount, expiry_date, usage_limit]);
        return result;
    }

    static async listAll() {
        const sql = `SELECT * FROM coupons ORDER BY created_at DESC`;
        const [rows] = await pool.execute(sql);
        return rows;
    }

    static async delete(code) {
        const sql = `DELETE FROM coupons WHERE code = ?`;
        const [result] = await pool.execute(sql, [code]);
        return result;
    }

    static async validate(code, cartTotal) {
        const sql = `SELECT * FROM coupons WHERE code = ?`;
        const [rows] = await pool.execute(sql, [code]);
        if (rows.length === 0) return { valid: false, message: 'Invalid coupon code mapping natively.' };

        const coupon = rows[0];
        const now = new Date();
        const expiry = new Date(coupon.expiry_date);

        if (coupon.expiry_date && expiry < now) return { valid: false, message: 'Coupon has expired.' };
        if (coupon.used_count >= coupon.usage_limit) return { valid: false, message: 'Coupon usage limit reached.' };
        if (cartTotal < coupon.min_order_amount) return { valid: false, message: `Minimum order amount of ₹${coupon.min_order_amount} required.` };

        let discountAmount = 0;
        if (coupon.discount_type === 'fixed') {
            discountAmount = coupon.discount_value;
        } else {
            discountAmount = (cartTotal * coupon.discount_value) / 100;
        }

        return { 
            valid: true, 
            discountAmount, 
            newTotal: Math.max(0, cartTotal - discountAmount),
            coupon_id: coupon.coupon_id
        };
    }

    static async incrementUsage(couponId) {
        const sql = `UPDATE coupons SET used_count = used_count + 1 WHERE coupon_id = ?`;
        await pool.execute(sql, [couponId]);
    }
}

module.exports = Coupon;
