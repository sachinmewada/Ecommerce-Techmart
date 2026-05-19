const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('techmart.sqlite');

db.serialize(() => {
    // Ensure tables and columns exist
    db.run('ALTER TABLE products ADD COLUMN specifications TEXT', (err) => {
        if (err) console.log('Specifications column check done.');
    });

    db.run(`CREATE TABLE IF NOT EXISTS reviews (
        review_id INTEGER PRIMARY KEY AUTOINCREMENT, 
        product_id INTEGER, 
        user_id INTEGER, 
        rating INTEGER CHECK(rating >= 1 AND rating <= 5), 
        title TEXT, 
        comment TEXT, 
        is_helpful_count INTEGER DEFAULT 0, 
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 
        FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE, 
        FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
    )`);

    // 1. Seed Specifications for some products
    const specs = [
        { id: 1, json: '{"Brand": "Apple", "Model": "MacBook Pro M3", "Processor": "Apple M3 Chip", "RAM": "16GB Unified Memory", "Storage": "512GB SSD", "Display": "14.2-inch Liquid Retina XDR"}' },
        { id: 2, json: '{"Brand": "Samsung", "Model": "Galaxy S24 Ultra", "Display": "6.8-inch Dynamic AMOLED", "Camera": "200MP Main + 12MP Ultra-wide", "Battery": "5000mAh", "Processor": "Snapdragon 8 Gen 3"}' },
        { id: 3, json: '{"Brand": "Sony", "Model": "WH-1000XM5", "Type": "Over-ear", "Noise Cancelling": "Industry-leading", "Battery Life": "30 Hours", "Connectivity": "Bluetooth 5.2"}' }
    ];

    specs.forEach(s => {
        db.run('UPDATE products SET specifications = ? WHERE product_id = ?', [s.json, s.id]);
    });

    // 2. Seed Reviews
    // Ensure we have a user to associate reviews with (assuming user_id 1 is Sachin or admin)
    const reviews = [
        { pid: 1, uid: 1, rating: 5, title: 'Outstanding Performance!', comment: 'The M3 chip is a beast. Battery life easily lasts 15+ hours.' },
        { pid: 1, uid: 1, rating: 4, title: 'Pricey but worth it', comment: 'Amazing screen and keyboard. Wish it had more ports though.' },
        { pid: 2, uid: 1, rating: 5, title: 'Best Android Phone', comment: 'Zoom camera is insane. The anti-glare screen is a game changer.' },
        { pid: 3, uid: 1, rating: 4, title: 'Great sound, weird case', comment: 'Noise cancellation is the best I have ever heard. The new design is sleek.' }
    ];

    db.run('DELETE FROM reviews'); // Clear existing
    reviews.forEach(r => {
        db.run('INSERT INTO reviews (product_id, user_id, rating, title, comment) VALUES (?, ?, ?, ?, ?)', 
            [r.pid, r.uid, r.rating, r.title, r.comment]);
    });

    console.log('Database seeded with specs and reviews successfully.');
});

db.close();
