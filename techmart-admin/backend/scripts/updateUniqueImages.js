const pool = require('../config/db');

// 50 Unique, High-Quality Tech Images from Unsplash
const uniqueImages = [
    "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop", // iPhone 16 Pro Max
    "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&h=500&fit=crop", // Galaxy S25 Ultra
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop", // OnePlus 13
    "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&h=500&fit=crop", // Pixel 9 Pro
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop", // MacBook Pro
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop", // Dell XPS
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop", // Samsung TV
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop", // Sony Alpha
    "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=500&h=500&fit=crop", // Xiaomi
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop", // Vivo
    "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&h=500&fit=crop", // OPPO
    "https://images.unsplash.com/photo-1592890288564-76628a30a657?w=500&h=500&fit=crop", // Realme
    "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop", // Nothing
    "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=500&h=500&fit=crop", // Motorola
    "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&h=500&fit=crop", // Xiaomi 2
    "https://images.unsplash.com/photo-1551817958-11e0f7060b2b?w=500&h=500&fit=crop", // Vivo 2
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop", // Lenovo Laptop
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=500&fit=crop", // ASUS Laptop
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&h=500&fit=crop", // Acer Laptop
    "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop", // HP Laptop
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop", // Samsung Laptop
    "https://images.unsplash.com/photo-1515248137935-4c3c72a2c2aa?w=500&h=500&fit=crop", // Lenovo Laptop 2
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop", // ASUS Laptop 2
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&h=500&fit=crop", // Acer Laptop 2
    "https://images.unsplash.com/photo-1552533231-622ab3322ad1?w=500&h=500&fit=crop", // LG TV
    "https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=500&h=500&fit=crop", // Sony TV
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&h=500&fit=crop", // OnePlus TV
    "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500&h=500&fit=crop", // TCL TV
    "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=500&h=500&fit=crop", // Vu TV
    "https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=500&h=500&fit=crop", // Hisense TV
    "https://images.unsplash.com/photo-1611385783233-bc2e606b5235?w=500&h=500&fit=crop", // LG TV 2
    "https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=500&h=500&fit=crop", // Canon Camera
    "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?w=500&h=500&fit=crop", // Nikon Camera
    "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=500&h=500&fit=crop", // Fujifilm Camera
    "https://images.unsplash.com/photo-1524334228333-0f6db392f8a1?w=500&h=500&fit=crop", // GoPro
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop", // Samsung Tablet
    "https://images.unsplash.com/photo-1585517586972-eac2014766e4?w=500&h=500&fit=crop", // OnePlus Tablet
    "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop", // Xiaomi Tablet
    "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=500&h=500&fit=crop", // Apple Tablet
    "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=500&h=500&fit=crop", // Samsung Tablet 2
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop", // Apple Headphone
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop", // Bose Headphone
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop", // Samsung Headphone
    "https://images.unsplash.com/photo-1504274066654-52ff1751269a?w=500&h=500&fit=crop", // Jabra Headphone
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop", // Apple Headphone 2
    "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=500&h=500&fit=crop", // Amazon Smart Home
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=500&h=500&fit=crop", // Google Smart Home
    "https://images.unsplash.com/photo-1545239351-ef35f43d514b?w=500&h=500&fit=crop", // Apple Smart Home
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop", // Sony Gaming
    "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=500&h=500&fit=crop"  // Microsoft Gaming
];

async function updateUniqueImages() {
    try {
        console.log('Fetching products...');
        const [products] = await pool.execute('SELECT product_id FROM products ORDER BY product_id ASC');
        
        console.log(`Updating ${products.length} products with unique images...`);

        for (let i = 0; i < products.length; i++) {
            const imgUrl = uniqueImages[i % uniqueImages.length];
            await pool.execute(
                'UPDATE products SET image_url = ? WHERE product_id = ?',
                [imgUrl, products[i].product_id]
            );
        }

        console.log('Successfully applied 50 unique high-quality images.');
        process.exit(0);
    } catch (err) {
        console.error('Error updating images:', err);
        process.exit(1);
    }
}

updateUniqueImages();
