const pool = require('../config/db');

const cacheStore = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;

function getFromCache(key) {
    const entry = cacheStore.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
        cacheStore.delete(key);
        return null;
    }
    return entry.data;
}

function setToCache(key, data) {
    cacheStore.set(key, { timestamp: Date.now(), data });
}

function getDateFilters(query) {
    const { startDate, endDate } = query;
    let sql = "";
    let params = [];
    if (startDate && endDate) {
        sql = " AND created_at BETWEEN ? AND ?";
        params = [startDate + ' 00:00:00', endDate + ' 23:59:59'];
    }
    return { sql, params, cacheKeySuffix: startDate ? `${startDate}:${endDate}` : 'all' };
}

exports.getSalesReport = async (req, res) => {
    const { sql: dateSql, params: dateParams, cacheKeySuffix } = getDateFilters(req.query);
    const cacheKey = `report:sales:${cacheKeySuffix}`;
    
    if (cacheKeySuffix === 'all') {
        const cached = getFromCache(cacheKey);
        if (cached) return res.status(200).json(cached);
    }

    try {
        const [[{ total_sales }]] = await pool.execute(`SELECT SUM(total_amount) AS total_sales FROM orders WHERE payment_status = 'Verified' ${dateSql}`, dateParams);

        const [daily_sales] = await pool.execute(`
            SELECT DATE(created_at) as date, SUM(total_amount) as daily_total 
            FROM orders 
            WHERE payment_status = 'Verified' ${dateSql}
            GROUP BY DATE(created_at) 
            ORDER BY date ASC
            LIMIT 30
        `, dateParams);

        const [top_products] = await pool.execute(`
            SELECT p.name, SUM(oi.quantity) as total_sold
            FROM order_items oi
            JOIN orders o ON oi.order_id = o.order_id
            JOIN products p ON oi.product_id = p.product_id
            WHERE o.payment_status = 'Verified' ${dateSql.replace('created_at', 'o.created_at')}
            GROUP BY p.product_id
            ORDER BY total_sold DESC
            LIMIT 10
        `, dateParams);

        const [revenue_by_category] = await pool.execute(`
            SELECT c.category_name, SUM(oi.quantity * oi.unit_price) as total_revenue
            FROM order_items oi
            JOIN products p ON oi.product_id = p.product_id
            JOIN categories c ON p.category_id = c.category_id
            JOIN orders o ON oi.order_id = o.order_id
            WHERE o.payment_status = 'Verified' ${dateSql.replace('created_at', 'o.created_at')}
            GROUP BY c.category_id
        `, dateParams);

        const output = {
            total_sales: parseFloat(total_sales || 0).toFixed(2),
            daily_sales,
            top_products,
            revenue_by_category
        };

        if (cacheKeySuffix === 'all') setToCache(cacheKey, output);
        res.status(200).json(output);
    } catch (err) {
        console.error('Error fetching sales report:', err);
        res.status(500).json({ error: 'Failed compiling sales analysis.' });
    }
};

exports.getInventoryReport = async (req, res) => {
    const cacheKey = 'report:inventory';
    const cached = getFromCache(cacheKey);
    if (cached) return res.status(200).json(cached);

    try {
        const [stock_levels] = await pool.execute('SELECT name, stock_quantity FROM products ORDER BY stock_quantity DESC');
        const out_of_stock = stock_levels.filter(item => item.stock_quantity === 0);
        
        const [[{ total_sold }]] = await pool.execute('SELECT SUM(quantity) AS total_sold FROM order_items');
        const [[{ total_stock }]] = await pool.execute('SELECT SUM(stock_quantity) AS total_stock FROM products');
        
        const parsedSold = parseInt(total_sold || 0);
        const parsedStock = parseInt(total_stock || 0);
        const turnover_rate = parsedStock > 0 ? (parsedSold / parsedStock) : 0;

        const output = {
            stock_levels,
            out_of_stock,
            inventory_turnover_rate: parseFloat(turnover_rate).toFixed(2)
        };

        setToCache(cacheKey, output);
        res.status(200).json(output);
    } catch (err) {
        res.status(500).json({ error: 'Failed compiling inventory datasets.' });
    }
};

