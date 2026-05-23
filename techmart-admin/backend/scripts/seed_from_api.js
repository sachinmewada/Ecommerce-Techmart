const pool = require('../config/db');
const localProducts = require('../data/products-seed');
const https = require('https');
const fs = require('fs');
const path = require('path');

// 1. Fetch JSON helper
function fetchURL(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode < 200 || res.statusCode >= 300) {
                return reject(new Error(`HTTP Status Code: ${res.statusCode}`));
            }
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch (e) { reject(e); }
            });
        }).on('error', (err) => { reject(err); });
    });
}

// 2. Define standard categories and DummyJSON mapping
const categories = [
    'Smartphones',    // id: 1
    'Electronics',    // id: 2
    'Appliances',     // id: 3
    'Fashion',        // id: 4
    'Home & Kitchen', // id: 5
    'Beauty & Toys',  // id: 6
    'Laptops',        // id: 7
    'Gaming',         // id: 8
    'Cameras',        // id: 9
    'Smart Home'      // id: 10
];

const dummyJSONCategories = {
    'smartphones': 'Smartphones',
    'laptops': 'Laptops',
    'mobile-accessories': 'Electronics',
    'mens-shirts': 'Fashion',
    'mens-shoes': 'Fashion',
    'womens-dresses': 'Fashion',
    'womens-shoes': 'Fashion',
    'mens-watches': 'Fashion',
    'womens-watches': 'Fashion',
    'womens-bags': 'Fashion',
    'home-decoration': 'Home & Kitchen',
    'furniture': 'Home & Kitchen',
    'kitchen-accessories': 'Home & Kitchen',
    'beauty': 'Beauty & Toys',
    'fragrances': 'Beauty & Toys',
    'lighting': 'Smart Home'
};

