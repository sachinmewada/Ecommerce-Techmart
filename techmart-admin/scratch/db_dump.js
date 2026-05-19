const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../backend/techmart.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    console.log('--- USERS ---');
    db.all('SELECT user_id, name, email FROM users', [], (err, rows) => {
        if (err) console.error(err);
        console.table(rows);
        
        console.log('\n--- ORDERS ---');
        db.all('SELECT order_id, user_id, total_amount, created_at FROM orders', [], (err, rows) => {
            if (err) console.error(err);
            console.table(rows);
            db.close();
        });
    });
});