exports.getOrdersReport = async (req, res) => {
    const { sql: dateSql, params: dateParams, cacheKeySuffix } = getDateFilters(req.query);
    const cacheKey = `report:orders:${cacheKeySuffix}`;
    
    if (cacheKeySuffix === 'all') {
        const cached = getFromCache(cacheKey);
        if (cached) return res.status(200).json(cached);
    }

    try {
        const [status_counts] = await pool.execute(`SELECT status, COUNT(*) as count FROM orders WHERE 1=1 ${dateSql}`, dateParams);
        
        const [[{ average_order_value }]] = await pool.execute(`
            SELECT AVG(total_amount) as average_order_value 
            FROM orders 
            WHERE payment_status = 'Verified' ${dateSql}
        `, dateParams);
        
        const [[monthly_trends]] = await pool.execute(`
            SELECT 
                SUM(CASE WHEN strftime('%m', created_at) = strftime('%m', 'now') AND strftime('%Y', created_at) = strftime('%Y', 'now') THEN 1 ELSE 0 END) as this_month,
                SUM(CASE WHEN strftime('%m', created_at) = strftime('%m', 'now', '-1 month') AND strftime('%Y', created_at) = strftime('%Y', 'now', '-1 month') THEN 1 ELSE 0 END) as last_month
            FROM orders
        `);
        
        const [[{ total_orders }]] = await pool.execute(`SELECT COUNT(*) as num_orders FROM orders WHERE 1=1 ${dateSql}`, dateParams);

        const output = {
            order_counts_by_status: status_counts,
            total_orders: parseInt(total_orders || 0),
            average_order_value: parseFloat(average_order_value || 0).toFixed(2),
            monthly_comparison: {
                this_month: parseInt(monthly_trends.this_month || 0),
                last_month: parseInt(monthly_trends.last_month || 0)
            }
        };

        if (cacheKeySuffix === 'all') setToCache(cacheKey, output);
        res.status(200).json(output);
    } catch (err) {
        console.error('Error config orders report:', err);
        res.status(500).json({ error: 'Failed compiling orders comparison metrics.' });
    }
};

