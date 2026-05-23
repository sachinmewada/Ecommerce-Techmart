const pool = require('../config/db');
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

// 1.5 Map of specific local products to high-quality hotlink-safe images
const nameToImageMap = {
    // Mobiles - GSMArena real product photos (all verified 200 OK)
    "Apple iPhone 16 Pro Max": "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg",
    "Samsung Galaxy S25 Ultra": "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s23-ultra-5g-1.jpg",
    "OnePlus 13": "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg",
    "Google Pixel 9 Pro": "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-1.jpg",
    "Xiaomi 15 Pro": "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-pro-1.jpg",
    "Vivo X200 Pro": "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-x200-pro-1.jpg",
    "OPPO Find X8 Pro": "https://fdn2.gsmarena.com/vv/pics/oppo/oppo-find-x8-1.jpg",
    "Realme GT 7 Pro": "https://fdn2.gsmarena.com/vv/pics/realme/realme-gt7-pro-1.jpg",
    "Nothing Phone (3)": "https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone3-1.jpg",
    "Samsung Galaxy A55 5G": "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-2.jpg",
    "iQOO 13": "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-iqoo-13-1.jpg",
    "Motorola Edge 50 Ultra": "https://fdn2.gsmarena.com/vv/pics/motorola/motorola-edge-50-ultra-2.jpg",

    // Laptops
    "Apple MacBook Pro 14 M4 Pro": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600",
    "MacBook Air 15 M3": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600",
    "Dell XPS 15 (2024)": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600",
    "ASUS ROG Zephyrus G16": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600",
    "Lenovo ThinkPad X1 Carbon Gen 12": "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600",
    "HP Spectre x360 14": "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=600",
    "Lenovo IdeaPad Slim 5i": "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?q=80&w=600",

    // TVs
    "Samsung 65\" QLED 4K Smart TV": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=600",
    "LG C4 55\" OLED evo TV": "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=600",
    "Sony Bravia 7 65\" Mini LED 4K": "https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=600",
    "TCL 55\" C655 QLED 4K Google TV": "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=600",
    "Mi TV 5X 43\" 4K Android TV": "https://images.unsplash.com/photo-1461151304267-38535e780c79?q=80&w=600",

    // Headphones
    "Sony WH-1000XM5": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600",
    "Apple AirPods Max Silver": "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800",
    "Bose QuietComfort Ultra": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600",
    "Samsung Galaxy Buds3 Pro": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600",

    // Tablets
    "Apple iPad Pro 13\" M4": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600",
    "Samsung Galaxy Tab S10 Ultra": "https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=600",
    "OnePlus Pad 2": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600",

    // Cameras
    "Sony Alpha A7 IV Mirrorless Camera": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600",
    "Canon EOS R6 Mark II": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
    "GoPro HERO13 Black": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=600",

    // Gaming
    "Sony PlayStation 5 Slim": "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=600",
    "Xbox Series X": "https://images.unsplash.com/photo-1605901309584-818e25960a8f?q=80&w=600",

    // Smart Home
    "Amazon Echo Dot (5th Gen)": "https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=600",
    "Apple HomePod (2nd Gen)": "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=600"
};

