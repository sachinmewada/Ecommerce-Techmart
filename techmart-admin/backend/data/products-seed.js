// TECHMART - FIXED PRODUCT SEED DATA (Real Product Images)
const productsSeed = [
  // SMARTPHONES
  {
    name: "Apple iPhone 16 Pro Max",
    brand: "Apple", category: "Smartphones",
    price: 159900, originalPrice: 179900, discount: 11,
    rating: 4.8, reviewCount: 45203, stock: 50,
    description: "Apple iPhone 16 Pro Max with A18 Pro chip, 6.9-inch Super Retina XDR display, 48MP Fusion camera with 5x optical zoom, titanium design, and up to 33 hours battery life.",
    specifications: JSON.stringify({ "Processor": "Apple A18 Pro", "RAM": "8 GB", "Storage": "256 GB", "Display": "6.9-inch Super Retina XDR OLED", "Camera": "48MP + 48MP + 12MP", "Battery": "4685 mAh", "OS": "iOS 18" }),
    highlights: JSON.stringify(["A18 Pro chip with 6-core GPU", "6.9-inch Super Retina XDR", "48MP Fusion | 48MP Ultra Wide | 12MP 5x Tele", "Up to 33 hours video playback"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg","https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-2.jpg","https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-3.jpg"]),
    seller: "Apple India Official", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung", category: "Smartphones",
    price: 134999, originalPrice: 149999, discount: 10,
    rating: 4.7, reviewCount: 12892, stock: 35,
    description: "Samsung Galaxy S25 Ultra with Snapdragon 8 Elite, 200MP Quad Tele Camera, 6.9-inch Dynamic AMOLED 2X, integrated S Pen, and 7 years of OS updates.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8 Elite", "RAM": "12 GB", "Storage": "256 GB", "Display": "6.9-inch Dynamic AMOLED 2X", "Camera": "200MP + 50MP + 12MP + 10MP", "Battery": "5000 mAh", "OS": "Android 15" }),
    highlights: JSON.stringify(["Snapdragon 8 Elite for Galaxy", "Integrated S Pen for precision", "200MP Main Camera", "7 Years OS Updates"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-1.jpg","https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-2.jpg"]),
    seller: "Samsung India Official", warranty: "1 Year Brand Warranty"
  },
  {
    name: "OnePlus 13",
    brand: "OnePlus", category: "Smartphones",
    price: 69999, originalPrice: 74999, discount: 6,
    rating: 4.6, reviewCount: 8500, stock: 60,
    description: "OnePlus 13 with Snapdragon 8 Elite, 6000mAh battery, Hasselblad triple camera, 2K BOE X2 display, and 100W SuperVOOC charging. IP69 rated.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8 Elite", "RAM": "12 GB", "Storage": "256 GB", "Camera": "50MP + 50MP + 50MP Hasselblad", "Battery": "6000 mAh", "Charging": "100W SuperVOOC" }),
    highlights: JSON.stringify(["100W SuperVOOC Charging", "6000mAh Battery", "Hasselblad Triple Camera", "IP69 Rating"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg","https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-2.jpg"]),
    seller: "OnePlus India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Google Pixel 9 Pro",
    brand: "Google", category: "Smartphones",
    price: 109999, originalPrice: 119999, discount: 8,
    rating: 4.7, reviewCount: 5400, stock: 25,
    description: "Google Pixel 9 Pro with Tensor G4 chip, Super Actua display, 50MP Pro camera system, Magic Eraser, and 7 years of OS and security updates.",
    specifications: JSON.stringify({ "Processor": "Google Tensor G4", "RAM": "16 GB", "Display": "6.3-inch Super Actua", "Camera": "50MP + 48MP + 48MP", "Battery": "4700 mAh", "OS": "Android 15" }),
    highlights: JSON.stringify(["Google Gemini AI Built-in", "7 Years of OS Updates", "Pro Camera with Magic Eraser", "Temperature Sensor"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-1.jpg","https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-2.jpg"]),
    seller: "Google India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Xiaomi 15 Pro",
    brand: "Xiaomi", category: "Smartphones",
    price: 89999, originalPrice: 99999, discount: 10,
    rating: 4.5, reviewCount: 6200, stock: 45,
    description: "Xiaomi 15 Pro with Snapdragon 8 Elite, Leica Summilux camera system, 6.73-inch 2K AMOLED, 6100mAh battery, and 90W HyperCharge. IP68 rated.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8 Elite", "RAM": "12 GB", "Camera": "50MP Leica + 50MP + 50MP", "Battery": "6100 mAh", "Charging": "90W HyperCharge" }),
    highlights: JSON.stringify(["Leica Summilux Camera System", "6100mAh with 90W Fast Charge", "Snapdragon 8 Elite", "IP68 Water Resistant"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-pro-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-pro-1.jpg","https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-pro-2.jpg"]),
    seller: "Xiaomi India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Vivo X200 Pro",
    brand: "Vivo", category: "Smartphones",
    price: 94999, originalPrice: 104999, discount: 9,
    rating: 4.5, reviewCount: 3100, stock: 30,
    description: "Vivo X200 Pro with Dimensity 9400, 200MP ZEISS Periscope camera, 6.78-inch LTPO AMOLED, 6000mAh battery, and 90W FlashCharge. IP69 rated.",
    specifications: JSON.stringify({ "Processor": "Dimensity 9400", "RAM": "16 GB", "Camera": "200MP ZEISS + 50MP + 50MP", "Battery": "6000 mAh", "Charging": "90W FlashCharge" }),
    highlights: JSON.stringify(["200MP ZEISS Periscope Camera", "Dimensity 9400 Chipset", "6000mAh + 90W Charging", "IP69 Rating"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-x200-pro-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/vivo/vivo-x200-pro-1.jpg","https://fdn2.gsmarena.com/vv/pics/vivo/vivo-x200-pro-2.jpg"]),
    seller: "Vivo India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "OPPO Find X8 Pro",
    brand: "OPPO", category: "Smartphones",
    price: 84999, originalPrice: 94999, discount: 10,
    rating: 4.4, reviewCount: 2800, stock: 28,
    description: "OPPO Find X8 Pro with Dimensity 9400, Hasselblad triple periscope camera, 6.78-inch 2K AMOLED, 5910mAh battery, 80W SUPERVOOC. IP69 certified.",
    specifications: JSON.stringify({ "Processor": "Dimensity 9400", "RAM": "12 GB", "Camera": "50MP Hasselblad + 50MP + 50MP", "Battery": "5910 mAh", "Charging": "80W SUPERVOOC" }),
    highlights: JSON.stringify(["Hasselblad Triple Periscope Camera", "2K AMOLED Display", "80W SUPERVOOC Charging", "IP69 Rating"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/oppo/oppo-find-x8-pro-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/oppo/oppo-find-x8-pro-1.jpg","https://fdn2.gsmarena.com/vv/pics/oppo/oppo-find-x8-pro-2.jpg"]),
    seller: "OPPO India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Realme GT 7 Pro",
    brand: "Realme", category: "Smartphones",
    price: 59999, originalPrice: 67999, discount: 12,
    rating: 4.3, reviewCount: 4200, stock: 55,
    description: "Realme GT 7 Pro with Snapdragon 8 Elite, 6500mAh silicon-carbon battery, 120W UltraDart charging, 6.78-inch 2K AMOLED 120Hz, and IP69 rating.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8 Elite", "RAM": "12 GB", "Camera": "50MP Sony LYT-818 + 50MP + 8MP", "Battery": "6500 mAh", "Charging": "120W UltraDart" }),
    highlights: JSON.stringify(["Snapdragon 8 Elite", "120W UltraDart Charging", "6500mAh Silicon-Carbon Battery", "IP69 Rating"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/realme/realme-gt7-pro-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/realme/realme-gt7-pro-1.jpg","https://fdn2.gsmarena.com/vv/pics/realme/realme-gt7-pro-2.jpg"]),
    seller: "Realme India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Nothing Phone (3)",
    brand: "Nothing", category: "Smartphones",
    price: 49999, originalPrice: 54999, discount: 9,
    rating: 4.4, reviewCount: 3500, stock: 40,
    description: "Nothing Phone (3) with Snapdragon 8s Elite, iconic Glyph Interface 3.0, 6.67-inch AMOLED, 50MP camera, 5000mAh battery, and unique transparent design.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8s Elite", "RAM": "12 GB", "Camera": "50MP + 50MP + 8MP", "Battery": "5000 mAh", "Special": "Glyph Interface 3.0" }),
    highlights: JSON.stringify(["Iconic Glyph Interface 3.0", "Snapdragon 8s Elite", "Unique Transparent Design", "65W Fast Charging"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone3-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone3-1.jpg","https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone3-2.jpg"]),
    seller: "Nothing India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung", category: "Smartphones",
    price: 34999, originalPrice: 38999, discount: 10,
    rating: 4.3, reviewCount: 9800, stock: 80,
    description: "Samsung Galaxy A55 5G with Exynos 1480, 6.6-inch Super AMOLED 120Hz, 50MP OIS camera, 5000mAh battery, and IP67 water resistance. 4 years OS updates.",
    specifications: JSON.stringify({ "Processor": "Exynos 1480", "RAM": "8 GB", "Camera": "50MP OIS + 12MP + 5MP", "Battery": "5000 mAh", "Display": "6.6-inch Super AMOLED 120Hz" }),
    highlights: JSON.stringify(["50MP OIS Camera", "IP67 Water Resistant", "4 Years OS Updates", "120Hz Super AMOLED"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-5g-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-5g-1.jpg","https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-5g-2.jpg"]),
    seller: "Samsung India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "iQOO 13",
    brand: "iQOO", category: "Smartphones",
    price: 54999, originalPrice: 59999, discount: 8,
    rating: 4.5, reviewCount: 4100, stock: 50,
    description: "iQOO 13 gaming smartphone with Snapdragon 8 Elite, 6.82-inch 2K 144Hz AMOLED, 6150mAh battery, 120W FlashCharge, and Monster Touch 2.0.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8 Elite", "RAM": "12 GB", "Camera": "50MP + 50MP + 50MP", "Battery": "6150 mAh", "Charging": "120W FlashCharge" }),
    highlights: JSON.stringify(["Snapdragon 8 Elite Gaming Beast", "144Hz 2K AMOLED Display", "120W FlashCharge", "Monster Touch 2.0"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-iqoo-13-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/vivo/vivo-iqoo-13-1.jpg","https://fdn2.gsmarena.com/vv/pics/vivo/vivo-iqoo-13-2.jpg"]),
    seller: "iQOO India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Motorola Edge 50 Ultra",
    brand: "Motorola", category: "Smartphones",
    price: 59999, originalPrice: 64999, discount: 8,
    rating: 4.3, reviewCount: 2900, stock: 35,
    description: "Motorola Edge 50 Ultra with Snapdragon 8s Gen 3, 6.67-inch pOLED 165Hz, 50MP OIS camera, 125W TurboPower charging, vegan leather back, and IP68 rating.",
    specifications: JSON.stringify({ "Processor": "Snapdragon 8s Gen 3", "RAM": "12 GB", "Camera": "50MP OIS + 50MP + 64MP Periscope", "Battery": "4500 mAh", "Charging": "125W TurboPower" }),
    highlights: JSON.stringify(["125W TurboPower Charging", "165Hz pOLED Display", "Periscope Telephoto Camera", "IP68 Rating"]),
    image_url: "https://fdn2.gsmarena.com/vv/pics/motorola/motorola-edge-50-ultra-1.jpg",
    images: JSON.stringify(["https://fdn2.gsmarena.com/vv/pics/motorola/motorola-edge-50-ultra-1.jpg","https://fdn2.gsmarena.com/vv/pics/motorola/motorola-edge-50-ultra-2.jpg"]),
    seller: "Motorola India", warranty: "1 Year Brand Warranty"
  },

  // LAPTOPS
  {
    name: "Apple MacBook Pro 14 M4 Pro",
    brand: "Apple", category: "Laptops",
    price: 189900, originalPrice: 199900, discount: 5,
    rating: 4.9, reviewCount: 3200, stock: 20,
    description: "MacBook Pro 14 with M4 Pro chip, Liquid Retina XDR display, up to 24 hours battery. 12-core CPU, 20-core GPU. Perfect for creative professionals.",
    specifications: JSON.stringify({ "Processor": "Apple M4 Pro", "RAM": "24 GB", "Storage": "512 GB SSD", "Display": "14.2-inch Liquid Retina XDR", "Battery": "72.4 Wh" }),
    highlights: JSON.stringify(["Powerful M4 Pro Chip", "Liquid Retina XDR Display", "Up to 24hr Battery", "120Hz ProMotion"]),
    image_url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90",
    images: JSON.stringify(["https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90","https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-gallery1-202410?wid=904&hei=840&fmt=jpeg&qlt=90"]),
    seller: "Apple India Official", warranty: "1 Year Brand Warranty"
  },
  {
    name: "MacBook Air 15 M3",
    brand: "Apple", category: "Laptops",
    price: 134900, originalPrice: 149900, discount: 10,
    rating: 4.8, reviewCount: 2800, stock: 30,
    description: "MacBook Air 15 with M3 chip, 15.3-inch Liquid Retina display, up to 18 hours battery, fanless silent design, 1080p FaceTime camera.",
    specifications: JSON.stringify({ "Processor": "Apple M3", "RAM": "16 GB", "Storage": "512 GB SSD", "Display": "15.3-inch Liquid Retina", "Weight": "1.51 kg" }),
    highlights: JSON.stringify(["M3 Chip - Superfast & Efficient", "15.3-inch Liquid Retina Display", "Up to 18hr Battery", "Fanless Silent Design"]),
    image_url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20230606?wid=904&hei=840&fmt=jpeg&qlt=90",
    images: JSON.stringify(["https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20230606?wid=904&hei=840&fmt=jpeg&qlt=90","https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-gallery1-20230606?wid=904&hei=840&fmt=jpeg&qlt=90"]),
    seller: "Apple India Official", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Dell XPS 15 (2024)",
    brand: "Dell", category: "Laptops",
    price: 149990, originalPrice: 169990, discount: 12,
    rating: 4.5, reviewCount: 2100, stock: 15,
    description: "Dell XPS 15 with 15.6-inch 4K OLED touch InfinityEdge display, Intel Core i9, NVIDIA RTX 4060, 32GB RAM. Premium CNC aluminum chassis.",
    specifications: JSON.stringify({ "Processor": "Intel Core i9 13th Gen", "RAM": "32 GB", "GPU": "NVIDIA RTX 4060", "Display": "15.6-inch 4K OLED Touch", "Storage": "1 TB NVMe SSD" }),
    highlights: JSON.stringify(["4K OLED InfinityEdge Touch Display", "NVIDIA RTX 4060 Graphics", "Core i9 Processor", "Premium Aluminum Build"]),
    image_url: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/black/notebook-xps-15-9530-t-black-gallery-4.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=402&qlt=100,1&resMode=sharp2&size=402,402",
    images: JSON.stringify(["https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/black/notebook-xps-15-9530-t-black-gallery-4.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=402&qlt=100,1&resMode=sharp2&size=402,402"]),
    seller: "Dell India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "ASUS ROG Zephyrus G16",
    brand: "ASUS", category: "Laptops",
    price: 179990, originalPrice: 199990, discount: 10,
    rating: 4.7, reviewCount: 1500, stock: 12,
    description: "ASUS ROG Zephyrus G16 gaming laptop with AMD Ryzen 9, NVIDIA RTX 4090, 16-inch QHD+ 240Hz display, ultra-slim 1.85 kg design.",
    specifications: JSON.stringify({ "Processor": "AMD Ryzen 9 8945HS", "RAM": "32 GB DDR5", "GPU": "NVIDIA RTX 4090", "Display": "16-inch QHD+ 240Hz", "Storage": "2 TB NVMe SSD" }),
    highlights: JSON.stringify(["RTX 4090 Laptop GPU", "240Hz QHD+ Display", "AMD Ryzen 9 HS", "Ultra-Slim 1.85 kg Gaming"]),
    image_url: "https://dlcdnwebimgs.asus.com/gain/60fcb9b1-6d52-490f-a9ac-8f4c7edcb2ab/w1000/h732",
    images: JSON.stringify(["https://dlcdnwebimgs.asus.com/gain/60fcb9b1-6d52-490f-a9ac-8f4c7edcb2ab/w1000/h732","https://dlcdnwebimgs.asus.com/gain/6d9dedb3-e66e-4e02-b8c9-86aa3c4a0c37/w1000/h732"]),
    seller: "ASUS India", warranty: "2 Year Brand Warranty"
  },
  {
    name: "Lenovo ThinkPad X1 Carbon Gen 12",
    brand: "Lenovo", category: "Laptops",
    price: 139990, originalPrice: 159990, discount: 12,
    rating: 4.6, reviewCount: 1800, stock: 18,
    description: "Lenovo ThinkPad X1 Carbon Gen 12 with Intel Core Ultra 7, 14-inch 2.8K OLED, ultra-light 1.12 kg. MIL-SPEC tested for durability. Best business laptop.",
    specifications: JSON.stringify({ "Processor": "Intel Core Ultra 7 165U", "RAM": "32 GB", "Storage": "1 TB SSD", "Display": "14-inch 2.8K OLED", "Weight": "1.12 kg" }),
    highlights: JSON.stringify(["Ultra-Light 1.12 kg Build", "2.8K OLED Display", "MIL-SPEC Tested Durability", "Intel Core Ultra 7"]),
    image_url: "https://p1-ofp.static.pub/fes/cms/2024/01/09/1apqy0gg6agq9bm1cqq7qxlh6pj4t2823703.png",
    images: JSON.stringify(["https://p1-ofp.static.pub/fes/cms/2024/01/09/1apqy0gg6agq9bm1cqq7qxlh6pj4t2823703.png","https://p2-ofp.static.pub/fes/cms/2024/01/09/t2r8xn47e7s2jgv63mao0i9f23ywup643759.png"]),
    seller: "Lenovo India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "HP Spectre x360 14",
    brand: "HP", category: "Laptops",
    price: 129990, originalPrice: 144990, discount: 10,
    rating: 4.5, reviewCount: 1200, stock: 16,
    description: "HP Spectre x360 14 convertible with Intel Core Ultra 7, 2.8K OLED 120Hz touch display, 360-degree hinge, HP Active Pen included. Up to 17 hours battery.",
    specifications: JSON.stringify({ "Processor": "Intel Core Ultra 7 165H", "RAM": "32 GB LPDDR5", "Storage": "1 TB SSD", "Display": "14-inch 2.8K OLED Touch", "Type": "2-in-1 Convertible" }),
    highlights: JSON.stringify(["360° Convertible Design", "2.8K OLED Touch Display", "HP Active Pen Included", "Up to 17hr Battery"]),
    image_url: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08751176.png",
    images: JSON.stringify(["https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08751176.png","https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08751183.png"]),
    seller: "HP India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Lenovo IdeaPad Slim 5i",
    brand: "Lenovo", category: "Laptops",
    price: 62990, originalPrice: 74990, discount: 16,
    rating: 4.3, reviewCount: 3400, stock: 45,
    description: "Lenovo IdeaPad Slim 5i with Intel Core i7 13th Gen, 14-inch 2.8K OLED, 16GB RAM, slim 16.9mm design, up to 12 hours battery.",
    specifications: JSON.stringify({ "Processor": "Intel Core i7-13700H", "RAM": "16 GB DDR5", "Storage": "512 GB SSD", "Display": "14-inch 2.8K OLED", "Thickness": "16.9mm" }),
    highlights: JSON.stringify(["2.8K OLED Display", "Intel Core i7 13th Gen", "Ultra-Slim 16.9mm", "Dolby Atmos Speakers"]),
    image_url: "https://p4-ofp.static.pub/fes/cms/2023/08/18/ky6wh0oq1jm7uyf3w4vv5z3m7b5kwq163597.png",
    images: JSON.stringify(["https://p4-ofp.static.pub/fes/cms/2023/08/18/ky6wh0oq1jm7uyf3w4vv5z3m7b5kwq163597.png","https://p3-ofp.static.pub/fes/cms/2023/08/18/8dcm8hvygmb5dxf4lxq0q2a1tuzc1c762490.png"]),
    seller: "Lenovo India", warranty: "1 Year Brand Warranty"
  },

  // TVs
  {
    name: "Samsung 65\" QLED 4K Smart TV",
    brand: "Samsung", category: "TVs",
    price: 89990, originalPrice: 124990, discount: 28,
    rating: 4.6, reviewCount: 15400, stock: 30,
    description: "Samsung 65-inch QLED 4K Smart TV with Quantum Dot technology, Quantum Processor 4K, 120Hz Motion Xcelerator Turbo+, and Gaming Hub.",
    specifications: JSON.stringify({ "Size": "65 inch", "Panel": "QLED", "Resolution": "4K UHD", "Refresh Rate": "120 Hz", "Smart TV": "Tizen OS" }),
    highlights: JSON.stringify(["Quantum Dot Technology", "120Hz Motion Xcelerator", "Object Tracking Sound+", "Gaming Hub Built-in"]),
    image_url: "https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-thumb-539791000?$650_519_PNG$",
    images: JSON.stringify(["https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-thumb-539791000?$650_519_PNG$","https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn90daklxl/gallery/in-qled-qn90d-qa65qn90daklxl-539791002?$650_519_PNG$"]),
    seller: "Samsung India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "LG C4 55\" OLED evo TV",
    brand: "LG", category: "TVs",
    price: 139990, originalPrice: 179990, discount: 22,
    rating: 4.8, reviewCount: 8900, stock: 20,
    description: "LG C4 OLED evo TV with α9 AI Processor Gen7, perfect blacks, 144Hz for gaming, 4 HDMI 2.1 ports, Dolby Vision IQ and Dolby Atmos.",
    specifications: JSON.stringify({ "Size": "55 inch", "Panel": "OLED evo", "Resolution": "4K Ultra HD", "Refresh Rate": "144 Hz", "Processor": "α9 AI Gen7" }),
    highlights: JSON.stringify(["OLED evo Perfect Black", "144Hz Gaming with VRR", "Dolby Vision IQ + Atmos", "4x HDMI 2.1 Ports"]),
    image_url: "https://www.lg.com/in/images/televisions/md08003890/gallery/medium01.jpg",
    images: JSON.stringify(["https://www.lg.com/in/images/televisions/md08003890/gallery/medium01.jpg","https://www.lg.com/in/images/televisions/md08003890/gallery/medium02.jpg"]),
    seller: "LG India", warranty: "2 Year Brand Warranty"
  },
  {
    name: "Sony Bravia 7 65\" Mini LED 4K",
    brand: "Sony", category: "TVs",
    price: 179990, originalPrice: 219990, discount: 18,
    rating: 4.7, reviewCount: 4200, stock: 15,
    description: "Sony Bravia 7 with XR Backlight Master Drive Mini LED, Cognitive Processor XR, Acoustic Multi-Audio, Google TV built-in.",
    specifications: JSON.stringify({ "Size": "65 inch", "Panel": "Mini LED", "Resolution": "4K HDR", "Processor": "Cognitive Processor XR", "Smart TV": "Google TV" }),
    highlights: JSON.stringify(["XR Backlight Master Drive Mini LED", "Cognitive Processor XR", "Acoustic Multi-Audio Sound", "Google TV Built-in"]),
    image_url: "https://www.sony.co.in/image/34f1c5e1cc49acb85b41f1b2c39bf7db?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    images: JSON.stringify(["https://www.sony.co.in/image/34f1c5e1cc49acb85b41f1b2c39bf7db?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF"]),
    seller: "Sony India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "TCL 55\" C655 QLED 4K Google TV",
    brand: "TCL", category: "TVs",
    price: 44990, originalPrice: 59990, discount: 25,
    rating: 4.3, reviewCount: 7800, stock: 40,
    description: "TCL 55-inch C655 QLED 4K with AiPQ Engine Pro, Dolby Vision IQ, Dolby Atmos, ONKYO 2.1 speaker, Google TV, 144Hz VRR gaming.",
    specifications: JSON.stringify({ "Size": "55 inch", "Panel": "QLED", "Resolution": "4K UHD", "Refresh Rate": "144 Hz VRR", "Audio": "40W ONKYO 2.1ch" }),
    highlights: JSON.stringify(["QLED 4K AiPQ Engine Pro", "144Hz VRR Gaming", "ONKYO 2.1 Sound", "Google TV Voice Control"]),
    image_url: "https://www.tcl.com/in/content/dam/tcl/en/products/television/c6-series/tcl-55c655-in-1.jpg.rendition.1536.1536.jpg",
    images: JSON.stringify(["https://www.tcl.com/in/content/dam/tcl/en/products/television/c6-series/tcl-55c655-in-1.jpg.rendition.1536.1536.jpg"]),
    seller: "TCL India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Mi TV 5X 43\" 4K Android TV",
    brand: "Xiaomi", category: "TVs",
    price: 27999, originalPrice: 34999, discount: 20,
    rating: 4.2, reviewCount: 22400, stock: 60,
    description: "Mi TV 5X 43-inch 4K with Vivid Picture Engine Pro, 30W Dolby Audio, PatchWall 4 with Android TV 11, bezel-less design.",
    specifications: JSON.stringify({ "Size": "43 inch", "Panel": "4K IPS", "Resolution": "3840x2160", "Audio": "30W Dolby Audio", "Smart TV": "PatchWall 4 + Android 11" }),
    highlights: JSON.stringify(["4K Vivid Picture Engine Pro", "30W Dolby Audio Speaker", "PatchWall 4 + Android 11", "Bezel-less Design"]),
    image_url: "https://i02.appmifile.com/mi-com-product/fly-birds/xiaomi-tv-5x-43/m05/9a60d4c614b71be1c3f74df46bb0c6b9.png",
    images: JSON.stringify(["https://i02.appmifile.com/mi-com-product/fly-birds/xiaomi-tv-5x-43/m05/9a60d4c614b71be1c3f74df46bb0c6b9.png"]),
    seller: "Xiaomi India", warranty: "1 Year Brand Warranty"
  },

  // HEADPHONES
  {
    name: "Sony WH-1000XM5",
    brand: "Sony", category: "Headphones",
    price: 29990, originalPrice: 34990, discount: 14,
    rating: 4.8, reviewCount: 28400, stock: 60,
    description: "Sony WH-1000XM5 with industry-leading noise canceling, 8 microphones, 30-hour battery, LDAC Hi-Res Audio, multi-point connection.",
    specifications: JSON.stringify({ "Type": "Over-Ear ANC", "Battery": "30 hours ANC on", "Bluetooth": "5.2 with LDAC", "Quick Charge": "3min = 3hrs", "Microphones": "8" }),
    highlights: JSON.stringify(["Industry-Leading Noise Canceling", "30hr Battery + Quick Charge", "Multi-Point Connection", "Speak-to-Chat Auto Pause"]),
    image_url: "https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    images: JSON.stringify(["https://www.sony.co.in/image/5d02da5df552836db894cead8a68f764?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF","https://www.sony.co.in/image/0d3a05f35c0bef2ee2c59413ecf2c1a3?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF"]),
    seller: "Sony India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Apple AirPods Pro (2nd Gen)",
    brand: "Apple", category: "Headphones",
    price: 24900, originalPrice: 26900, discount: 7,
    rating: 4.7, reviewCount: 41200, stock: 80,
    description: "AirPods Pro 2nd gen with H2 chip, 2x better Active Noise Cancellation, Adaptive Audio, Personalized Spatial Audio, and USB-C charging case.",
    specifications: JSON.stringify({ "Chip": "Apple H2", "ANC": "Up to 2x improvement", "Battery": "6hr + 30hr with case", "Spatial Audio": "Personalized with head tracking", "Charging": "USB-C / MagSafe" }),
    highlights: JSON.stringify(["H2 Chip - 2x Better ANC", "Adaptive Audio + Transparency", "Personalized Spatial Audio", "USB-C + MagSafe Charging"]),
    image_url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=1144&hei=1144&fmt=jpeg&qlt=90",
    images: JSON.stringify(["https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=1144&hei=1144&fmt=jpeg&qlt=90"]),
    seller: "Apple India Official", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Bose QuietComfort 45",
    brand: "Bose", category: "Headphones",
    price: 26990, originalPrice: 32990, discount: 18,
    rating: 4.6, reviewCount: 12800, stock: 45,
    description: "Bose QuietComfort 45 with world-class noise canceling, 24-hour battery, Aware Mode, TriPort Acoustic Architecture. Compatible with Alexa and Google Assistant.",
    specifications: JSON.stringify({ "Type": "Over-Ear ANC", "Battery": "24 hours ANC on", "Quick Charge": "15min = 3hrs", "Bluetooth": "5.1", "Weight": "240g" }),
    highlights: JSON.stringify(["Bose Signature Noise Canceling", "24hr Battery Life", "TriPort Acoustic Architecture", "Aware Mode"]),
    image_url: "https://assets.bose.com/content/dam/cloudassets/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc45/product_silo_images/QC45_Black_EC_Hero.png/jcr:content/renditions/cq5dam.web.1280.1280.png",
    images: JSON.stringify(["https://assets.bose.com/content/dam/cloudassets/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc45/product_silo_images/QC45_Black_EC_Hero.png/jcr:content/renditions/cq5dam.web.1280.1280.png"]),
    seller: "Bose India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Samsung Galaxy Buds3 Pro",
    brand: "Samsung", category: "Headphones",
    price: 19999, originalPrice: 22999, discount: 13,
    rating: 4.5, reviewCount: 7400, stock: 55,
    description: "Samsung Galaxy Buds3 Pro with Intelligent ANC, 360 Audio with head tracking, 24-bit lossless audio, blade-type design, IPX7 rated.",
    specifications: JSON.stringify({ "ANC": "Intelligent ANC", "Audio": "24-bit Lossless", "Spatial Audio": "360 Audio", "Battery": "6hr + 30hr with case", "IP Rating": "IPX7" }),
    highlights: JSON.stringify(["Intelligent ANC", "360 Audio Head Tracking", "24-bit Lossless Audio", "30hr Total Battery"]),
    image_url: "https://images.samsung.com/is/image/samsung/p6pim/in/2406/gallery/in-galaxy-buds3-pro-r630-sm-r630nzaainu-thumb-541267834?$650_519_PNG$",
    images: JSON.stringify(["https://images.samsung.com/is/image/samsung/p6pim/in/2406/gallery/in-galaxy-buds3-pro-r630-sm-r630nzaainu-thumb-541267834?$650_519_PNG$"]),
    seller: "Samsung India", warranty: "1 Year Brand Warranty"
  },

  // TABLETS
  {
    name: "Apple iPad Pro 13\" M4",
    brand: "Apple", category: "Tablets",
    price: 129900, originalPrice: 139900, discount: 7,
    rating: 4.9, reviewCount: 4100, stock: 22,
    description: "iPad Pro with M4 chip and Ultra Retina XDR OLED display — thinnest Apple product ever at 5.1mm. Supports Apple Pencil Pro and Magic Keyboard.",
    specifications: JSON.stringify({ "Processor": "Apple M4", "Display": "13-inch Ultra Retina XDR OLED", "RAM": "16 GB", "Storage": "256 GB", "Thickness": "5.1 mm" }),
    highlights: JSON.stringify(["World's Thinnest Apple Product (5.1mm)", "Ultra Retina XDR OLED Display", "M4 Chip Performance", "Apple Pencil Pro Support"]),
    image_url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202405?wid=940&hei=1112&fmt=png-alpha",
    images: JSON.stringify(["https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202405?wid=940&hei=1112&fmt=png-alpha","https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-gallery1-202405?wid=880&hei=1036&fmt=jpeg&qlt=90"]),
    seller: "Apple India Official", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Samsung Galaxy Tab S10 Ultra",
    brand: "Samsung", category: "Tablets",
    price: 109999, originalPrice: 124999, discount: 12,
    rating: 4.7, reviewCount: 2900, stock: 18,
    description: "Samsung Galaxy Tab S10 Ultra with 14.6-inch Dynamic AMOLED 2X, Snapdragon 8 Gen 3, S Pen included, 12200mAh battery, DeX mode, IP68 rated.",
    specifications: JSON.stringify({ "Display": "14.6-inch Dynamic AMOLED 2X 120Hz", "Processor": "Snapdragon 8 Gen 3", "RAM": "12 GB", "Battery": "12200 mAh" }),
    highlights: JSON.stringify(["Massive 14.6-inch AMOLED Display", "S Pen Included", "Samsung DeX Mode", "IP68 Water Resistant"]),
    image_url: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-x910nzaainu/gallery/in-galaxy-tab-s10-ultra-sm-x910nzaainu-thumb-539621073?$650_519_PNG$",
    images: JSON.stringify(["https://images.samsung.com/is/image/samsung/p6pim/in/sm-x910nzaainu/gallery/in-galaxy-tab-s10-ultra-sm-x910nzaainu-thumb-539621073?$650_519_PNG$","https://images.samsung.com/is/image/samsung/p6pim/in/sm-x910nzaainu/gallery/in-galaxy-tab-s10-ultra-sm-x910nzaainu-539621075?$650_519_PNG$"]),
    seller: "Samsung India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "OnePlus Pad 2",
    brand: "OnePlus", category: "Tablets",
    price: 44999, originalPrice: 49999, discount: 10,
    rating: 4.5, reviewCount: 3500, stock: 35,
    description: "OnePlus Pad 2 with Snapdragon 8 Gen 3, 12.1-inch 3K 144Hz display, 9510mAh battery, 67W SUPERVOOC charging, OxygenOS for tablets.",
    specifications: JSON.stringify({ "Display": "12.1-inch 3K 144Hz", "Processor": "Snapdragon 8 Gen 3", "RAM": "12 GB", "Battery": "9510 mAh", "Charging": "67W SUPERVOOC" }),
    highlights: JSON.stringify(["12.1-inch 3K 144Hz Display", "Snapdragon 8 Gen 3", "67W SUPERVOOC Charging", "OxygenOS for Tablets"]),
    image_url: "https://image01.oneplus.net/ebp/202404/18/1-m00-54-32-rb8bwguz6oiatqjxaaa3m_d4bce8640_600_600.png",
    images: JSON.stringify(["https://image01.oneplus.net/ebp/202404/18/1-m00-54-32-rb8bwguz6oiatqjxaaa3m_d4bce8640_600_600.png"]),
    seller: "OnePlus India", warranty: "1 Year Brand Warranty"
  },

  // CAMERAS
  {
    name: "Sony Alpha A7 IV Mirrorless Camera",
    brand: "Sony", category: "Cameras",
    price: 249990, originalPrice: 269990, discount: 7,
    rating: 4.8, reviewCount: 4500, stock: 12,
    description: "Sony Alpha A7 IV with 33MP full-frame BSI sensor, BIONZ XR, 759-point phase-detect AF, real-time Eye AF, 4K 60p 10-bit video, 5-axis IBIS.",
    specifications: JSON.stringify({ "Sensor": "33MP Full-Frame BSI CMOS", "Processor": "BIONZ XR", "AF Points": "759", "Video": "4K 60p 10-bit", "IBIS": "5-axis 5.5 stops" }),
    highlights: JSON.stringify(["33MP Full-Frame Sensor", "Real-time Eye AF", "4K 60p 10-bit Video", "5-Axis IBIS Stabilization"]),
    image_url: "https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF",
    images: JSON.stringify(["https://www.sony.co.in/image/c57afc29f8c1e1b6d37a47e8a9f8ed07?fmt=pjpeg&wid=660&bgcolor=FFFFFF&bgc=FFFFFF"]),
    seller: "Sony India", warranty: "2 Year Brand Warranty"
  },
  {
    name: "Canon EOS R6 Mark II",
    brand: "Canon", category: "Cameras",
    price: 219990, originalPrice: 239990, discount: 8,
    rating: 4.7, reviewCount: 2800, stock: 10,
    description: "Canon EOS R6 Mark II with 24.2MP full-frame, DIGIC X, 40fps burst, 4K 60p uncropped video, Deep Learning AF, 8-stop IBIS.",
    specifications: JSON.stringify({ "Sensor": "24.2MP Full-Frame CMOS", "Processor": "DIGIC X", "Burst": "40fps", "Video": "4K 60p Uncropped", "IBIS": "8 stops" }),
    highlights: JSON.stringify(["40fps Continuous Shooting", "4K 60p Uncropped Video", "Deep Learning Subject AF", "8-Stop IBIS"]),
    image_url: "https://in.canon/media/image/2023/02/15/7c476dc7ec594bb09e3022a9254d53c6_EOS+R6+Mark+II+Front.png",
    images: JSON.stringify(["https://in.canon/media/image/2023/02/15/7c476dc7ec594bb09e3022a9254d53c6_EOS+R6+Mark+II+Front.png"]),
    seller: "Canon India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "GoPro HERO13 Black",
    brand: "GoPro", category: "Cameras",
    price: 43990, originalPrice: 49990, discount: 12,
    rating: 4.6, reviewCount: 6700, stock: 30,
    description: "GoPro HERO13 Black with 5.3K60 + 4K120 video, HyperSmooth 6.0 stabilization, 27MP photos, 70m waterproof, Enduro battery.",
    specifications: JSON.stringify({ "Video": "5.3K60 / 4K120", "Photo": "27MP", "Stabilization": "HyperSmooth 6.0", "Waterproof": "70m" }),
    highlights: JSON.stringify(["5.3K60 + 4K120 Video", "HyperSmooth 6.0 Stabilization", "70m Waterproof", "27MP HDR Photos"]),
    image_url: "https://gopro.com/content/dam/help/hero13-black/HERO13Black_Update.jpg",
    images: JSON.stringify(["https://gopro.com/content/dam/help/hero13-black/HERO13Black_Update.jpg"]),
    seller: "GoPro India", warranty: "1 Year Brand Warranty"
  },

  // GAMING
  {
    name: "Sony PlayStation 5 Slim",
    brand: "Sony", category: "Gaming",
    price: 54990, originalPrice: 59990, discount: 8,
    rating: 4.8, reviewCount: 34500, stock: 20,
    description: "PlayStation 5 Slim with custom AMD Zen 2 CPU, 10.28 teraflops GPU, 825GB ultra-high speed SSD, 4K 120fps gaming, ray tracing, DualSense controller.",
    specifications: JSON.stringify({ "CPU": "Custom AMD Zen 2 3.5GHz", "GPU": "10.28 teraflops RDNA 2", "RAM": "16 GB GDDR6", "Storage": "1 TB SSD", "Resolution": "Up to 4K 120fps" }),
    highlights: JSON.stringify(["4K 120fps Gaming", "Ultra-High Speed SSD", "DualSense Haptic Feedback", "Ray Tracing Support"]),
    image_url: "https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$",
    images: JSON.stringify(["https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$facebook$","https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-02-en-14sep23?$facebook$"]),
    seller: "Sony India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Xbox Series X",
    brand: "Microsoft", category: "Gaming",
    price: 52990, originalPrice: 57990, discount: 9,
    rating: 4.7, reviewCount: 18900, stock: 18,
    description: "Xbox Series X — most powerful Xbox with 12 teraflops GPU, custom NVMe SSD, 4K 120fps, DirectX 12 Ultimate, Game Pass ready. Backward compatible.",
    specifications: JSON.stringify({ "CPU": "Custom AMD Zen 2 3.8GHz", "GPU": "12 teraflops RDNA 2", "RAM": "16 GB GDDR6", "Storage": "1 TB NVMe SSD" }),
    highlights: JSON.stringify(["12 Teraflops - Most Powerful Xbox", "4K 120fps Gaming", "Near-Zero Load Times SSD", "Thousands of Backward Compatible Games"]),
    image_url: "https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE4mRni?ver=5b07",
    images: JSON.stringify(["https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE4mRni?ver=5b07"]),
    seller: "Microsoft India", warranty: "1 Year Brand Warranty"
  },

  // SMART HOME
  {
    name: "Amazon Echo Dot (5th Gen)",
    brand: "Amazon", category: "Smart Home",
    price: 4999, originalPrice: 5999, discount: 17,
    rating: 4.5, reviewCount: 89000, stock: 200,
    description: "Amazon Echo Dot 5th Gen with improved audio, motion detection, temperature sensor, built-in Eero Wi-Fi extender, and Alexa smart home control.",
    specifications: JSON.stringify({ "Speaker": "1.73-inch front-firing", "Smart Home": "Zigbee, Matter, Thread", "Sensors": "Motion + Temperature", "Eero": "Built-in Wi-Fi Extender" }),
    highlights: JSON.stringify(["Improved Audio Quality", "Motion & Temperature Sensor", "Built-in Eero Wi-Fi Extender", "Control 300,000+ Smart Devices"]),
    image_url: "https://m.media-amazon.com/images/I/718z0kACxFL._SL1500_.jpg",
    images: JSON.stringify(["https://m.media-amazon.com/images/I/718z0kACxFL._SL1500_.jpg","https://m.media-amazon.com/images/I/71ByDQr5LzL._SL1500_.jpg"]),
    seller: "Amazon India", warranty: "1 Year Brand Warranty"
  },
  {
    name: "Apple HomePod (2nd Gen)",
    brand: "Apple", category: "Smart Home",
    price: 32900, originalPrice: 35900, discount: 8,
    rating: 4.5, reviewCount: 6800, stock: 25,
    description: "Apple HomePod 2nd Gen with S9 chip, spatial audio, Temperature & Humidity sensor, Thread border router, seamless Apple ecosystem integration.",
    specifications: JSON.stringify({ "Chip": "Apple S9", "Tweeters": "5 Array", "Sensors": "Temperature + Humidity", "Smart Home": "Thread border router, HomeKit" }),
    highlights: JSON.stringify(["S9 Chip Spatial Audio", "Temperature & Humidity Sensor", "Thread Border Router", "Seamless Apple Ecosystem"]),
    image_url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/homepod-2nd-gen-select-midnight-202302?wid=890&hei=820&fmt=jpeg&qlt=90",
    images: JSON.stringify(["https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/homepod-2nd-gen-select-midnight-202302?wid=890&hei=820&fmt=jpeg&qlt=90"]),
    seller: "Apple India Official", warranty: "1 Year Brand Warranty"
  }
];

module.exports = productsSeed;
