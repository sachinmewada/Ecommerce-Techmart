const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, '../backend/techmart.sqlite');
const db = new sqlite3.Database(dbPath);

const updates = [
    { name: '%iPhone 16%', url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500&h=500&fit=crop' },
    { name: '%S25%', url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&h=500&fit=crop' },
    { name: '%OnePlus%', url: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=500&h=500&fit=crop' },
    { name: '%Product%', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop' }
];

db.serialize(() => {
    updates.forEach(upd => {
        db.run('UPDATE products SET image_url = ? WHERE name LIKE ?', [upd.url, upd.name], function(err) {
            if (err) console.error(err);
            console.log(`Updated ${this.changes} rows for ${upd.name}`);
        });
    });
    db.close();
});
