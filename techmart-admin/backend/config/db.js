const path = require('path');

let pool;

if (process.env.DB_HOST) {
    // Connect natively to free cloud MySQL database (e.g. Aiven, Clever Cloud, TiDB)
    const mysql = require('mysql2/promise');
    
    pool = mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: parseInt(process.env.DB_PORT || '3306'),
        ssl: { rejectUnauthorized: false }, // Critical for secure cloud MySQL databases
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    });
} else {
    // Fallback to local SQLite database mapping natively for development
    let sqlite3 = null;
    let open = null;
    if (!process.env.VERCEL) {
        try {
            sqlite3 = require('sqlite3').verbose();
            open = require('sqlite').open;
        } catch (err) {
            console.error("Failed to load sqlite3 module locally:", err);
        }
    }
    
    // Resolve path using __dirname to correctly point to backend/techmart.sqlite
    const dbPath = process.env.PERSISTENT_DB_PATH || path.join(__dirname, '../techmart.sqlite');
    
    // Open in READONLY mode if on Vercel to prevent 500 Server Crash
    const mode = process.env.VERCEL ? (sqlite3 ? sqlite3.OPEN_READONLY : 1) : (sqlite3 ? sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE : 6);

    let dbPromise = null;
    if (open) {
        dbPromise = open({
            filename: dbPath,
            driver: sqlite3.Database,
            mode: mode
        }).then(async db => {
            await db.exec('PRAGMA foreign_keys = ON'); 
            return db;
        }).catch(err => {
            console.error("Failed to open SQLite Database at " + dbPath, err);
            return null; // Don't throw, let it return null
        });
    }

    pool = {
        execute: async (sql, params = []) => {
            const db = await dbPromise;
            if (!db) {
                // Vercel JSON Fallback Engine (prevents 500 errors on serverless due to GLIBC sqlite3 crashes)
                const fs = require('fs');
                const query = sql.trim().toUpperCase();
                
                try {
                    if (query.includes('FROM PRODUCTS')) {
                        const products = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/products.json'), 'utf8'));
                        if (query.includes('ORDER BY SALES_COUNT DESC LIMIT 6')) {
                            return [products.sort((a,b) => b.sales_count - a.sales_count).slice(0, 6), null];
                        }
                        if (query.includes('WHERE CATEGORY = ?')) {
                            return [products.filter(p => p.category === params[0]), null];
                        }
                        if (query.includes('WHERE ID = ?')) {
                            return [products.filter(p => p.id == params[0]), null];
                        }
                        return [products, null];
                    }
                    
                    if (query.includes('FROM USERS')) {
                        const users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json'), 'utf8'));
                        if (query.includes('WHERE EMAIL = ?')) {
                            return [users.filter(u => u.email === params[0]), null];
                        }
                        return [users, null];
                    }
                } catch (e) {
                    console.error("JSON Fallback parsing error:", e.message);
                }
                
                if (query.startsWith('INSERT')) return [{ insertId: Math.floor(Math.random() * 1000) + 100, affectedRows: 1 }, null];
                return [[], null];
            }
            
            // Native SQLite Execution for local development
            const query = sql.trim().toUpperCase();
            
            if (query.startsWith('SELECT') || query.startsWith('PRAGMA')) {
                const rows = await db.all(sql, params);
                return [rows, null];
            } else if (query.startsWith('INSERT')) {
                const result = await db.run(sql, params);
                return [{ insertId: result.lastID, affectedRows: result.changes }, null];
            } else {
                const result = await db.run(sql, params);
                return [{ affectedRows: result.changes }, null];
            }
        },
        getConnection: async () => {
            const db = await dbPromise;
            return {
                execute: async (sql, params = []) => {
                    if (!db) {
                        const fs = require('fs');
                        const query = sql.trim().toUpperCase();
                        
                        try {
                            if (query.includes('FROM PRODUCTS')) {
                                const products = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/products.json'), 'utf8'));
                                if (query.includes('ORDER BY SALES_COUNT DESC LIMIT 6')) return [products.sort((a,b) => b.sales_count - a.sales_count).slice(0, 6), null];
                                if (query.includes('WHERE CATEGORY = ?')) return [products.filter(p => p.category === params[0]), null];
                                if (query.includes('WHERE ID = ?')) return [products.filter(p => p.id == params[0]), null];
                                return [products, null];
                            }
                            
                            if (query.includes('FROM USERS')) {
                                const users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json'), 'utf8'));
                                if (query.includes('WHERE EMAIL = ?')) return [users.filter(u => u.email === params[0]), null];
                                return [users, null];
                            }
                        } catch (e) {}
                        
                        if (query.startsWith('INSERT')) return [{ insertId: Math.floor(Math.random() * 1000) + 100, affectedRows: 1 }, null];
                        return [[], null];
                    }
                beginTransaction: async () => { if(db) await db.run('BEGIN TRANSACTION'); },
                commit: async () => { if(db) await db.run('COMMIT'); },
                rollback: async () => { if(db) await db.run('ROLLBACK'); },
                release: () => {} 
            };
        }
    };
}

module.exports = pool;