exports.getUnifiedAnalytics = async (req, res) => {
    let { startDate, endDate } = req.query;
    
    // Default to last 30 days if not provided
    if (!startDate || !endDate) {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 30);
        startDate = start.toISOString().split('T')[0];
        endDate = end.toISOString().split('T')[0];
    }

    const start = new Date(startDate + ' 00:00:00');
    const end = new Date(endDate + ' 23:59:59');
    const durationMs = end.getTime() - start.getTime();

    const prevEnd = new Date(start.getTime() - 1000);
    const prevStart = new Date(prevEnd.getTime() - durationMs);
    
    const prevStartDateStr = prevStart.toISOString().slice(0, 19).replace('T', ' ');
    const prevEndDateStr = prevEnd.toISOString().slice(0, 19).replace('T', ' ');
    const currStartDateStr = start.toISOString().slice(0, 19).replace('T', ' ');
    const currEndDateStr = end.toISOString().slice(0, 19).replace('T', ' ');

    try {
        // 1. KPI Metrics (Current vs Previous)
        const [[currKpis]] = await pool.execute(`
            SELECT 
                SUM(total_amount) as revenue,
                COUNT(*) as orders,
                AVG(total_amount) as aov
            FROM orders 
            WHERE payment_status = 'Verified' AND created_at BETWEEN ? AND ?
        `, [currStartDateStr, currEndDateStr]);

        const [[prevKpis]] = await pool.execute(`
            SELECT 
                SUM(total_amount) as revenue,
                COUNT(*) as orders,
                AVG(total_amount) as aov
            FROM orders 
            WHERE payment_status = 'Verified' AND created_at BETWEEN ? AND ?
        `, [prevStartDateStr, prevEndDateStr]);

        // 2. Revenue Trends (current vs last period)
        const [currDaily] = await pool.execute(`
            SELECT DATE(created_at) as date, SUM(total_amount) as total
            FROM orders WHERE payment_status = 'Verified' AND created_at BETWEEN ? AND ?
            GROUP BY DATE(created_at) ORDER BY date ASC
        `, [currStartDateStr, currEndDateStr]);

        const [prevDaily] = await pool.execute(`
            SELECT DATE(created_at) as date, SUM(total_amount) as total
            FROM orders WHERE payment_status = 'Verified' AND created_at BETWEEN ? AND ?
            GROUP BY DATE(created_at) ORDER BY date ASC
        `, [prevStartDateStr, prevEndDateStr]);

        // 3. Category Breakdown
        const [categories] = await pool.execute(`
            SELECT c.category_name as label, SUM(oi.quantity * oi.unit_price) as value
            FROM order_items oi
            JOIN products p ON oi.product_id = p.product_id
            JOIN categories c ON p.category_id = c.category_id
            JOIN orders o ON oi.order_id = o.order_id
            WHERE o.payment_status = 'Verified' AND o.created_at BETWEEN ? AND ?
            GROUP BY c.category_id
        `, [currStartDateStr, currEndDateStr]);

        // 4. Top Products (with Image)
        const [topProducts] = await pool.execute(`
            SELECT p.name, p.image_url, SUM(oi.quantity * oi.unit_price) as revenue
            FROM order_items oi
            JOIN products p ON oi.product_id = p.product_id
            JOIN orders o ON oi.order_id = o.order_id
            WHERE o.payment_status = 'Verified' AND o.created_at BETWEEN ? AND ?
            GROUP BY p.product_id ORDER BY revenue DESC LIMIT 10
        `, [currStartDateStr, currEndDateStr]);

        // 5. Funnel Data
        const [[funnel]] = await pool.execute(`
            SELECT 
                COUNT(*) as placed,
                SUM(CASE WHEN status IN ('Processing', 'Shipped', 'Delivered') THEN 1 ELSE 0 END) as processed,
                SUM(CASE WHEN status IN ('Shipped', 'Delivered') THEN 1 ELSE 0 END) as shipped,
                SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) as delivered
            FROM orders WHERE created_at BETWEEN ? AND ?
        `, [currStartDateStr, currEndDateStr]);

        // 6. Recent Transactions
        const [recent] = await pool.execute(`
            SELECT 
                o.order_id, o.created_at, o.total_amount as amount, o.status, 
                u.name as customer,
                GROUP_CONCAT(p.name, ', ') as products
            FROM orders o
            JOIN users u ON o.user_id = u.user_id
            JOIN order_items oi ON o.order_id = oi.order_id
            JOIN products p ON oi.product_id = p.product_id
            WHERE o.created_at BETWEEN ? AND ?
            GROUP BY o.order_id ORDER BY o.created_at DESC LIMIT 50
        `, [currStartDateStr, currEndDateStr]);

        res.status(200).json({
            kpis: {
                revenue: { current: currKpis.revenue || 0, previous: prevKpis.revenue || 0 },
                orders: { current: currKpis.orders || 0, previous: prevKpis.orders || 0 },
                aov: { current: currKpis.aov || 0, previous: prevKpis.aov || 0 },
                conversion: { current: 5.8, previous: 5.2 } // Simulated
            },
            trends: { current: currDaily, previous: prevDaily },
            categories,
            topProducts,
            funnel,
            recent
        });

    } catch (err) {
        console.error('Unified Analytics Error:', err);
        res.status(500).json({ error: 'Failed gathering intelligence datasets.' });
    }
};
