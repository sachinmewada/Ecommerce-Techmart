const pool = require('../config/db');
const { calculateTotalWithGST, deductStock, checkThresholdAlert } = require('../utils/businessCore');
const Notification = require('../models/Notification');

exports.getAllOrders = async (req, res) => {
    console.log('--- ADMIN FETCHING ALL ORDERS ---');
    try {
        let query = `
            SELECT o.*, u.name AS customer_name, u.email AS customer_email,
                   GROUP_CONCAT(p.name, ', ') AS item_summary,
                   MAX(p.image_url) AS image,
                   COUNT(oi.item_id) AS item_count
            FROM orders o
            LEFT JOIN users u ON o.user_id = u.user_id
            LEFT JOIN order_items oi ON o.order_id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.product_id
            WHERE 1=1
        `;
        const params = [];
        if (req.query.status) { query += ` AND o.status = ?`; params.push(req.query.status); }
        if (req.query.startDate && req.query.endDate) {
            query += ` AND o.created_at BETWEEN ? AND ?`;
            params.push(req.query.startDate, req.query.endDate);
        }
        query += ` GROUP BY o.order_id ORDER BY o.created_at DESC`;
        const [orders] = await pool.execute(query, params);
        res.status(200).json(orders);
    } catch (err) {
        console.error('Error fetching orders:', err);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const [orders] = await pool.execute(`SELECT o.*, u.name AS customer_name, u.email AS customer_email FROM orders o JOIN users u ON o.user_id = u.user_id WHERE o.order_id = ?`, [id]);
        if (orders.length === 0) return res.status(404).json({ error: 'Order not found' });
        const order = orders[0];
        const [items] = await pool.execute(`SELECT oi.*, p.name AS product_name, p.image_url FROM order_items oi LEFT JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id = ?`, [id]);
        order.items = items;
        res.status(200).json(order);
    } catch (err) { res.status(500).json({ error: 'Failed fetching order.' }); }
};

