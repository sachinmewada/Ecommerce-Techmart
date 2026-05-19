const pool = require('../config/db');

const workingImages = {
  Smartphones: [
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop"
  ],
  Laptops: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400&h=400&fit=crop"
  ],
  TVs: [
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=400&h=400&fit=crop"
  ],
  Cameras: [
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop"
  ],
  Headphones: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop"
  ],
  Tablets: [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=400&h=400&fit=crop"
  ],
  Gaming: [
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=400&h=400&fit=crop"
  ],
  default: [
    "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop"
  ]
};

async function fixImages() {
    try {
        console.log('Fetching products...');
        const [products] = await pool.execute(`
            SELECT p.product_id, p.name, c.category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.category_id
        `);

        console.log(`Found ${products.length} products. Updating images...`);

        for (const p of products) {
            const cat = p.category_name || 'default';
            const images = workingImages[cat] || workingImages['default'];
            const randomImg = images[Math.floor(Math.random() * images.length)];

            await pool.execute(
                'UPDATE products SET image_url = ? WHERE product_id = ?',
                [randomImg, p.product_id]
            );
        }

        console.log('Successfully updated all product images.');
        process.exit(0);
    } catch (err) {
        console.error('Error fixing images:', err);
        process.exit(1);
    }
}

fixImages();
