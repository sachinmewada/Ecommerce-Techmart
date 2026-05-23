const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(403).json({ error: 'No token provided. Access Denied.' });

    // Bearer token extraction
    const bearer = authHeader.split(' ');
    const token = bearer.length === 2 ? bearer[1] : authHeader;

    jwt.verify(token, process.env.JWT_SECRET || 'techmart_default_secret_key_123', (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Unauthorized! Token is invalid or expired.' });
        req.user = decoded; // Contains userId and role
        next();
    });
};

const verifyAdmin = (req, res, next) => {
    const checkRole = () => {
        if (req.user && req.user.role === 'admin') {
            next();
        } else {
            console.warn(`Unauthorized Admin Access Attempt by: ${req.user ? req.user.email : 'Unknown'}`);
            res.status(403).json({ error: 'Forbidden! Require Admin Role.' });
        }
    };

    if (req.user) {
        checkRole();
    } else {
        verifyToken(req, res, checkRole);
    }
};

module.exports = {
    verifyToken,
    verifyAdmin
};
