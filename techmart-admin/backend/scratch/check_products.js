const pool = require('../config/db');

async function listProducts() {
    try {
        const [rows] = await pool.execute('SELECT product_id, name, image_url FROM products LIMIT 10');
        console.log(JSON.stringify(rows, null, 2));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

listProducts();