async function seed() {
    console.log('🚀 Starting Comprehensive Product Seeding from DummyJSON API and Local Premium Seeds...');
    
    let combinedProducts = [];

    // --- STEP A: Fetch from DummyJSON API ---
    for (const [djCat, dbCatName] of Object.entries(dummyJSONCategories)) {
        try {
            console.log(`Fetching category '${djCat}' from DummyJSON...`);
            const data = await fetchURL(`https://dummyjson.com/products/category/${djCat}`);
            if (data && data.products) {
                data.products.forEach(p => {
                    const priceINR = Math.round(p.price * 83);
                    const discountPercentage = Math.round(p.discountPercentage || 15);
                    const originalPriceINR = Math.round(priceINR / (1 - discountPercentage / 100));

                    // Parse/Build specifications
                    const specs = {
                        "Brand": p.brand || "Generic",
                        "Model": p.title,
                        "Weight": p.weight ? `${p.weight}g` : "N/A",
                        "Dimensions": p.dimensions ? `${p.dimensions.width} x ${p.dimensions.height} x ${p.dimensions.depth} cm` : "N/A",
                        "Warranty": p.warrantyInformation || "1 Year Brand Warranty",
                        "Availability": p.availabilityStatus || "In Stock"
                    };

                    combinedProducts.push({
                        name: p.title,
                        brand: p.brand || 'Generic',
                        category: dbCatName,
                        price: priceINR,
                        originalPrice: originalPriceINR,
                        discount: discountPercentage,
                        rating: p.rating || 4.2,
                        reviewCount: p.reviews ? p.reviews.length * 15 + Math.floor(Math.random() * 50) : Math.floor(Math.random() * 400) + 100,
                        stock: p.stock || 50,
                        description: p.description,
                        image_url: p.thumbnail,
                        images: JSON.stringify(p.images || [p.thumbnail]),
                        specifications: JSON.stringify(specs),
                        highlights: JSON.stringify([
                            p.description ? p.description.substring(0, 80) + '...' : "High-quality product",
                            `Warranty: ${p.warrantyInformation || "1 Year Brand Warranty"}`,
                            `Fast delivery and secure checkout.`
                        ]),
                        seller: p.shippingInformation || 'TechMart Retail',
                        warranty: p.warrantyInformation || '1 Year Brand Warranty'
                    });
                });
                console.log(`✓ Loaded ${data.products.length} products from '${djCat}'`);
            }
        } catch (err) {
            console.error(`✗ Failed to fetch '${djCat}' from DummyJSON:`, err.message);
        }
    }

    // --- STEP B: Load Local Premium electronics data ---
    console.log(`Loading ${localProducts.length} premium products from local seed data...`);
    localProducts.forEach(p => {
        let dbCatName = p.category;
        // Map premium products categories to correct DB categories
        if (p.category === 'TVs') dbCatName = 'Appliances';
        else if (p.category === 'Headphones') dbCatName = 'Electronics';
        else if (p.category === 'Tablets') dbCatName = 'Electronics';

        let imagesArr = p.images;
        if (typeof imagesArr === 'string') {
            try { imagesArr = JSON.parse(imagesArr); } catch(e) { imagesArr = [p.image_url]; }
        }
        if (!Array.isArray(imagesArr)) imagesArr = [p.image_url];

        combinedProducts.push({
            name: p.name,
            brand: p.brand,
            category: dbCatName,
            price: p.price,
            originalPrice: p.originalPrice || Math.round(p.price * 1.25),
            discount: p.discount || 20,
            rating: p.rating || 4.5,
            reviewCount: p.reviewCount || Math.floor(Math.random() * 5000) + 500,
            stock: p.stock || 45,
            description: p.description,
            image_url: p.image_url || p.image,
            images: JSON.stringify(imagesArr),
            specifications: typeof p.specifications === 'string' ? p.specifications : JSON.stringify(p.specifications || {}),
            highlights: typeof p.highlights === 'string' ? p.highlights : JSON.stringify(p.highlights || []),
            seller: p.seller || 'Apple India Official',
            warranty: p.warranty || '1 Year Brand Warranty'
        });
    });

    // Remove duplicates by name to keep product catalog clean
    const seen = new Set();
    combinedProducts = combinedProducts.filter(p => {
        const key = p.name.toLowerCase().trim();
        const isDuplicate = seen.has(key);
        seen.add(key);
        return !isDuplicate;
    });

    console.log(`Total unique products compiled: ${combinedProducts.length}`);

    // --- STEP C: Insert into database ---
    try {
        console.log('Clearing old product/category database tables...');
        await pool.execute('DELETE FROM products');
        await pool.execute('DELETE FROM categories');
        try {
            await pool.execute('DELETE FROM sqlite_sequence WHERE name IN ("products", "categories")');
        } catch (e) {
            console.log('Note: sqlite_sequence reset skipped (non-SQLite connection).');
        }

        console.log('Inserting standard categories...');
        const catIds = {};
        for (const catName of categories) {
            const [res] = await pool.execute('INSERT INTO categories (category_name) VALUES (?)', [catName]);
            catIds[catName] = res.insertId;
            console.log(`Category: '${catName}' assigned ID ${res.insertId}`);
        }

        console.log('Inserting products into database...');
        let insertedCount = 0;
        for (const p of combinedProducts) {
            const categoryId = catIds[p.category];
            if (!categoryId) {
                console.warn(`⚠ Warning: Category '${p.category}' not found, skipping product: ${p.name}`);
                continue;
            }

            const sql = `
                INSERT INTO products (
                    category_id, name, brand, price, original_price, discount,
                    rating, review_count, stock_quantity, low_stock_threshold, description,
                    image_url, images, specifications, highlights, seller, warranty, on_sale, sale_price
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            const params = [
                categoryId,
                p.name,
                p.brand,
                p.price,
                p.originalPrice,
                p.discount,
                p.rating,
                p.reviewCount,
                p.stock,
                10,
                p.description,
                p.image_url,
                p.images,
                p.specifications,
                p.highlights,
                p.seller,
                p.warranty,
                p.discount > 0 ? 1 : 0,
                p.price // sale_price is current price
            ];
            await pool.execute(sql, params);
            insertedCount++;
        }

        console.log(`🎉 Successfully seeded ${insertedCount} products in the database!`);

        // --- STEP D: Write to products.json fallback ---
        console.log('Writing product data to data/products.json fallback...');
        const productsJsonPath = path.join(__dirname, '../data/products.json');
        
        // Fetch all products from database to ensure structural formatting matches
        const [rows] = await pool.execute(`
            SELECT p.*, c.category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.category_id
        `);
        
        const formattedRows = rows.map(p => ({
            product_id: p.product_id,
            category_id: p.category_id,
            name: p.name,
            brand: p.brand,
            price: p.price,
            original_price: p.original_price,
            discount: p.discount,
            rating: p.rating,
            review_count: p.review_count,
            stock_quantity: p.stock_quantity,
            low_stock_threshold: p.low_stock_threshold,
            description: p.description,
            image_url: p.image_url,
            images: p.images,
            specifications: p.specifications,
            highlights: p.highlights,
            seller: p.seller,
            warranty: p.warranty,
            on_sale: p.on_sale,
            sale_price: p.sale_price,
            category_name: p.category_name,
            category: p.category_name
        }));

        fs.writeFileSync(productsJsonPath, JSON.stringify(formattedRows, null, 2), 'utf8');
        console.log(`✓ Successfully updated data/products.json with ${formattedRows.length} products.`);
        process.exit(0);

    } catch (err) {
        console.error('✗ Seeding process failed:', err);
        process.exit(1);
    }
}

seed();
