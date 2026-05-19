const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('techmart.sqlite');

db.serialize(() => {
    // Add columns strictly safely
    db.run('ALTER TABLE products ADD COLUMN on_sale INTEGER DEFAULT 0', (err) => {
        if (err && !err.message.includes('duplicate column name')) console.error(err);
    });
    db.run('ALTER TABLE products ADD COLUMN sale_price REAL', (err) => {
        if (err && !err.message.includes('duplicate column name')) console.error(err);
    });

    // Seed some sale data for the Flash Sale section
    db.run('UPDATE products SET on_sale = 1, sale_price = price * 0.8 WHERE product_id IN (1, 4, 7, 10, 13)', function(err) {
        if (err) console.error(err);
        else console.log(`Updated ${this.changes} products for flash sale mapping.`);
    });
});

db.close();
