const pool = require('../config/db');

async function findAdmin() {
    try {
        const [rows] = await pool.execute("SELECT * FROM users WHERE role = 'admin'");
        console.log(JSON.stringify(rows, null, 2));
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

findAdmin();
