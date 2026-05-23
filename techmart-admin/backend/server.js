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
app.get('/api/proxy-image', (req, res) => {
    const imageUrl = req.query.url;
    if (!imageUrl) return res.status(400).send('URL is required');
    
    const https = require('https');
    const http = require('http');
    
    let parsedUrl;
    try {
        parsedUrl = new URL(imageUrl);
    } catch (e) {
        return res.status(400).send('Invalid URL format');
    }

    const client = parsedUrl.protocol === 'https:' ? https : http;

    const requestOptions = {
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname + parsedUrl.search,
        method: 'GET',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
        }
    };

    const proxyReq = client.request(requestOptions, (proxyRes) => {
        if (proxyRes.statusCode === 200) {
            res.setHeader('Content-Type', proxyRes.headers['content-type'] || 'image/jpeg');
            res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
            proxyRes.pipe(res);
        } else if (proxyRes.statusCode === 301 || proxyRes.statusCode === 302) {
            // Handle redirects (useful for ASUS or other CDNs that redirect)
            const redirectUrl = proxyRes.headers.location;
            if (redirectUrl) {
                let parsedRedirect;
                try {
                    parsedRedirect = new URL(redirectUrl);
                } catch (e) {
                    return res.status(500).send('Invalid redirect URL');
                }
                const redirClient = parsedRedirect.protocol === 'https:' ? https : http;
                const redirOptions = {
                    hostname: parsedRedirect.hostname,
                    path: parsedRedirect.pathname + parsedRedirect.search,
                    method: 'GET',
                    headers: {
                        'User-Agent': 'Mozilla/5.0'
                    }
                };
                const redirReq = redirClient.request(redirOptions, (redirRes) => {
                    if (redirRes.statusCode === 200) {
                        res.setHeader('Content-Type', redirRes.headers['content-type'] || 'image/jpeg');
                        res.setHeader('Cache-Control', 'public, max-age=86400');
                        redirRes.pipe(res);
                    } else {
                        res.status(redirRes.statusCode).send('Failed to fetch redirected image');
                    }
                });
                redirReq.on('error', (err) => res.status(500).send('Redirect proxy error: ' + err.message));
                redirReq.end();
            } else {
                res.status(proxyRes.statusCode).send('Redirect location not specified');
            }
        } else {
            res.status(proxyRes.statusCode).send('Failed to fetch image: status ' + proxyRes.statusCode);
        }
    });

    proxyReq.on('error', (err) => {
        res.status(500).send('Proxy error: ' + err.message);
    });

    proxyReq.end();
});




app.set('io', io);
global.io = io;

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
    server.listen(PORT, () => console.log(`Server strictly running securely on port ${PORT}`));
}

module.exports = app;
