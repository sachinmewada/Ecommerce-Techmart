const pool = require('../config/db');

// Fetch Profile natively safely smoothly
exports.getProfile = async (req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT user_id, name, email, phone, role, profile_pic, created_at FROM users WHERE user_id = ?',
            [req.user.userId]
        );
        if (rows.length === 0) return res.status(404).json({ error: 'Profile not found.' });
        res.status(200).json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Database error.' });
    }
};

// Update Profile details securely
exports.updateProfile = async (req, res) => {
    const { name, phone, profile_pic } = req.body;
    try {
        await pool.execute(
            'UPDATE users SET name = ?, phone = ?, profile_pic = ? WHERE user_id = ?',
            [name, phone, profile_pic, req.user.userId]
        );
        res.status(200).json({ message: 'Profile updated successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update profile.' });
    }
};

// ADDRESSES CRUD mapping
exports.getAddresses = async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM addresses WHERE user_id = ?', [req.user.userId]);
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch addresses.' });
    }
};

exports.addAddress = async (req, res) => {
    const { street, city, state, zip, country, is_default, full_name, phone, address_line_2, address_type } = req.body;
    try {
        if (is_default) {
            await pool.execute('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [req.user.userId]);
        }
        await pool.execute(
            'INSERT INTO addresses (user_id, street, city, state, zip, country, is_default, full_name, phone, address_line_2, address_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [req.user.userId, street, city, state, zip, country || 'India', is_default ? 1 : 0, full_name, phone, address_line_2, address_type || 'Home']
        );
        res.status(201).json({ message: 'Address added successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to add address.' });
    }
};

exports.updateAddress = async (req, res) => {
    const { id } = req.params;
    const { street, city, state, zip, country, is_default, full_name, phone, address_line_2, address_type } = req.body;
    try {
        if (is_default) {
            await pool.execute('UPDATE addresses SET is_default = 0 WHERE user_id = ?', [req.user.userId]);
        }
        const [result] = await pool.execute(
            'UPDATE addresses SET street = ?, city = ?, state = ?, zip = ?, country = ?, is_default = ?, full_name = ?, phone = ?, address_line_2 = ?, address_type = ? WHERE address_id = ? AND user_id = ?',
            [street, city, state, zip, country, is_default ? 1 : 0, full_name, phone, address_line_2, address_type, id, req.user.userId]
        );
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Address not found or unauthorized.' });
        res.status(200).json({ message: 'Address updated.' });
    } catch (err) {
        res.status(500).json({ error: 'Update failed.' });
    }
};

exports.deleteAddress = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.execute('DELETE FROM addresses WHERE address_id = ? AND user_id = ?', [id, req.user.userId]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Address not found.' });
        res.status(200).json({ message: 'Address deleted.' });
    } catch (err) {
        res.status(500).json({ error: 'Delete failed.' });
    }
};

exports.adminGetAllCustomers = async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT u.user_id, u.name, u.email, u.phone, u.role, u.created_at, u.last_login, u.is_active,
                   COUNT(o.order_id) AS order_count
            FROM users u
            LEFT JOIN orders o ON u.user_id = o.user_id
            GROUP BY u.user_id
            ORDER BY u.created_at DESC
        `);
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch customers.' });
    }
};
