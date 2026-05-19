const express = require('express');
const cors = require('cors');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Disable Socket.IO entirely on Vercel as serverless does not support WebSockets
let io = null;
if (!process.env.VERCEL) {
    io = socketIo(server, { cors: { origin: "*" } });
}

const pool = require('./config/db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const customerRoutes = require('./routes/customer');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const adminRoutes = require('./routes/admin');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/customer', customerRoutes);
app.use('/api/admin', adminRoutes);

// ━━━━ IMAGE PROXY ROUTE ━━━━
app.get('/api/proxy-image', async (req, res) => {
    const imageUrl = req.query.url;
    if (!imageUrl) return res.status(400).send('URL is required');
    const fallback = 'https://cdn-icons-png.flaticon.com/512/2748/2748558.png';
    try {
        console.log(`Proxying image: ${imageUrl}`);
        const response = await fetch(imageUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
            },
            signal: AbortSignal.timeout(10000) // Increase to 10s
        });

        if (!response.ok) {
            console.error(`Failed to fetch image: ${response.status} - ${imageUrl}`);
            return res.redirect(fallback);
        }

        const buffer = await response.arrayBuffer();
        const contentType = response.headers.get('content-type') || 'image/jpeg';
        
        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(Buffer.from(buffer));
    } catch (e) {
        console.error(`Proxy Error for ${imageUrl}:`, e.message);
        res.redirect(fallback);
    }
});


app.get('/api/debug', async (req, res) => {
    const fs = require('fs');
    try {
        const cwd = fs.readdirSync(process.cwd());
        const rootPath = path.join(process.cwd(), 'backend');
        const backendDir = fs.existsSync(rootPath) ? fs.readdirSync(rootPath) : 'NOT FOUND';
        
        res.json({
            cwd,
            backendDir
        });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

app.set('io', io);
global.io = io;

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
    server.listen(PORT, () => console.log(`Server strictly running securely on port ${PORT}`));
}

module.exports = app;
