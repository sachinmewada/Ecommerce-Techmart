const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'techmart.sqlite');
const schemaPath = path.join(__dirname, '../database/schema.sql');
const seedPath = path.join(__dirname, '../database/seed.sql');

if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath); // Start fresh

const db = new sqlite3.Database(dbPath);

const schema = fs.readFileSync(schemaPath, 'utf8');
const seed = fs.readFileSync(seedPath, 'utf8');

db.serialize(() => {
    db.exec(schema, (err) => {
        if (err) return console.error('Schema Error:', err);
        console.log('Schema loaded!');
        
        db.exec(seed, (err) => {
            if (err) return console.error('Seed Error:', err);
            console.log('Seed loaded!');

            // Override admin password with admin123
            const hash = bcrypt.hashSync('admin123', 10);
            db.run('UPDATE users SET password_hash = ? WHERE email = ?', [hash, 'admin@techmart.com'], function(err) {
                if(err) console.error(err);
                else console.log('Admin password updated, changed rows:', this.changes);
                db.close();
            });
        });
    });
});
