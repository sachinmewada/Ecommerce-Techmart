const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.post('/ticket', async (req, res) => {
    try {
        const { name, email, issue } = req.body;
        if (!name || !email || !issue) return res.status(400).json({ error: 'Missing details' });

        await pool.execute('INSERT INTO support_tickets (name, email, issue) VALUES (?, ?, ?)', [name, email, issue]);
        res.status(201).json({ message: 'Ticket created successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to create ticket.' });
    }
});

module.exports = router;
