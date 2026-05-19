const pool = require('../config/db');
const productsSeed = require('../data/products-seed');

// ✅ Real working image URLs for each category (NO source.unsplash.com)
const CATEGORY_FALLBACK_IMAGES = {
    "Smartphones":  "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-1.jpg",
    "Laptops":      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20230606?wid=904&hei=840&fmt=jpeg&qlt=90",
    "TVs":          "https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-thumb-539791000?$650_519_PNG$",
    "Cameras":      "https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    "Tablets":      "https://images.samsung.com/is/image/samsung/p6pim/in/sm-x910nzaainu/gallery/in-galaxy-tab-s10-ultra-sm-x910nzaainu-thumb-539621073?$650_519_PNG$",
    "Headphones":   "https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    "Smart Home":   "https://m.media-amazon.com/images/I/718z0kACxFL._SL1500_.jpg",
    "Gaming":       "https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$",
    "Accessories":  "https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    "Electronics":  "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg"
};

// ✅ Pre-set real images for dynamic/filler products
const DYNAMIC_IMAGES = {
    "Smartphones": [
        "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-5g-1.jpg",
        "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-13-pro-plus-1.jpg",
        "https://fdn2.gsmarena.com/vv/pics/realme/realme-gt7-pro-1.jpg"
    ],
    "Laptops": [
        "https://p4-ofp.static.pub/fes/cms/2023/08/18/ky6wh0oq1jm7uyf3w4vv5z3m7b5kwq163597.png",
        "https://dlcdnwebimgs.asus.com/gain/60fcb9b1-6d52-490f-a9ac-8f4c7edcb2ab/w1000/h732",
        "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08751176.png"
    ],
    "TVs": [
        "https://www.tcl.com/in/content/dam/tcl/en/products/television/c6-series/tcl-55c655-in-1.jpg.rendition.1536.1536.jpg",
        "https://www.lg.com/in/images/televisions/md08003890/gallery/medium01.jpg",
        "https://www.sony.co.in/image/34f1c5e1cc49acb85b41f1b2c39bf7db?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF"
    ],
    "Headphones": [
        "https://assets.bose.com/content/dam/cloudassets/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc45/product_silo_images/QC45_Black_EC_Hero.png/jcr:content/renditions/cq5dam.web.1280.1280.png",
        "https://images.samsung.com/is/image/samsung/p6pim/in/2406/gallery/in-galaxy-buds3-pro-r630-sm-r630nzaainu-thumb-541267834?$650_519_PNG$",
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=1144&hei=1144&fmt=jpeg&qlt=90"
    ],
    "Tablets": [
        "https://images.samsung.com/is/image/samsung/p6pim/in/sm-x910nzaainu/gallery/in-galaxy-tab-s10-ultra-sm-x910nzaainu-thumb-539621073?$650_519_PNG$",
        "https://image01.oneplus.net/ebp/202404/18/1-m00-54-32-rb8bwguz6oiatqjxaaa3m_d4bce8640_600_600.png",
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-10th-gen-finish-unselect-gallery-1-202212?wid=5120&hei=2880&fmt=jpeg&qlt=90"
    ],
    "Cameras": [
        "https://in.canon/media/image/2023/02/15/7c476dc7ec594bb09e3022a9254d53c6_EOS+R6+Mark+II+Front.png",
        "https://gopro.com/content/dam/help/hero13-black/HERO13Black_Update.jpg",
        "https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF"
    ],
    "Gaming": [
        "https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$",
        "https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE4mRni?ver=5b07"
    ],
    "Smart Home": [
        "https://m.media-amazon.com/images/I/718z0kACxFL._SL1500_.jpg",
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/homepod-2nd-gen-select-midnight-202302?wid=890&hei=820&fmt=jpeg&qlt=90"
    ]
};

function getDynamicImage(category, index) {
    const imgs = DYNAMIC_IMAGES[category] || [CATEGORY_FALLBACK_IMAGES[category] || CATEGORY_FALLBACK_IMAGES["Electronics"]];
    return imgs[index % imgs.length];
}

