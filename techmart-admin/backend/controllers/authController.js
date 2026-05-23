const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// Unified Login for both Admin and Customer reliably safely elegantly
exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Please provide both email and password.' });
    }

    try {
        const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        
        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials: User not found.' });
        }

        const user = rows[0];

        if (!user.is_active) {
            return res.status(403).json({ error: 'Account is deactivated. Please contact support.' });
        }

        const passwordIsValid = await bcrypt.compare(password, user.password_hash);
        
        if (!passwordIsValid) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        // Update Last Login mapping natively stably
        await pool.execute('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE user_id = ?', [user.user_id]);

        // Sign JWT with payload mapping as requested: { userId, email, role, name }
        const token = jwt.sign(
            { userId: user.user_id, email: user.email, role: user.role, name: user.name },
            process.env.JWT_SECRET || 'techmart_default_secret_key_123',
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            accessToken: token
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
};

// Customer Registration Pipeline explicitly safely correctly mapping
exports.register = async (req, res) => {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    try {
        // Check for existing user strictly
        const [existing] = await pool.execute('SELECT user_id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(409).json({ error: 'User with this email already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await pool.execute(
            'INSERT INTO users (name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, phone || null, 'customer']
        );

        res.status(201).json({
            message: 'User registered successfully!',
            userId: result.insertId
        });
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ error: 'Failed to register user.' });
    }
};

// Get Current User Profile (me) securely natively through mapping node
exports.getMe = async (req, res) => {
    try {
        // req.user is populated by verifyToken middleware (decoded JWT)
        const [rows] = await pool.execute(
            'SELECT user_id, name, email, phone, role, profile_pic, created_at FROM users WHERE user_id = ?',
            [req.user.userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'User profile not found.' });
        }

        res.status(200).json(rows[0]);
    } catch (err) {
        console.error('Profile fetch error:', err);
        res.status(500).json({ error: 'Failed to retrieve profile.' });
    }
};

exports.logout = (req, res) => {
    res.status(200).json({ message: 'Successfully logged out.' });
};

