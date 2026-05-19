document.addEventListener('DOMContentLoaded', async () => {
    // 1. Layout Interactions: Navbar Blur on Scroll
    const navbar = document.querySelector('.navbar-fixed');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // 2. Chart Default Configurations
    Chart.defaults.color = '#94A3B8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    
    const sparklineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
        elements: { point: { radius: 0 }, line: { tension: 0.4, borderWidth: 2 } }
    };

    const initSparkline = (id, color, data) => {
        return new Chart(document.getElementById(id), {
            type: 'line',
            data: {
                labels: data.map((_, i) => i),
                datasets: [{
                    data: data,
                    borderColor: color,
                    fill: false
                }]
            },
            options: sparklineOptions
        });
    };

    try {
        const [inventoryReport, salesReport, lowStock, orders] = await Promise.all([
            window.fetchAPI('/reports/inventory'),
            window.fetchAPI('/reports/sales'),
            window.fetchAPI('/inventory/low-stock'),
            window.fetchAPI('/orders')
        ]);
        
        // 3. Populate Summary Cards
        document.getElementById('totalProductsCount').textContent = inventoryReport.stock_levels.length;
        document.getElementById('totalOrdersCount').textContent = orders.length;
        document.getElementById('totalRevenue').textContent = `₹${parseFloat(salesReport.total_sales).toLocaleString()}`;
        document.getElementById('lowStockCount').textContent = lowStock.length;

        // 4. Initialize Sparklines (Mocking trend for visual polish)
        initSparkline('revSparkline', '#3B82F6', [10, 25, 45, 30, 60, 50, 85]);
        initSparkline('ordSparkline', '#F97316', [40, 50, 45, 60, 70, 65, 90]);
        initSparkline('prodSparkline', '#10B981', [30, 40, 35, 45, 40, 50, 48]);
        initSparkline('custSparkline', '#8B5CF6', [20, 35, 50, 45, 65, 75, 95]);

        // 5. Main Revenue Chart
        const revCtx = document.getElementById('revenueTrendChart').getContext('2d');
        const revenueGradient = revCtx.createLinearGradient(0, 0, 0, 300);
        revenueGradient.addColorStop(0, 'rgba(37, 99, 235, 0.2)');
        revenueGradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

        new Chart(revCtx, {
            type: 'line',
            data: {
                labels: salesReport.daily_sales.map(d => new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })),
                datasets: [{
                    label: 'Revenue',
                    data: salesReport.daily_sales.map(d => d.daily_total),
                    borderColor: '#2563EB',
                    backgroundColor: revenueGradient,
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#2563EB',
                    pointBorderColor: '#0F2040',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { maxRotation: 0 } },
                    y: { 
                        grid: { color: 'rgba(37, 99, 235, 0.05)' },
                        ticks: { callback: value => '₹' + value / 1000 + 'k' }
                    }
                }
            }
        });

        // 6. Order Status Donut
        const statusCounts = orders.reduce((acc, o) => {
            acc[o.status] = (acc[o.status] || 0) + 1;
            return acc;
        }, {});

        const donutData = {
            labels: Object.keys(statusCounts),
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: ['#10B981', '#3B82F6', '#F97316', '#F59E0B', '#EF4444'],
                borderWidth: 0,
                hoverOffset: 15
            }]
        };

        new Chart(document.getElementById('orderStatusChart'), {
            type: 'doughnut',
            data: donutData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: { legend: { display: false } }
            }
        });

        // Render Legend
        const legendContainer = document.getElementById('chartLegend');
        donutData.labels.forEach((label, i) => {
            const color = donutData.datasets[0].backgroundColor[i];
            const count = donutData.datasets[0].data[i];
            legendContainer.insertAdjacentHTML('beforeend', `
                <div class="d-flex align-items-center justify-content-between mb-2">
                    <div class="d-flex align-items-center gap-2">
                        <div style="width:10px; height:10px; border-radius:3px; background:${color};"></div>
                        <span class="text-secondary small">${label}</span>
                    </div>
                    <span class="text-white fw-bold small">${count}</span>
                </div>
            `);
        });

        // 7. Recent Orders Table
        const ordersBody = document.getElementById('recentOrdersBody');
        ordersBody.innerHTML = '';
        orders.slice(0, 10).forEach(o => {
            let badgeClass = 'badge-info';
            if(o.status === 'Delivered') badgeClass = 'badge-success';
            else if(o.status === 'Processing') badgeClass = 'badge-warning';
            else if(o.status === 'Cancelled') badgeClass = 'badge-danger';
            
            ordersBody.insertAdjacentHTML('beforeend', `
                <tr class="table-row">
                    <td class="ps-4 fw-bold text-secondary">#${o.order_id}</td>
                    <td class="text-white">${o.customer_name}</td>
                    <td class="fw-bold text-white">₹${parseFloat(o.total_amount).toLocaleString()}</td>
                    <td><span class="${badgeClass}">${o.status}</span></td>
                    <td class="text-secondary small">${new Date(o.created_at).toLocaleDateString()}</td>
                    <td class="pe-4 text-end">
                        <button class="btn btn-sm btn-secondary" style="font-size: 10px;">VIEW</button>
                    </td>
                </tr>
            `);
        });

        // 8. Low Stock Alerts
        const lowStockList = document.getElementById('lowStockList');
        lowStockList.innerHTML = '';
        lowStock.slice(0, 6).forEach(item => {
            const stockPct = Math.min((item.stock_quantity / 100) * 100, 100); // Assuming 100 as basic denom
            const barColor = item.stock_quantity < 5 ? 'bg-red-500' : 'bg-yellow-500';
            
            lowStockList.insertAdjacentHTML('beforeend', `
                <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <span class="text-white small fw-medium text-truncate" style="max-width: 70%;">${item.name}</span>
                        <span class="text-secondary small">${item.stock_quantity} left</span>
                    </div>
                    <div class="progress" style="height: 6px;">
                        <div class="progress-bar ${barColor}" style="width: ${stockPct}%"></div>
                    </div>
                </div>
            `);
        });

    } catch (err) {
        window.showToast(err.message, 'error');
    }
});
