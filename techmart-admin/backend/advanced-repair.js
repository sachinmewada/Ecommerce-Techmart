const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'techmart.sqlite'), (err) => {
    if (err) {
        console.error('Error opening database', err.message);
        process.exit(1);
    }
});

const proxy = (url) => `/api/proxy-image?url=${encodeURIComponent(url)}`;

// 100% Reliable, Professional Unsplash Imagery
const flagshipMappings = [
    { pattern: '%iPhone 16%', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800' },
    { pattern: '%S25%', url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800' },
    { pattern: '%S24%', url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800' },
    { pattern: '%Pixel 9%', url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800' },
    { pattern: '%MacBook Pro%', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800' },
    { pattern: '%Dell XPS%', url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800' },
    { pattern: '%Sony Alpha%', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800' },
    { pattern: '%QLED%', url: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800' },
    { pattern: '%OLED%', url: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800' },
    { pattern: '%iPad Pro%', url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800' },
    { pattern: '%AirPods Max%', url: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=800' },
    { pattern: '%Sony WH%', url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800' },
    { pattern: '%PlayStation 5%', url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800' },
    { pattern: '%Xbox%', url: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?q=80&w=800' },
    { pattern: '%Echo Dot%', url: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800' },
    { pattern: '%Nest Hub%', url: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800' },
    { pattern: '%Hue Starter%', url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800' },
    { pattern: '%MX Master%', url: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800' },
    { pattern: '%Tab S9%', url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800' },
    { pattern: '%Surface Pro 9%', url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800' }
];

// Professional generic stock images for clean catalog
// Professional generic stock images for clean catalog
const genericCategories = [
    { 
        pattern: 'smart', 
        urls: [
            'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800',
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800',
            'https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=800',
            'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=800',
            'https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=800'
        ] 
    },
    { 
        pattern: 'phone', 
        urls: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800',
            'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800',
            'https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=800'
        ]
    },
    { 
        pattern: 'laptop', 
        urls: [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800',
            'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800',
            'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800'
        ]
    },
    { 
        pattern: 'tv', 
        urls: [
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800',
            'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800',
            'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800'
        ]
    },
    { 
        pattern: 'camera', 
        urls: [
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800',
            'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=800'
        ]
    },
    { pattern: 'tablet', urls: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800', 'https://images.unsplash.com/photo-1589739900266-43b2843f4c12?q=80&w=800'] },
    { pattern: 'headphone', urls: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800', 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800'] },
    { pattern: 'audio', urls: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800'] },
    { pattern: 'hom', urls: ['https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800'] },
    { pattern: 'gamin', urls: ['https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800', 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?q=80&w=800'] },
    { pattern: 'default', urls: ['https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800', 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800'] }
];

db.serialize(() => {
    console.log('Fetching all products...');
    
    db.all("SELECT product_id, name, category_id FROM products", [], (err, rows) => {
        if (err) {
            console.error('Error fetching products', err);
            return;
        }

        let completed = 0;
        
        rows.forEach(product => {
            let finalUrl = '';
            
            // 1. Check if it matches a flagship pattern
            const flagship = flagshipMappings.find(m => 
                product.name.toLowerCase().includes(m.pattern.replace(/%/g, '').toLowerCase())
            );

            if (flagship) {
                finalUrl = proxy(flagship.url);
            } else {
                // 2. Professional Category-Specific Generic Image from an Array pool
                const nameLower = product.name.toLowerCase();
                const genMatch = genericCategories.find(g => nameLower.includes(g.pattern)) || genericCategories.find(g => g.pattern === 'default');
                
                // Deterministically pick an image from the array using the product_id so it's consistent but diverse
                const selectedUrl = genMatch.urls[product.product_id % genMatch.urls.length];
                finalUrl = proxy(selectedUrl);
            }

            db.run("UPDATE products SET image_url = ? WHERE product_id = ?", [finalUrl, product.product_id], (updateErr) => {
                if (updateErr) console.error(`Error updating product ${product.product_id}`, updateErr);
                
                completed++;
                if (completed === rows.length) {
                    console.log(`Successfully updated ${completed} products with professional images.`);
                    db.close();
                }
            });
        });
    });
});
