const pool = require('../config/db');

async function migrate() {
    console.log('Starting P0 Migration: Adding product details columns...');
    
    try {
        const columns = [
            ['image_url', 'TEXT'],
            ['images', 'TEXT'], // JSON array
            ['brand', 'TEXT'],
            ['original_price', 'DECIMAL(10,2)'],
            ['discount', 'INTEGER DEFAULT 0'],
            ['rating', 'DECIMAL(3,2) DEFAULT 0'],
            ['review_count', 'INTEGER DEFAULT 0'],
            ['specifications', 'TEXT'], // JSON string
            ['highlights', 'TEXT'],    // JSON string
            ['delivery_info', 'TEXT'],
            ['warranty', 'TEXT'],
            ['seller', 'TEXT'],
            ['is_available', 'INTEGER DEFAULT 1'],
            ['on_sale', 'INTEGER DEFAULT 0'],
            ['sale_price', 'DECIMAL(10,2)']
        ];

        for (const [col, type] of columns) {
            try {
                await pool.execute(`ALTER TABLE products ADD COLUMN ${col} ${type}`);
                console.log(`Added column: ${col}`);
            } catch (err) {
                if (err.message.includes('duplicate column name')) {
                    console.log(`Column ${col} already exists, skipping.`);
                } else {
                    console.error(`Error adding column ${col}:`, err.message);
                }
            }
        }

        // Ensure categories exist
        const categories = [
            'Smartphones', 'Laptops', 'Tablets', 'TVs', 'Cameras', 
            'Headphones', 'Smart Home', 'Gaming', 'Monitors', 'Accessories'
        ];

        for (const cat of categories) {
            await pool.execute('INSERT OR IGNORE INTO categories (category_name) VALUES (?)', [cat]);
        }

        console.log('P0 Migration completed successfully.');
    } catch (err) {
        console.error('Migration failed:', err);
    }
}

if (require.main === module) {
    migrate();
}

module.exports = migrate;