// 2. Define standard categories (exactly 10)
const categories = [
    'Mobiles',        // id: 1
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
    'smartphones': 'Mobiles',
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

// Verified working Pexels & Unsplash image overrides that allow localhost hotlinking
const PHONE_IMAGES = [
    "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s23-ultra-5g-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-pro-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-x200-pro-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/oppo/oppo-find-x8-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/realme/realme-gt7-pro-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone3-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-2.jpg",
    "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-iqoo-13-1.jpg",
    "https://fdn2.gsmarena.com/vv/pics/motorola/motorola-edge-50-ultra-2.jpg"
];

const LAPTOP_IMAGES = [
    "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/238118/pexels-photo-238118.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/3785928/pexels-photo-3785928.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/3182811/pexels-photo-3182811.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=600",
    "https://images.unsplash.com/photo-1504707748692-419802cf939d?q=80&w=600",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600"
];

const APPLIANCE_IMAGES = [
    "https://images.pexels.com/photos/5824530/pexels-photo-5824530.jpeg?auto=compress&cs=tinysrgb&w=800", // Refrigerator
    "https://images.pexels.com/photos/4429141/pexels-photo-4429141.jpeg?auto=compress&cs=tinysrgb&w=800", // Washing Machine
    "https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=800", // TV
    "https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=800", // Air Cooler
    "https://images.pexels.com/photos/4107278/pexels-photo-4107278.jpeg?auto=compress&cs=tinysrgb&w=800", // Vacuum
    "https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800", // Microwave
    "https://images.pexels.com/photos/1487515/pexels-photo-1487515.jpeg?auto=compress&cs=tinysrgb&w=800", // Toaster
    "https://images.pexels.com/photos/1191090/pexels-photo-1191090.jpeg?auto=compress&cs=tinysrgb&w=800", // Kettle
    "https://images.pexels.com/photos/6996089/pexels-photo-6996089.jpeg?auto=compress&cs=tinysrgb&w=800", // Air Fryer
    "https://images.pexels.com/photos/3735196/pexels-photo-3735196.jpeg?auto=compress&cs=tinysrgb&w=800", // Blender
    "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800",   // Coffee Maker
    "https://images.pexels.com/photos/3935322/pexels-photo-3935322.jpeg?auto=compress&cs=tinysrgb&w=800"    // Freezer
];

const GAMING_IMAGES = [
    "https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=800", // PS5 Slim
    "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800",  // Xbox Series X
    "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800", // Nintendo Switch OLED
    "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800", // Gaming Mouse
    "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800",   // Gaming Keyboard
    "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800", // Gaming Headset
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600", // Gaming Chair
    "https://images.pexels.com/photos/372070/pexels-photo-372070.jpeg?auto=compress&cs=tinysrgb&w=800",   // VR Headset
    "https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800",  // Gaming Monitor
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600", // Arcade Stick
    "https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=600", // Steering Wheel
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=600"  // Gamepad
];

const CAMERA_IMAGES = [
    "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800",      // Sony Alpha Camera
    "https://images.pexels.com/photos/1203754/pexels-photo-1203754.jpeg?auto=compress&cs=tinysrgb&w=800",  // Canon EOS R6
    "https://images.pexels.com/photos/414781/pexels-photo-414781.jpeg?auto=compress&cs=tinysrgb&w=800",    // Nikon Z6
    "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=800",  // GoPro Hero 12
    "https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=800",    // DJI Pocket 3
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600", // Retro camera
    "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?q=80&w=600", // Vintage film camera
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=600", // Hands holding camera
    "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?q=80&w=600", // Camera taking photo
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600", // DSLR camera body close up
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=600", // Polaroid instant camera
    "https://images.unsplash.com/photo-1452784444945-3f422708fe5e?q=80&w=600"  // Professional camera setup
];

const HEADPHONES_IMAGES = [
    "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800", // Sony WH-1000XM5
    "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800", // Apple AirPods Max
    "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=800", // True Wireless Buds
    "https://images.pexels.com/photos/5906582/pexels-photo-5906582.jpeg?auto=compress&cs=tinysrgb&w=800"  // Sport Earbuds
];

const SMART_HOME_IMAGES = [
    "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=600", // Smart speaker
    "https://images.unsplash.com/photo-1507646227500-4d389b0012be?q=80&w=600", // Voice assistant
    "https://images.unsplash.com/photo-1543722530-d2c3201371e7?q=80&w=600", // Smart thermostat
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600", // Smart light bulb
    "https://images.unsplash.com/photo-1563206767-5b18f218e8de?q=80&w=600", // Smart lock
    "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=600", // Smart plug
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600", // Smart home lights
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600", // Smart display
    "https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=600", // Smart remote
    "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=600", // Smart doorbell
    "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=600", // Robotic vacuum
    "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=600"  // Smart weather station
];

const BEAUTY_TOYS_IMAGES = [
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600",
    "https://images.unsplash.com/photo-1582562124811-c09040d0a901?q=80&w=600",
    "https://images.unsplash.com/photo-1515688594390-b649af70d282?q=80&w=600",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
    "https://images.unsplash.com/photo-1566491881712-36c8128e727f?q=80&w=600"
];

const FASHION_IMAGES = [
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600"
];

const HOME_KITCHEN_IMAGES = [
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=600",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600"
];

// Helper to clean external brand CDNs that block hotlinking
function cleanImageURL(p, index) {
    const url = p.image_url || p.image || '';
    const isPublic = url.includes('dummyjson.com') || url.includes('pexels.com') || url.includes('unsplash.com') || url.includes('gsmarena.com') || url.includes('apple.com') || url.includes('samsung.com') || url.includes('sony.co') || url.includes('lg.com') || url.includes('xbox.com') || url.includes('playstation.com') || url.includes('static.pub') || url.includes('hp.com') || url.includes('asus.com') || url.includes('dell.com');
    if (!isPublic && url) {
        // Replace with working hotlinkable images based on category
        const cat = p.category;
        if (cat === 'Mobiles' || cat === 'Smartphones') {
            return PHONE_IMAGES[index % PHONE_IMAGES.length];
        } else if (cat === 'Laptops') {
            return LAPTOP_IMAGES[index % LAPTOP_IMAGES.length];
        } else if (cat === 'Appliances') {
            return APPLIANCE_IMAGES[index % APPLIANCE_IMAGES.length];
        } else if (cat === 'Gaming') {
            return GAMING_IMAGES[index % GAMING_IMAGES.length];
        } else if (cat === 'Cameras') {
            return CAMERA_IMAGES[index % CAMERA_IMAGES.length];
        } else if (cat === 'Electronics') {
            return HEADPHONES_IMAGES[index % HEADPHONES_IMAGES.length];
        } else if (cat === 'Smart Home') {
            return SMART_HOME_IMAGES[index % SMART_HOME_IMAGES.length];
        } else if (cat === 'Beauty & Toys') {
            return BEAUTY_TOYS_IMAGES[index % BEAUTY_TOYS_IMAGES.length];
        } else if (cat === 'Fashion') {
            return FASHION_IMAGES[index % FASHION_IMAGES.length];
        } else if (cat === 'Home & Kitchen') {
            return HOME_KITCHEN_IMAGES[index % HOME_KITCHEN_IMAGES.length];
        } else {
            return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600";
        }
    }
    return url;
}

async function seed() {
    console.log('🚀 Starting Comprehensive Product Seeding: Exactly 12 Products Per Category...');
    
    let allProducts = [];

    // --- STEP A: Fetch from DummyJSON API ---
    for (const [djCat, dbCatName] of Object.entries(dummyJSONCategories)) {
        try {
            console.log(`Fetching category '${djCat}' from DummyJSON...`);
            const data = await fetchURL(`https://dummyjson.com/products/category/${djCat}`);
            if (data && data.products) {
                data.products.forEach((p, idx) => {
                    const priceINR = Math.round(p.price * 83);
                    const discountPercentage = Math.round(p.discountPercentage || 15);
                    const originalPriceINR = Math.round(priceINR / (1 - discountPercentage / 100));

                    const specs = {
                        "Brand": p.brand || "Generic",
                        "Model": p.title,
                        "Weight": p.weight ? `${p.weight}g` : "N/A",
                        "Dimensions": p.dimensions ? `${p.dimensions.width} x ${p.dimensions.height} x ${p.dimensions.depth} cm` : "N/A",
                        "Warranty": p.warrantyInformation || "1 Year Brand Warranty",
                        "Availability": p.availabilityStatus || "In Stock"
                    };

                    allProducts.push({
                        name: p.title,
                        brand: p.brand || 'Generic',
                        category: dbCatName,
                        isLocal: false,
                        price: priceINR,
                        originalPrice: originalPriceINR,
                        discount: discountPercentage,
                        rating: p.rating || 4.2,
                        reviewCount: p.reviews ? p.reviews.length * 12 + Math.floor(Math.random() * 50) : Math.floor(Math.random() * 300) + 100,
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
            }
        } catch (err) {
            console.error(`✗ Failed to fetch '${djCat}' from DummyJSON:`, err.message);
        }
    }

    // --- STEP B: Load local products from products-seed.js ---
    try {
        const localProducts = require('../data/products-seed');
        localProducts.forEach((p, idx) => {
            let dbCatName = p.category;
            if (p.category === 'TVs') dbCatName = 'Appliances';
            else if (p.category === 'Headphones') dbCatName = 'Electronics';
            else if (p.category === 'Tablets') dbCatName = 'Electronics';
            else if (p.category === 'Smartphones') dbCatName = 'Mobiles';

            let imagesArr = p.images;
            if (typeof imagesArr === 'string') {
                try { imagesArr = JSON.parse(imagesArr); } catch(e) { imagesArr = [p.image_url]; }
            }
            if (!Array.isArray(imagesArr)) imagesArr = [p.image_url];

            // Specific local overrides to ensure completely correct brand product images
            let imageUrl = p.image_url || p.image;
            if (nameToImageMap[p.name]) {
                imageUrl = nameToImageMap[p.name];
                imagesArr = [imageUrl];
            }

            allProducts.push({
                name: p.name,
                brand: p.brand,
                category: dbCatName,
                isLocal: true,
                price: p.price,
                originalPrice: p.originalPrice || Math.round(p.price * 1.25),
                discount: p.discount || 20,
                rating: p.rating || 4.5,
                reviewCount: p.reviewCount || Math.floor(Math.random() * 5000) + 500,
                stock: p.stock || 45,
                description: p.description,
                image_url: imageUrl,
                images: JSON.stringify(imagesArr),
                specifications: typeof p.specifications === 'string' ? p.specifications : JSON.stringify(p.specifications || {}),
                highlights: typeof p.highlights === 'string' ? p.highlights : JSON.stringify(p.highlights || []),
                seller: p.seller || 'TechMart Official',
                warranty: p.warranty || '1 Year Brand Warranty'
            });
        });
    } catch (e) {
        console.warn('Could not load products-seed.js, using API products only.');
    }

    // --- STEP C: Clean CDN image URLs to avoid hotlinking protection blocks ---
    allProducts.forEach((p, idx) => {
        const cleanUrl = cleanImageURL(p, idx);
        
        const proxyUrl = (url) => {
            if (!url) return '';
            if (url.startsWith('/api/proxy-image')) return url;
            return `/api/proxy-image?url=${encodeURIComponent(url)}`;
        };

        p.image_url = proxyUrl(cleanUrl);
        
        let imgs = [];
        try { imgs = JSON.parse(p.images); } catch(e) {}
        if (!Array.isArray(imgs) || imgs.length === 0) imgs = [cleanUrl];
        
        const cleanImgs = imgs.map((url, i) => {
            const hasProtocol = typeof url === 'string' && url.startsWith('http');
            const targetUrl = hasProtocol ? url : cleanUrl;
            return proxyUrl(targetUrl);
        });
        p.images = JSON.stringify(cleanImgs);
    });

    // Remove duplicates by name
    const seen = new Set();
    allProducts = allProducts.filter(p => {
        const key = p.name.toLowerCase().trim();
        const isDuplicate = seen.has(key);
        seen.add(key);
        return !isDuplicate;
    });

    // --- STEP D: Ensure EXACTLY 12-13 products in each category ---
    const finalProductSet = [];

    // Define custom hand-crafted products to guarantee exactly 12 products per category
    // if there are not enough items fetched.
    for (const catName of categories) {
        let catProducts = allProducts.filter(p => p.category === catName);
        
        // Prioritize local products (premium brand items)
        catProducts.sort((a, b) => {
            if (a.isLocal && !b.isLocal) return -1;
            if (!a.isLocal && b.isLocal) return 1;
            return 0;
        });

        console.log(`Initial count for '${catName}': ${catProducts.length} (Local: ${catProducts.filter(x => x.isLocal).length})`);
        
        // If we have fewer than 12 products, generate high-quality realistic electronics/fashion items
        if (catProducts.length < 12) {
            const needed = 12 - catProducts.length;
            console.log(`Generating ${needed} filler products for '${catName}'...`);
            
            for (let i = 0; i < needed; i++) {
                let name = '';
                let brand = '';
                let price = 5000;
                let imageUrl = '';
                let desc = '';
                let specs = {};

                // Tailor the generated products by category
                if (catName === 'Mobiles') {
                    brand = ['Realme', 'Xiaomi', 'Motorola', 'OnePlus'][i % 4];
                    name = `${brand} Neo Connect ${i + 1}`;
                    price = 12000 + i * 2000;
                    imageUrl = PHONE_IMAGES[i % PHONE_IMAGES.length];
                    desc = `Experience stunning visuals and smooth multitasking with the ${name}, featuring high-performance processor, long-lasting battery, and crystal-clear camera.`;
                    specs = { "Brand": brand, "Model": name, "Processor": "Octa-Core Speedster", "RAM": "8 GB", "Storage": "128 GB", "Battery": "5000 mAh" };
                } else if (catName === 'Laptops') {
                    brand = ['ASUS', 'HP', 'Lenovo', 'Acer'][i % 4];
                    name = `${brand} ZenBook Slim Book ${i + 1}`;
                    price = 45000 + i * 5000;
                    imageUrl = LAPTOP_IMAGES[i % LAPTOP_IMAGES.length];
                    desc = `Supercharge your productivity with the ${name}. Elegant metal chassis, ultra-fast SSD, vibrant display, and comfortable keyboard designed for daily work.`;
                    specs = { "Brand": brand, "Model": name, "Processor": "Intel Core i5", "RAM": "16 GB", "Storage": "512 GB SSD", "Weight": "1.4 kg" };
                } else if (catName === 'Appliances') {
                    brand = ['Samsung', 'LG', 'Whirlpool'][i % 3];
                    name = `${brand} Premium Home appliance Model ${i + 101}`;
                    price = 15000 + i * 4000;
                    imageUrl = APPLIANCE_IMAGES[i % APPLIANCE_IMAGES.length];
                    desc = `A highly efficient and reliable smart home appliance built for modern households. Low energy consumption and premium durable build.`;
                    specs = { "Brand": brand, "Model": name, "Energy Rating": "5 Star", "Warranty": "2 Year Warranty" };
                } else if (catName === 'Gaming') {
                    brand = ['Sony', 'Nintendo', 'Logitech', 'Razer'][i % 4];
                    name = `${brand} Pro Gaming Gear v${i + 1}`;
                    price = 3500 + i * 2500;
                    imageUrl = GAMING_IMAGES[i % GAMING_IMAGES.length];
                    desc = `Elevate your gameplay with the ${name}, featuring ultra-low latency response, ergonomic design, customizable controls, and immersive experience.`;
                    specs = { "Brand": brand, "Model": name, "Connectivity": "Wireless Lightspeed", "Sensor": "25K Optical Sensor" };
                } else if (catName === 'Cameras') {
                    brand = ['Canon', 'Nikon', 'Sony', 'Fujifilm'][i % 4];
                    name = `${brand} DSLR Prime Camera ${i + 1}`;
                    price = 55000 + i * 15000;
                    imageUrl = CAMERA_IMAGES[i % CAMERA_IMAGES.length];
                    desc = `Capture professional-grade photos and cinematic 4K videos with the ${name}, featuring high-resolution image sensor, fast autofocus, and steady image stabilization.`;
                    specs = { "Brand": brand, "Model": name, "Resolution": "24.2 MP", "Video": "4K 60fps", "Sensor Type": "APS-C CMOS" };
                } else if (catName === 'Smart Home') {
                    brand = ['Amazon', 'Google', 'TP-Link'][i % 3];
                    name = `${brand} Smart Hub Connector ${i + 1}`;
                    price = 2499 + i * 1000;
                    imageUrl = SMART_HOME_IMAGES[i % SMART_HOME_IMAGES.length];
                    desc = `Control all your home automation devices seamlessly. Set custom triggers, schedules, and monitor your home using smart assistants.`;
                    specs = { "Brand": brand, "Model": name, "Protocol": "Wi-Fi + Matter", "App Support": "Alexa, Google Home" };
                } else {
                    brand = 'Generic';
                    name = `Premium ${catName} Product ${i + 1}`;
                    price = 1000 + i * 500;
                    if (catName === 'Beauty & Toys') imageUrl = BEAUTY_TOYS_IMAGES[i % BEAUTY_TOYS_IMAGES.length];
                    else if (catName === 'Fashion') imageUrl = FASHION_IMAGES[i % FASHION_IMAGES.length];
                    else if (catName === 'Home & Kitchen') imageUrl = HOME_KITCHEN_IMAGES[i % HOME_KITCHEN_IMAGES.length];
                    else imageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600";
                    desc = `Premium quality ${catName} item designed to offer maximum value and reliability. Features durable material and modern aesthetics.`;
                    specs = { "Brand": brand, "Model": name, "Color": "Neutral Gray" };
                }

                catProducts.push({
                    name,
                    brand,
                    category: catName,
                    price,
                    originalPrice: Math.round(price * 1.3),
                    discount: 23,
                    rating: parseFloat((4.0 + Math.random() * 0.9).toFixed(1)),
                    reviewCount: Math.floor(Math.random() * 1200) + 100,
                    stock: 40,
                    description: desc,
                    image_url: imageUrl,
                    images: JSON.stringify([imageUrl]),
                    specifications: JSON.stringify(specs),
                    highlights: JSON.stringify(["Premium quality build", "Ergonomic & durable", "1 Year Brand Warranty"]),
                    seller: 'TechMart Direct',
                    warranty: '1 Year Brand Warranty'
                });
            }
        }
        
        // Slice/Limit to exactly 12 products per category
        catProducts = catProducts.slice(0, 12);
        console.log(`✓ Final count for '${catName}': ${catProducts.length} products`);
        
        // Add to final set
        finalProductSet.push(...catProducts);
    }

    console.log(`Total products to be inserted: ${finalProductSet.length}`);

    // --- STEP E: Insert into database ---
    try {
        console.log('Clearing old product/category database tables...');
        await pool.execute('DELETE FROM products');
        await pool.execute('DELETE FROM categories');
        try {
            await pool.execute('DELETE FROM sqlite_sequence WHERE name IN ("products", "categories")');
        } catch (e) {
            console.log('Note: sqlite_sequence reset skipped.');
        }

        console.log('Inserting standard categories...');
        const catIds = {};
        for (const catName of categories) {
            const [res] = await pool.execute('INSERT INTO categories (category_name) VALUES (?)', [catName]);
            catIds[catName] = res.insertId;
        }

        console.log('Inserting products into database...');
        let insertedCount = 0;
        for (const p of finalProductSet) {
            const categoryId = catIds[p.category];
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
                p.price
            ];
            await pool.execute(sql, params);
            insertedCount++;
        }

        console.log(`🎉 Successfully seeded ${insertedCount} products in the database!`);

        // --- STEP F: Write to products.json fallback ---
        console.log('Writing product data to data/products.json fallback...');
        const productsJsonPath = path.join(__dirname, '../data/products.json');
        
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