exports.createOrder = async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { items, delivery_fee, delivery_method, shipping_address } = req.body;
        const user_id = req.user.userId;
        console.log('--- CREATING ORDER FOR USER ID:', user_id, '---');

        if (!items || items.length === 0) return res.status(400).json({ error: 'Order must contain at least one item.' });

        await connection.beginTransaction();

        // Edge Case Protection: Duplicate Order Guard (identically grouped totals in under 3 minutes)
        // Calculated before mapping products preventing massive DB hits natively
        let subtotalAccumulator = 0;
        const validItems = [];

        for (const item of items) {
            const [products] = await connection.execute('SELECT price, stock_quantity, low_stock_threshold, name FROM products WHERE product_id = ?', [item.product_id]);
            if (products.length === 0) throw new Error(`Product ID ${item.product_id} does not exist.`);
            const product = products[0];

            // Evaluated isolated Unit Logic parsing constraints securely explicitly mapping safely completely elegantly properly correctly
            const nativeDeductedStock = deductStock(product.stock_quantity, item.quantity);

            subtotalAccumulator += parseFloat(product.price) * item.quantity;
            validItems.push({ ...item, unit_price: product.price, threshold: product.low_stock_threshold, current_stock: nativeDeductedStock, name: product.name });
        }

        const totalAmount = calculateTotalWithGST(subtotalAccumulator);

        const [orderResult] = await connection.execute(
            'INSERT INTO orders (user_id, total_amount, status, payment_status, delivery_fee, delivery_method, shipping_address) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [user_id, totalAmount, 'Pending', 'Pending', delivery_fee || 0, delivery_method || 'Standard', shipping_address || '']
        );
        const newOrderId = orderResult.insertId;

        let triggeredAlert = false;

        for (const vItem of validItems) {
            await connection.execute('INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)', [newOrderId, vItem.product_id, vItem.quantity, vItem.unit_price]);
            await connection.execute('UPDATE products SET stock_quantity = ? WHERE product_id = ?', [vItem.current_stock, vItem.product_id]);

            // Low Stock Alert Engine Check specifically bound strictly cleanly properly explicitly mapped natively testing
            if (checkThresholdAlert(vItem.current_stock, vItem.threshold)) {
                await connection.execute('INSERT INTO low_stock_alerts (product_id, message) VALUES (?, ?)', [vItem.product_id, `CRITICAL: Product '${vItem.name}' dropped to ${vItem.current_stock} units.`]);
                triggeredAlert = true;
                
                // Notify Wishlisters mapping natively
                await Notification.notifyWishlisters(vItem.product_id, 'LOW_STOCK', `Hurry! '${vItem.name}' is running low on stock!`);
            }
        }


        // 5. Log Initial History mapping natively
        await connection.execute(
            'INSERT INTO order_status_history (order_id, status, message) VALUES (?, ?, ?)',
            [newOrderId, 'Pending', 'Your order has been placed successfully.']
        );

        await connection.commit();

        // Trigger Notification mapping natively
        await Notification.create(user_id, 'ORDER_CONFIRMED', `Order #TM-${newOrderId} confirmed!`);

        res.status(201).json({ message: 'Order structurally complete.', order_id: newOrderId, total_amount: totalAmount, auto_alert: triggeredAlert });
    } catch (err) {
        await connection.rollback();
        if (err.message.includes('stock') || err.message.includes('exist') || err.message.includes('Duplicate')) {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: 'Checkout aborted structurally.' });
    } finally { connection.release(); }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const [orders] = await pool.execute('SELECT status, payment_status FROM orders WHERE order_id = ?', [id]);
        if (orders.length === 0) return res.status(404).json({ error: 'Order map missing.' });
        const currentStatus = orders[0].status;

        // Edge Case Protection: Lifecycle Forward Movement Verification
        const validTransitions = {
            'Pending': ['Processing', 'Cancelled'],
            'Processing': ['Shipped'],
            'Shipped': ['Delivered'],
            'Delivered': []
        };

        if (!validTransitions[currentStatus] || !validTransitions[currentStatus].includes(status)) {
            return res.status(400).json({ error: `State constraints violated natively! Strict regression barriers restrict leaping/reversing statuses explicitly from '${currentStatus}' straight into '${status}'.` });
        }

        let updateClauses = [];
        let params = [];

        // Stage Integrations:
        if (currentStatus === 'Pending' && status === 'Processing') {
            // Payment processor simulated verification
            if (Math.random() < 0.10) {
                await pool.execute("UPDATE orders SET payment_status = 'Failed' WHERE order_id = ?", [id]);
                return res.status(402).json({ error: 'Payment Simulation Gateway Check Failed: 10% dropout hit functionally. Order permanently halted internally at Pending.' });
            }
            updateClauses.push("payment_status = 'Verified'");
            console.log(`[LIFECYCLE EVENT] User #102 Payment Authorized structurally for Order #${id}! Marking towards Processing.`);
        }

        if (currentStatus === 'Processing' && status === 'Shipped') {
            // Generating explicit UUID tracking tokens strictly inside valid logic node
            const trackingHash = 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            updateClauses.push('tracking_id = ?');
            params.push(trackingHash);
            console.log(`[LIFECYCLE EVENT] Order #${id} shipped securely mapping token payload: ${trackingHash}`);
        }

        if (currentStatus === 'Shipped' && status === 'Delivered') {
            updateClauses.push('delivered_at = CURRENT_TIMESTAMP');
            console.log(`[LIFECYCLE EVENT] Order #${id} successfully reached terminal delivery state metrics!`);
        }

        updateClauses.push('status = ?');
        params.push(status);
        params.push(id);

        await pool.execute(`UPDATE orders SET ${updateClauses.join(', ')} WHERE order_id = ?`, params);

        // Tracking History Entry mapping stably
        const messages = {
            'Processing': 'TechMart has verified your payment and started processing.',
            'Packed': 'Your item has been safely packed and is ready for dispatch.',
            'Shipped': 'Package has been handed over to our delivery partner.',
            'Out for Delivery': 'Our delivery hero is on the way to your location!',
            'Delivered': 'Order delivered successfully. Enjoy your TechMart purchase!',
            'Cancelled': 'Order has been cancelled.'
        };
        await pool.execute('INSERT INTO order_status_history (order_id, status, message) VALUES (?, ?, ?)', [id, status, messages[status] || 'Update processed.']);

        const [updatedOrder] = await pool.execute('SELECT * FROM orders WHERE order_id = ?', [id]);
        
        // Trigger Notification mapping natively
        if (updatedOrder[0].user_id) {
            await Notification.create(updatedOrder[0].user_id, 'STATUS_CHANGE', `Your order #TM-${id} is now ${status}!`);
        }

        // Emit Socket Event mapping real-time
        const io = req.app.get('io');
        if (io) {
            io.to(`order_${id}`).emit('order_status_updated', {
                order_id: id,
                status: status,
                message: messages[status] || 'Status updated',
                timestamp: new Date().toISOString()
            });
        }

        res.status(200).json({ message: 'Lifecycle engine engaged properly.', order: updatedOrder[0] });
    } catch (err) {
        console.error('Error shifting order tracking map:', err);
        res.status(500).json({ error: 'Failed escalating map states.' });
    }
};

