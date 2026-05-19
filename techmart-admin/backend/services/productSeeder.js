const https = require('https');

const fetchURL = (url) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch (e) { reject(e); }
            });
        }).on('error', (err) => { reject(err); });
    });
};

// ✅ Real product category fallback images (NO source.unsplash.com)
const CATEGORY_IMAGES = {
    "Smartphones":  "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg",
    "Laptops":      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20230606?wid=904&hei=840&fmt=jpeg&qlt=90",
    "TVs":          "https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-thumb-539791000?$650_519_PNG$",
    "Headphones":   "https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    "Tablets":      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202405?wid=940&hei=1112&fmt=png-alpha",
    "Cameras":      "https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    "Gaming":       "https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$",
    "Smart Home":   "https://m.media-amazon.com/images/I/718z0kACxFL._SL1500_.jpg",
    "Accessories":  "https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    "Electronics":  "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg"
};

const getFallbackImage = (category) => {
    return CATEGORY_IMAGES[category] || CATEGORY_IMAGES["Electronics"];
};

const productSeeder = {
    getDummyJSON: async () => {
        console.log('Fetching from DummyJSON...');
        try {
            const categories = ['smartphones', 'laptops', 'mens-watches', 'lighting'];
            let allProducts = [];
            for (const cat of categories) {
                const data = await fetchURL(`https://dummyjson.com/products/category/${cat}`);
                allProducts = [...allProducts, ...data.products];
            }
            return allProducts.map(p => {
                let category = 'Electronics';
                if (p.category === 'smartphones') category = 'Smartphones';
                else if (p.category === 'laptops') category = 'Laptops';
                else if (p.category === 'mens-watches') category = 'Accessories';
                else if (p.category === 'lighting') category = 'Smart Home';

                // ✅ Use actual product thumbnail (from DummyJSON CDN - works fine)
                const imageUrl = p.thumbnail && p.thumbnail.startsWith('http')
                    ? p.thumbnail
                    : getFallbackImage(category);

                const images = (p.images && p.images.length > 0)
                    ? p.images.filter(img => img && img.startsWith('http'))
                    : [imageUrl];

                return {
                    name: p.title,
                    brand: p.brand || 'Generic',
                    category: category,
                    price: Math.round(p.price * 83),
                    originalPrice: Math.round((p.price / (1 - p.discountPercentage / 100)) * 83),
                    discount: Math.round(p.discountPercentage),
                    rating: p.rating,
                    reviewCount: Math.floor(Math.random() * 5000) + 100,
                    stock: p.stock,
                    description: p.description,
                    image_url: imageUrl,
                    images: JSON.stringify(images),
                    specifications: JSON.stringify({}),
                    highlights: JSON.stringify([p.description.substring(0, 80)]),
                    seller: 'TechMart Retail',
                    warranty: '1 Year Brand Warranty'
                };
            });
        } catch (err) {
            console.error('DummyJSON Error:', err.message);
            return [];
        }
    },

    getFakeStore: async () => {
        console.log('Fetching from FakeStoreAPI...');
        try {
            const data = await fetchURL('https://fakestoreapi.com/products/category/electronics');
            return data.map(p => ({
                name: p.title,
                brand: 'Generic',
                category: 'Electronics',
                price: Math.round(p.price * 83),
                originalPrice: Math.round(p.price * 1.2 * 83),
                discount: 15,
                rating: p.rating.rate,
                reviewCount: p.rating.count,
                stock: 50,
                description: p.description,
                // ✅ FakeStore images are from i.pravatar.cc and fakestoreapi CDN - they work
                image_url: p.image || getFallbackImage('Electronics'),
                images: JSON.stringify([p.image || getFallbackImage('Electronics')]),
                specifications: JSON.stringify({}),
                highlights: JSON.stringify(['High quality electronics product']),
                seller: 'TechMart Direct',
                warranty: '6 Months Warranty'
            }));
        } catch (err) {
            console.error('FakeStore Error:', err.message);
            return [];
        }
    },

    getRealProducts: () => {
        // ✅ Import from fixed products-seed.js with real image URLs
        try {
            return require('../data/products-seed.js');
        } catch (e) {
            console.error('Could not load products-seed.js:', e.message);
            return [];
        }
    }
};

module.exports = productSeeder;
