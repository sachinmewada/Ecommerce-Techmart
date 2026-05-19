-- 1 admin user and some customers for the orders
INSERT INTO users (name, email, password_hash, role) VALUES 
('Admin User', 'admin@techmart.com', '$2b$10$YR5mGcN3M8ZdDhyalYZAYusZH9AoYgY1ZjhaZbzGibwvBs9t8Uf46', 'admin'),
('John Doe', 'john.doe@example.com', '$2b$10$YR5mGcN3M8ZdDhyalYZAYusZH9AoYgY1ZjhaZbzGibwvBs9t8Uf46', 'customer'),
('Jane Smith', 'jane.smith@example.com', '$2b$10$YR5mGcN3M8ZdDhyalYZAYusZH9AoYgY1ZjhaZbzGibwvBs9t8Uf46', 'customer'),
('Alice Jones', 'alice.j@example.com', '$2b$10$YR5mGcN3M8ZdDhyalYZAYusZH9AoYgY1ZjhaZbzGibwvBs9t8Uf46', 'customer');

-- 5 product categories
INSERT INTO categories (category_name) VALUES 
('Laptops'), ('Phones'), ('Tablets'), ('Accessories'), ('Smart Home');

-- 15 sample electronics products
INSERT INTO products (category_id, name, description, price, stock_quantity, image_url, brand, rating, review_count) VALUES 
(1, 'MacBook Pro 16"', 'M3 Max, 32GB RAM, 1TB SSD', 2499.00, 25, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800', 'Apple', 4.9, 128),
(1, 'Dell XPS 15', 'Intel Core i9, 16GB RAM, 512GB SSD', 1899.99, 15, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800', 'Dell', 4.7, 85),
(1, 'Lenovo ThinkPad X1', 'Intel Core i7, 16GB RAM, 1TB SSD', 1599.50, 40, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800', 'Lenovo', 4.8, 210),
(2, 'iPhone 15 Pro', '256GB, Titanium Blue', 1099.00, 50, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800', 'Apple', 4.9, 540),
(2, 'Samsung Galaxy S24 Ultra', '512GB, Phantom Black', 1299.99, 30, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800', 'Samsung', 4.8, 320),
(2, 'Google Pixel 8 Pro', '128GB, Obsidian', 999.00, 45, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800', 'Google', 4.6, 150),
(3, 'iPad Pro 12.9"', 'M2 chip, 256GB, Wi-Fi', 1099.00, 20, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800', 'Apple', 4.9, 280),
(3, 'Samsung Galaxy Tab S9', '11", 128GB, Android', 799.99, 35, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800', 'Samsung', 4.7, 95),
(3, 'Microsoft Surface Pro 9', 'Intel Evo i5, 8GB RAM, 256GB SSD', 999.99, 15, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800', 'Microsoft', 4.5, 60),
(4, 'AirPods Pro (2nd Gen)', 'Active Noise Cancelling', 249.00, 100, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800', 'Apple', 4.8, 1200),
(4, 'Sony WH-1000XM5', 'Wireless Noise Canceling Headphones', 348.00, 60, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800', 'Sony', 4.9, 850),
(4, 'Logitech MX Master 3S', 'Wireless Performance Mouse', 99.99, 80, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800', 'Logitech', 4.8, 430),
(5, 'Amazon Echo Dot', '5th Gen Smart Speaker with Alexa', 49.99, 150, 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800', 'Amazon', 4.7, 2100),
(5, 'Google Nest Hub Max', 'Smart Display with Google Assistant', 229.00, 25, 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800', 'Google', 4.6, 180),
(5, 'Philips Hue Starter Kit', 'White and Color Ambiance LED Smart Bulbs', 129.99, 40, 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800', 'Philips', 4.8, 310);

-- 10 sample orders in various statuses
INSERT INTO orders (user_id, total_amount, status, payment_status) VALUES 
(2, 2847.00, 'Delivered', 'Verified'),
(3, 109.98, 'Shipped', 'Verified'),
(4, 1899.99, 'Processing', 'Verified'),
(2, 249.00, 'Pending', 'Pending'),
(3, 1348.99, 'Delivered', 'Verified'),
(4, 2499.00, 'Delivered', 'Verified'),
(2, 129.99, 'Pending', 'Failed'),
(3, 348.00, 'Processing', 'Verified'),
(4, 49.99, 'Shipped', 'Verified'),
(2, 1828.50, 'Delivered', 'Verified');

-- Sample Order Items mapped to the 10 orders above
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES 
(1, 1, 1, 2499.00), (1, 11, 1, 348.00),
(2, 12, 1, 99.99), (2, 12, 1, 9.99),
(3, 2, 1, 1899.99),
(4, 10, 1, 249.00),
(5, 4, 1, 1099.00), (5, 10, 1, 249.99),
(6, 1, 1, 2499.00),
(7, 15, 1, 129.99),
(8, 11, 1, 348.00),
(9, 13, 1, 49.99),
(10, 3, 1, 1599.50), (10, 14, 1, 229.00);

-- 1 Sample Report
INSERT INTO reports (report_type, data) VALUES 
('Monthly Sales', '{"total_sales": 11110.45, "total_orders": 10, "top_product": "MacBook Pro 16\""}');

-- Sample Coupons
INSERT INTO coupons (code, discount_type, discount_value, min_order_amount, usage_limit) VALUES 
('TECH10', 'percent', 10, 500, 100),
('SAVE500', 'fixed', 500, 5000, 50),
('WELCOME', 'percent', 15, 0, 1000);

-- Sample Notifications
INSERT INTO notifications (user_id, type, message) VALUES 
(2, 'ORDER_SHIPPED', 'Your order #2 has been shipped!'),
(2, 'PRICE_DROP', 'An item in your wishlist is now on sale!'),
(1, 'LOW_STOCK', 'MacBook Pro 16" is running low on stock (5 remaining).');

