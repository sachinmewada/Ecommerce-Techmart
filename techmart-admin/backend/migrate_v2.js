const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('techmart.sqlite');

const queries = [
    'ALTER TABLE users ADD COLUMN phone TEXT',
    'ALTER TABLE users ADD COLUMN profile_pic TEXT',
    'ALTER TABLE users ADD COLUMN is_active INTEGER DEFAULT 1',
    'ALTER TABLE users ADD COLUMN last_login DATETIME',
    `CREATE TABLE IF NOT EXISTS addresses (
        address_id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        street TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT,
        zip TEXT,
        country TEXT DEFAULT 'India',
        is_default INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
    )`
];

db.serialize(() => {
    queries.forEach(query => {
        db.run(query, (err) => {
            if (err) {
                if (err.message.includes('duplicate column name')) {
                    console.log(`Skipping: Column already exists.`);
                } else {
                    console.error(`Error executing: ${query}\n`, err.message);
                }
            } else {
                console.log(`Successfully executed: ${query.substring(0, 50)}...`);
            }
        });
    });
});

db.close();
