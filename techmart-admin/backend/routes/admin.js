const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyAdmin } = require('../middleware/auth');

// ━━━━ IMAGE REPAIR ROUTE ━━━━
router.get('/repair-images', verifyAdmin, async (req, res) => {
    try {
        const proxy = (url) => `/api/proxy-image?url=${encodeURIComponent(url)}`;
        
        const mappings = [
            // Generic Categories First
            { pattern: '%Smartphone%', url: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg' },
            { pattern: '%Laptop%', url: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-macbook-pro-14-2023-1.jpg' },
            { pattern: '%TV%', url: 'https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-thumb-539791000?$650_519_PNG$' },
            { pattern: '%Camera%', url: 'https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF' },
            { pattern: '%Tablet%', url: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-ipad-pro-13-2024-1.jpg' },
            { pattern: '%Headphone%', url: 'https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF' },
            { pattern: '%Smart Hom%', url: 'https://m.media-amazon.com/images/I/718z0kACxFL.jpg' },
            { pattern: '%Gamin%', url: 'https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$' },
            
            // Specific Products Last
            { pattern: '%iPhone 16%', url: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg' },
            { pattern: '%S25%', url: 'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-1.jpg' },
            { pattern: '%S24%', url: 'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-5g-1.jpg' },
            { pattern: '%Pixel 9%', url: 'https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-xl-1.jpg' },
            { pattern: '%MacBook Pro%', url: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-macbook-pro-14-2023-1.jpg' },
            { pattern: '%Dell XPS%', url: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9340/media-gallery/touch/black/xps-13-9340-t-bk-gallery-1.psd?fmt=pjpg&pscan=auto&scl=1&wid=4000&hei=2667&qlt=100,1&resMode=sharp2&size=4000,2667&chrss=full&imwidth=5000' },
            { pattern: '%Sony Alpha%', url: 'https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF' },
            { pattern: '%Samsung QLED%', url: 'https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-thumb-539791000?$650_519_PNG$' },
            { pattern: '%LG OLED%', url: 'https://www.lg.com/in/images/tvs/md07584149/gallery/OLED65C3PSA-D-1.jpg' },
            { pattern: '%iPad Pro%', url: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-ipad-pro-13-2024-1.jpg' },
            { pattern: '%AirPods Max%', url: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-max-select-silver-202011?wid=940&hei=1112&fmt=png-alpha' },
            { pattern: '%Sony WH%', url: 'https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF' },
            { pattern: '%PlayStation 5%', url: 'https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$' },
            { pattern: '%Xbox%', url: 'https://assets.xboxservices.com/assets/fb/d2/fbd29030-58ad-4cd5-a384-27cb2a9d0700.jpg?n=XSX_Page-Hero-0_768x432.jpg' }
        ];

        for (const map of mappings) {
            await pool.execute("UPDATE products SET image_url = ? WHERE LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?)", [proxy(map.url), map.pattern, map.pattern]);
        }
        
        res.send('Database fully repaired with real product images via secure proxy!');
    } catch (e) { 
        console.error('Repair Error:', e);
        res.status(500).send(e.message); 
    }
});

module.exports = router;
