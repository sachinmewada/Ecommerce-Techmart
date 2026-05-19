const pool = require('./config/db');

async function migrateToRealImages() {
    const updates = [
        { name: '%iPhone 16%', url: 'https://m.media-amazon.com/images/I/71fJ-p7vJML._AC_SL1500_.jpg' },
        { name: '%MacBook Pro%', url: 'https://m.media-amazon.com/images/I/61N6K1h2f9L._AC_SL1500_.jpg' },
        { name: '%S25%', url: 'https://m.media-amazon.com/images/I/71Rre6E-vDL._AC_SL1500_.jpg' },
        { name: '%Sony Alpha%', url: 'https://m.media-amazon.com/images/I/81BbeZ6V1EL._AC_SL1500_.jpg' },
        { name: '%Dell XPS%', url: 'https://m.media-amazon.com/images/I/71O28H2l-KL._AC_SL1500_.jpg' },
        { name: '%Bose%', url: 'https://m.media-amazon.com/images/I/51nZ-vYF19L._AC_SL1500_.jpg' },
        { name: '%Samsung 65%', url: 'https://m.media-amazon.com/images/I/81+G6fI6fGL._AC_SL1500_.jpg' },
        { name: '%OnePlus%', url: 'https://m.media-amazon.com/images/I/61mI1L3I6GL._AC_SL1500_.jpg' },
        { name: '%Pixel 9%', url: 'https://m.media-amazon.com/images/I/618S+v-WkIL._AC_SL1500_.jpg' }
    ];

    try {
        for (const update of updates) {
            const [result] = await pool.execute('UPDATE products SET image_url = ? WHERE name LIKE ?', [update.url, update.name]);
            console.log(`Updated ${update.name}: ${result.changes} rows`);
        }
        console.log('Migration complete!');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

migrateToRealImages();
