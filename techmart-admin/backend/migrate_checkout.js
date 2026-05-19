const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'techmart.sqlite');

const db = new sqlite3.Database(dbPath);

const alterStatements = [
    `ALTER TABLE addresses ADD COLUMN full_name TEXT`,
    `ALTER TABLE addresses ADD COLUMN phone TEXT`,
    `ALTER TABLE addresses ADD COLUMN address_line_2 TEXT`,
    `ALTER TABLE addresses ADD COLUMN address_type TEXT CHECK(address_type IN ('Home', 'Work', 'Other')) DEFAULT 'Home'`
];

db.serialize(() => {
    alterStatements.forEach(sql => {
        db.run(sql, (err) => {
            if (err) {
                if (err.message.includes('duplicate column name')) {
                    console.log(`Column already exists, skipping: ${sql}`);
                } else {
                    console.error(`Error executing ${sql}:`, err.message);
                }
            } else {
                console.log(`Successfully executed: ${sql}`);
            }
        });
    });
    
    // Also update order table if needed logic: 
    // Actually orders might need a shipping_address_id or just address detail snapshot.
    // For now, checkout will snapshot address into a field or just link it.
    // The current order schema just has user_id. 
    // I'll add delivery_fee and delivery_method to orders table for better realism.
    db.run(`ALTER TABLE orders ADD COLUMN delivery_fee REAL DEFAULT 0`, (err) => {});
    db.run(`ALTER TABLE orders ADD COLUMN delivery_method TEXT`, (err) => {});
    db.run(`ALTER TABLE orders ADD COLUMN shipping_address TEXT`, (err) => {});

    db.close();
});
