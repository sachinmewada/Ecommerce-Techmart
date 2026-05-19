const pool = require('../config/db');

async function checkProducts() {
    try {
        const [rows] = await pool.execute('SELECT product_id, name, image_url FROM products');
        console.log(JSON.stringify(rows, null, 2));
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

checkProducts();
