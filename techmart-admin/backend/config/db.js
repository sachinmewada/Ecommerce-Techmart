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

    const fallbackExecute = (sql, params = []) => {
        const fs = require('fs');
        const query = sql.trim().toUpperCase();
        
        try {
            if (query.includes('FROM PRODUCTS')) {
                let products = [];
                try {
                    products = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/products.json'), 'utf8'));
                } catch (err) {
                    console.error("Failed to read products.json fallback:", err.message);
                }
                
                // 1. Fetch single product by ID (e.g. WHERE p.product_id = ?)
                if (query.includes('PRODUCT_ID = ?') || query.includes('PRODUCT_ID=?')) {
                    const id = params[0];
                    const found = products.filter(p => p.product_id == id);
                    return [found, null];
                }
                
                // 2. Fetch accessories by category_id (e.g. WHERE category_id = ? LIMIT 6)
                if (query.includes('CATEGORY_ID = ?') && query.includes('LIMIT 6')) {
                    const catId = params[0];
                    const found = products.filter(p => p.category_id == catId).slice(0, 6);
                    return [found, null];
                }

                // 3. Similar products (e.g. WHERE category_id = ? AND product_id != ? ORDER BY ABS(price - ?) ASC LIMIT 5)
                if (query.includes('CATEGORY_ID = ?') && query.includes('PRODUCT_ID !=')) {
                    const catId = params[0];
                    const prodId = params[1];
                    const targetPrice = params[2];
                    const found = products
                        .filter(p => p.category_id == catId && p.product_id != prodId)
                        .sort((a,b) => Math.abs(a.price - targetPrice) - Math.abs(b.price - targetPrice))
                        .slice(0, 5);
                    return [found, null];
                }

                // 4. Dynamic category filtering or general filters
                if (query.includes('CATEGORY_NAME = ?') || query.includes('CATEGORY_ID = ?')) {
                    const catVal = params[0];
                    products = products.filter(p => p.category_name === catVal || p.category_id == catVal);
                }
                
                if (query.includes('ON_SALE = 1')) {
                    products = products.filter(p => p.on_sale === 1);
                }

                if (query.includes('STOCK_QUANTITY <= P.LOW_STOCK_THRESHOLD') || query.includes('STOCK_QUANTITY <= LOW_STOCK_THRESHOLD')) {
                    return [products.filter(p => p.stock_quantity <= p.low_stock_threshold), null];
                }

                // Batch products
                if (query.includes('PRODUCT_ID IN')) {
                    return [products.filter(p => params.includes(p.product_id)), null];
                }

                // Order by sales_count (Deals of the day / popular)
                if (query.includes('ORDER BY SALES_COUNT DESC LIMIT 6')) {
                    return [products.sort((a,b) => (b.sales_count || 0) - (a.sales_count || 0)).slice(0, 6), null];
                }
                
                // Simple search suggestion query
                if (query.includes('LIKE ?') && query.includes('LIMIT 5')) {
                    const searchVal = params[0].replace(/%/g, '').toLowerCase();
                    const found = products.filter(p => 
                        (p.name && p.name.toLowerCase().includes(searchVal)) || 
                        (p.brand && p.brand.toLowerCase().includes(searchVal))
                    ).slice(0, 5);
                    return [found, null];
                }
                
                // Limit and Offset
                if (query.includes('LIMIT ? OFFSET ?')) {
                    const limitIdx = params.length - 2;
                    const offsetIdx = params.length - 1;
                    const limit = params[limitIdx];
                    const offset = params[offsetIdx];
                    return [products.slice(offset, offset + limit), null];
                } else if (query.includes('LIMIT ?')) {
                    const limit = params[params.length - 1];
                    return [products.slice(0, limit), null];
                }

                return [products, null];
            }
            
            if (query.includes('FROM USERS')) {
                let users = [];
                try {
                    users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json'), 'utf8'));
                } catch (err) {}
                if (query.includes('WHERE EMAIL = ?') || query.includes('EMAIL = ?')) {
                    return [users.filter(u => u.email === params[0]), null];
                }
                if (query.includes('WHERE USER_ID = ?') || query.includes('USER_ID = ?')) {
                    return [users.filter(u => u.user_id == params[0]), null];
                }
                return [users, null];
            }

            if (query.includes('FROM CATEGORIES')) {
                const staticCategories = [
                    { category_id: 1, category_name: 'Mobiles' },
                    { category_id: 2, category_name: 'Electronics' },
                    { category_id: 3, category_name: 'Appliances' },
                    { category_id: 4, category_name: 'Fashion' },
                    { category_id: 5, category_name: 'Home & Kitchen' },
                    { category_id: 6, category_name: 'Beauty & Toys' },
                    { category_id: 7, category_name: 'Laptops' },
                    { category_id: 8, category_name: 'Gaming' },
                    { category_id: 9, category_name: 'Cameras' },
                    { category_id: 10, category_name: 'Smart Home' }
                ];
                return [staticCategories, null];
            }
        } catch (e) {
            console.error("JSON Fallback parsing error:", e.message);
        }
        
        if (query.startsWith('INSERT')) return [{ insertId: Math.floor(Math.random() * 1000) + 100, affectedRows: 1 }, null];
        return [[], null];
    };

    pool = {
        execute: async (sql, params = []) => {
            const db = await dbPromise;
            if (!db) {
                return fallbackExecute(sql, params);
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
                        return fallbackExecute(sql, params);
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
                beginTransaction: async () => { if(db) await db.run('BEGIN TRANSACTION'); },
                commit: async () => { if(db) await db.run('COMMIT'); },
                rollback: async () => { if(db) await db.run('ROLLBACK'); },
                release: () => {} 
            };
        }
    };
}

module.exports = pool;
