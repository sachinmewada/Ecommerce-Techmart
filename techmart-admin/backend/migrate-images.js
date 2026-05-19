const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'techmart.sqlite');
const db = new sqlite3.Database(dbPath);

const mappings = {
    1: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800', // Laptops
    2: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800', // Phones
    3: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800', // Tablets
    4: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800', // Accessories
    5: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800'  // Smart Home
};

db.serialize(() => {
    for (const [categoryId, url] of Object.entries(mappings)) {
        db.run('UPDATE products SET image_url = ? WHERE category_id = ?', [url, categoryId], function(err) {
            if (err) console.error(`Error updating Category ${categoryId}:`, err);
            else console.log(`Category ${categoryId} updated, affected rows:`, this.changes);
        });
    }
    db.close();
});
