const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'techmart.sqlite');
const db = new sqlite3.Database(dbPath);

const categories = [
    { name: 'Smartphones', icon: 'fa-mobile-alt' },
    { name: 'Electronics', icon: 'fa-laptop' },
    { name: 'Appliances', icon: 'fa-tv' },
    { name: 'Fashion', icon: 'fa-tshirt' },
    { name: 'Home & Kitchen', icon: 'fa-utensils' },
    { name: 'Beauty & Toys', icon: 'fa-robot' }
];

const products = [
    // Mobiles
    { cid: 1, name: 'Apple iPhone 16 Pro Max', desc: '256GB, Titanium Blue. Ultimate flagship.', price: 144900, img: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5' },
    { cid: 1, name: 'Samsung Galaxy S25 Ultra', desc: '512GB, AI features, Titanium Black.', price: 129999, img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf' },
    { cid: 1, name: 'Google Pixel 9 Pro', desc: 'The most advanced AI phone from Google.', price: 109999, img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97' },
    { cid: 1, name: 'OnePlus 13 5G', desc: 'Fast and smooth performance with Hasselblad camera.', price: 64999, img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c' },
    { cid: 1, name: 'vivo T5x 5G', desc: '7200 mAh Battery, Segment biggest battery.', price: 14999, img: 'https://images.unsplash.com/photo-1580910051074-3eb694886505' },
    { cid: 1, name: 'Redmi Note 14 Pro+', desc: 'Incredible camera, Superfast charging.', price: 29999, img: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37' },
    
    // Electronics & Gadgets
    { cid: 2, name: 'boAt Airdopes True Wireless', desc: 'Min. 50% Off. Deep bass earbuds.', price: 1299, img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df' },
    { cid: 2, name: 'OnePlus Bullets Wireless Z2', desc: 'Neckband Min. 50% Off.', price: 1999, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e' },
    { cid: 2, name: 'noise Vortex Plus Smartwatch', desc: 'Just ₹2,199. Advanced calling watch.', price: 2199, img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1' },
    { cid: 2, name: 'Fire-Boltt AMOLED Smart Watch', desc: 'Smart Watches Min 40% Off.', price: 1599, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30' },
    { cid: 2, name: 'Sony WH-1000XM5 Headphones', desc: 'Industry leading noise cancellation.', price: 29990, img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b' },
    { cid: 2, name: 'Apple AirPods Max', desc: 'High-fidelity audio, noise cancellation.', price: 59900, img: 'https://images.unsplash.com/photo-1583394838336-acd977736f90' },
    
    // Appliances
    { cid: 3, name: 'Samsung 253L Double Door Fridge', desc: 'Digital Inverter, Curd Maestro.', price: 24990, img: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8' }, // Replaced ID
    { cid: 3, name: 'LG 7kg Front Load Washing Machine', desc: '6 Motion Direct Drive.', price: 28990, img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1' },
    { cid: 3, name: 'TCL 55" Mini LED Google TV', desc: 'Just ₹35,815*. HDR brightness.', price: 35815, img: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575' },
    { cid: 3, name: 'HAVELLS Desert Air Cooler', desc: 'Reliable cooling for summer.', price: 8499, img: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586' }, // Replaced ID
    { cid: 3, name: 'Sony Bravia 65" 4K Google TV', desc: 'Cinematic experience at home.', price: 89990, img: 'https://images.unsplash.com/photo-1509281373149-e957c6296406' }, // Replaced ID
    { cid: 3, name: 'Dyson V15 Detect Vacuum', desc: 'Most powerful cordless vacuum.', price: 55900, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a' },
    { cid: 3, name: 'KENT Supreme RO Purifier', desc: 'Mineral RO + UV + UF.', price: 12500, img: 'https://images.unsplash.com/photo-1547049082-1a12c3bf2366' }, // Replaced ID
    
    // Fashion
    { cid: 4, name: 'CAMPUS Edgy Sneakers', desc: 'Min. 50% Off. Lightweight.', price: 1499, img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772' },
    { cid: 4, name: 'TIMEX Analog Skeleton Watch', desc: 'Elegant design.', price: 4999, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314' },
    { cid: 4, name: 'PUMA Running Shoes', desc: 'Professional sports shoes.', price: 3499, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff' },
    { cid: 4, name: 'TITAN Gold Classic Watch', desc: 'Min. 50% Off.', price: 3499, img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3' },
    { cid: 4, name: 'Safari Suitcases Set of 3', desc: 'Suitcases Min. 70% Off.', price: 4499, img: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87' },
    { cid: 4, name: 'Men\'s Leather Wallet', desc: 'Genuine leather.', price: 499, img: 'https://images.unsplash.com/photo-1627123424574-724758594e93' },
    
    // Home & Kitchen
    { cid: 5, name: 'Pigeon Manual Chopper', desc: 'Quick vegetable chopping.', price: 199, img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d' },
    { cid: 5, name: 'Milton Thermos 1L', desc: 'Keep drinks hot or cold.', price: 699, img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8' },
    { cid: 5, name: 'Gala Spin Mop & Bucket', desc: 'Effortless floor cleaning.', price: 999, img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952' },
    { cid: 5, name: 'Prestige 3-Jar Mixer Grinder', desc: 'Powerful 750W motor.', price: 3499, img: 'https://images.unsplash.com/photo-1578643463396-0997cb5328c1' },
    { cid: 5, name: 'Wonderchef Nutri-Blend', desc: 'Smoothies in seconds.', price: 2999, img: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b' },
    
    // Beauty & Toys
    { cid: 6, name: 'WILD STONE Intense Perfume', desc: 'Long lasting masculine scent.', price: 450, img: 'https://images.unsplash.com/photo-1541643600914-78b084683601' },
    { cid: 6, name: 'HAVELLS Hair Trimmer', desc: 'Min. 50% Off.', price: 899, img: 'https://images.unsplash.com/photo-1621607512214-68297480165e' },
    { cid: 6, name: 'Philips Hair Trimmer', desc: 'Precise trimming.', price: 1299, img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033' },
    { cid: 6, name: 'DJI Mini 3 Drone', desc: 'Fly more combo.', price: 45000, img: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9' },
    { cid: 6, name: 'Monster RC Off-Road Car', desc: 'Heavy duty wheels.', price: 1299, img: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65' },
    { cid: 6, name: 'Lego Technic Bugatti', desc: 'Complex building set.', price: 8999, img: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b' }
];

db.serialize(() => {
    console.log('--- FINAL Catalog Audit & Seeding Started ---');
    
    db.run('DELETE FROM products');
    db.run('DELETE FROM categories');
    db.run('DELETE FROM sqlite_sequence WHERE name IN ("products", "categories")');

    const stmtCat = db.prepare('INSERT INTO categories (category_name) VALUES (?)');
    categories.forEach(c => stmtCat.run(c.name));
    stmtCat.finalize();

    const stmtProd = db.prepare('INSERT INTO products (category_id, name, description, price, image_url, stock_quantity) VALUES (?, ?, ?, ?, ?, ?)');
    products.forEach(p => {
        // Wrap URL for proxy with encoding
        const proxiedUrl = `/api/proxy-image?url=${encodeURIComponent(p.img + '?q=80&w=800')}`;
        stmtProd.run(p.cid, p.name, p.desc, p.price, proxiedUrl, 100);
    });
    stmtProd.finalize();

    console.log(`Successfully audited and injected ${products.length} precise Flipkart-style products.`);
    console.log('--- Catalog Seeding Complete ---');
});

db.close();