async function seed() {
    console.log('Starting Real Electronics Seeding Process...');
    try {
        await pool.execute('DELETE FROM products');
        await pool.execute('DELETE FROM categories');
        console.log('Cleared existing products and categories.');

        const categoryMap = {
            "Smartphones": 12, "Laptops": 10, "TVs": 8,
            "Cameras": 5, "Tablets": 5, "Headphones": 5,
            "Smart Home": 3, "Gaming": 2
        };

        const catIds = {};
        for (const catName of Object.keys(categoryMap)) {
            const [res] = await pool.execute('INSERT INTO categories (category_name) VALUES (?)', [catName]);
            catIds[catName] = res.insertId;
        }

        let finalProducts = [...productsSeed];

        const brands = {
            "Smartphones": ["Xiaomi", "Vivo", "OPPO", "Realme", "Nothing", "Motorola"],
            "Laptops":     ["Lenovo", "ASUS", "Acer", "HP", "Samsung"],
            "TVs":         ["LG", "Sony", "OnePlus", "TCL", "Vu", "Hisense"],
            "Cameras":     ["Canon", "Nikon", "Fujifilm", "GoPro"],
            "Tablets":     ["Samsung", "OnePlus", "Xiaomi", "Apple"],
            "Headphones":  ["Apple", "Bose", "Samsung", "Jabra"],
            "Smart Home":  ["Amazon", "Google", "Apple"],
            "Gaming":      ["Sony", "Microsoft"]
        };

        for (const [catName, count] of Object.entries(categoryMap)) {
            const currentCount = finalProducts.filter(p => p.category === catName).length;
            const remaining = count - currentCount;
            for (let i = 0; i < remaining; i++) {
                const brand = brands[catName][i % brands[catName].length];
                const price = 10000 + (Math.random() * 90000);
                const originalPrice = price * (1 + (Math.random() * 0.3));
                // ✅ Use real pre-set image, NOT source.unsplash.com
                const imgUrl = getDynamicImage(catName, i);
                finalProducts.push({
                    name: `${brand} ${catName.slice(0, -1)} Pro ${i + 101}`,
                    brand,
                    category: catName,
                    price: Math.round(price),
                    originalPrice: Math.round(originalPrice),
                    discount: Math.round(((originalPrice - price) / originalPrice) * 100),
                    rating: (4.0 + Math.random() * 0.9).toFixed(1),
                    reviewCount: Math.floor(Math.random() * 10000) + 500,
                    stock: Math.floor(Math.random() * 90) + 10,
                    description: `${brand} ${catName} with cutting-edge technology and premium design. Experience superior performance, stunning display, and long-lasting battery. Engineered for professionals and everyday users alike.`,
                    specifications: JSON.stringify({ "Series": "2026 Edition", "Color": "Premium Black", "Warranty": "1 Year" }),
                    highlights: JSON.stringify(["Premium Build Quality", "Advanced Technology", "Long Battery Life"]),
                    image_url: imgUrl,
                    images: JSON.stringify([imgUrl]),
                    warranty: "1 Year Brand Warranty",
                    seller: "TechMart Official"
                });
            }
        }

        for (const p of finalProducts) {
            // Resolve image_url and images
            let imageUrl = p.image_url;
            let imagesArr = p.images;

            // If images is already a JSON string, parse it
            if (typeof imagesArr === 'string') {
                try { imagesArr = JSON.parse(imagesArr); } catch(e) { imagesArr = [imageUrl]; }
            }
            if (!Array.isArray(imagesArr) || imagesArr.length === 0) imagesArr = [imageUrl];
            if (!imageUrl) imageUrl = imagesArr[0];

            const sql = `
                INSERT INTO products (
                    category_id, name, brand, price, original_price, discount,
                    rating, review_count, stock_quantity, low_stock_threshold, description,
                    image_url, images, specifications, highlights, seller, warranty, on_sale
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            const params = [
                catIds[p.category] || catIds["Smartphones"],
                p.name, p.brand, p.price, p.originalPrice, p.discount,
                p.rating, p.reviewCount, p.stock, 10, p.description,
                imageUrl,
                JSON.stringify(imagesArr),
                typeof p.specifications === 'string' ? p.specifications : JSON.stringify(p.specifications || {}),
                typeof p.highlights === 'string' ? p.highlights : JSON.stringify(p.highlights || []),
                p.seller, p.warranty,
                p.discount > 0 ? 1 : 0
            ];
            await pool.execute(sql, params);
        }

        console.log(`✅ ${finalProducts.length} products seeded with real images!`);
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
