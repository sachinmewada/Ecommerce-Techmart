const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, '../backend/techmart.sqlite');
const db = new sqlite3.Database(dbPath);

db.all('SELECT product_id, name, image_url FROM products', [], (err, rows) => {
    if (err) console.error(err);
    console.table(rows);
    db.close();
});