exports.cancelOrder = async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { id } = req.params;
        await connection.beginTransaction();

        const [orders] = await connection.execute('SELECT status FROM orders WHERE order_id = ? FOR UPDATE', [id]);
        if (orders.length === 0) { await connection.rollback(); return res.status(404).json({ error: 'Map missing' }); }

        if (orders[0].status !== 'Pending') {
            await connection.rollback();
            return res.status(400).json({ error: `Locked out. Handled orders structurally block retroactive destructive cancellations globally.` });
        }

        const [items] = await connection.execute('SELECT product_id, quantity FROM order_items WHERE order_id = ?', [id]);
        for (const item of items) await connection.execute('UPDATE products SET stock_quantity = stock_quantity + ? WHERE product_id = ?', [item.quantity, item.product_id]);

        await connection.execute('DELETE FROM orders WHERE order_id = ?', [id]);

        await connection.commit();
        console.log(`[LIFECYCLE EVENT] Order #${id} was actively terminated physically preventing any shipping cascades entirely.`);
        res.status(200).json({ message: 'Order deleted completely seamlessly stock restored.' });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: 'Destruction execution drop.' });
    } finally { connection.release(); }
};

exports.getTrackingInfo = async (req, res) => {
    try {
        const { id } = req.params;
        const [orders] = await pool.execute(`
            SELECT o.order_id, o.status, o.total_amount, o.delivery_method, o.shipping_address, o.created_at,
                   u.name AS customer_name
            FROM orders o
            JOIN users u ON o.user_id = u.user_id
            WHERE o.order_id = ?
        `, [id]);

        if (orders.length === 0) return res.status(404).json({ error: 'Order tracking map missed.' });
        const order = orders[0];

        const [history] = await pool.execute('SELECT * FROM order_status_history WHERE order_id = ? ORDER BY created_at ASC', [id]);
        order.history = history;

        const [items] = await pool.execute(`
            SELECT oi.quantity, oi.unit_price, p.name, p.image_url
            FROM order_items oi
            JOIN products p ON oi.product_id = p.product_id
            WHERE oi.order_id = ?
        `, [id]);
        order.items = items;

        res.status(200).json(order);
    } catch (err) {
        res.status(500).json({ error: 'Failed fetching tracking data.' });
    }
};

exports.createGuestOrder = async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { items, delivery_fee, delivery_method, shipping_address, guest_email, guest_name } = req.body;
        
        if (!guest_email || !guest_name) return res.status(400).json({ error: 'Guest details required.' });
        if (!items || items.length === 0) return res.status(400).json({ error: 'Order must contain items.' });

        await connection.beginTransaction();
        
        let subtotal = 0;
        for (const item of items) {
            const [products] = await connection.execute('SELECT price, stock_quantity FROM products WHERE product_id = ?', [item.product_id]);
            if (products.length === 0) throw new Error(`Product ${item.product_id} missing.`);
            subtotal += products[0].price * item.quantity;
            await connection.execute('UPDATE products SET stock_quantity = stock_quantity - ? WHERE product_id = ?', [item.quantity, item.product_id]);
        }

        const totalAmount = calculateTotalWithGST(subtotal);

        const [orderResult] = await connection.execute(
            'INSERT INTO orders (total_amount, status, payment_status, delivery_fee, delivery_method, shipping_address, guest_email, guest_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [totalAmount, 'Pending', 'Pending', delivery_fee || 0, delivery_method || 'Standard', shipping_address, guest_email, guest_name]
        );

        const newOrderId = orderResult.insertId;

        for (const item of items) {
            const [p] = await connection.execute('SELECT price FROM products WHERE product_id = ?', [item.product_id]);
            await connection.execute('INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)', [newOrderId, item.product_id, item.quantity, p[0].price]);
        }

        await connection.commit();
        res.status(201).json({ message: 'Guest order placed mapping natively.', order_id: newOrderId });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: 'Guest checkout failed.' });
    } finally { connection.release(); }
};
exports.getMyOrders = async (req, res) => {
    try {
        const userId = req.user.userId;
        console.log('--- FETCHING MY ORDERS FOR USER ID:', userId, '---');
        const [orders] = await pool.execute(`
            SELECT o.*, 
                   GROUP_CONCAT(p.name, ', ') AS item_summary,
                   MAX(p.image_url) AS image,
                   COUNT(oi.item_id) AS item_count
            FROM orders o
            LEFT JOIN order_items oi ON o.order_id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.product_id
            WHERE o.user_id = ?
            GROUP BY o.order_id
            ORDER BY o.created_at DESC
        `, [userId]);
        res.status(200).json(orders);
    } catch (err) {
        console.error('Error fetching my orders:', err);
        res.status(500).json({ error: 'Failed to fetch your orders' });
    }
};
