const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'techmart.sqlite');
const db = new sqlite3.Database(dbPath);

const hash = bcrypt.hashSync('password123', 10);

db.run('UPDATE users SET password_hash = ? WHERE role = "customer"', [hash], function(err) {
    if (err) {
        console.error('Update Error:', err);
    } else {
        console.log('Customer passwords updated! Changed rows:', this.changes);
    }
    db.close();
});
