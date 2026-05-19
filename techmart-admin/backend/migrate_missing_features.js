const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'techmart.sqlite');

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // 1. Reviews Table mapping natively
    db.run(`
        CREATE TABLE IF NOT EXISTS reviews (
            review_id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_id INTEGER NOT NULL,
            user_id INTEGER NOT NULL,
            rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
            title TEXT,
            body TEXT,
            helpful_count INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
            FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
        )
    `);

    // 2. Coupons Table mapping natively
    db.run(`
        CREATE TABLE IF NOT EXISTS coupons (
            coupon_id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT UNIQUE NOT NULL,
            discount_type TEXT NOT NULL CHECK(discount_type IN ('fixed', 'percent')),
            discount_value REAL NOT NULL,
            min_order_amount REAL DEFAULT 0,
            expiry_date DATETIME,
            usage_limit INTEGER DEFAULT 100,
            used_count INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // 3. Notifications Table mapping natively
    db.run(`
        CREATE TABLE IF NOT EXISTS notifications (
            notification_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            type TEXT NOT NULL,
            message TEXT NOT NULL,
            is_read INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
        )
    `);

    // 4. Order Returns Table mapping natively
    db.run(`
        CREATE TABLE IF NOT EXISTS order_returns (
            return_id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            reason TEXT NOT NULL,
            description TEXT,
            images TEXT, -- JSON string array
            status TEXT DEFAULT 'Pending' CHECK(status IN ('Pending', 'Approved', 'Rejected')),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
        )
    `);

    // 5. Update Orders for Guest Checkout mapping natively
    // Note: SQLite doesn't support ADD COLUMN IF NOT EXISTS or easy ALTER for constraints.
    // We'll check if columns exist first.
    db.all("PRAGMA table_info(orders)", (err, columns) => {
        const hasGuestEmail = columns.some(c => c.name === 'guest_email');
        if (!hasGuestEmail) {
            db.run("ALTER TABLE orders ADD COLUMN guest_email TEXT");
            db.run("ALTER TABLE orders ADD COLUMN guest_name TEXT");
            console.log('Added guest columns to orders table.');
        }
    });

    // 6. Ensure Wishlist exists (it should be in schema.sql but let's be sure)
    db.run(`
        CREATE TABLE IF NOT EXISTS wishlist (
            wishlist_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
            FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
            UNIQUE(user_id, product_id)
        )
    `);

    console.log('Missing features database migration executed successfully mapping natively.');
    db.close();
});
