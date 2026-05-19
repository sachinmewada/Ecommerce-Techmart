let unifiedData = null;
let charts = {
    revenue: null,
    category: null,
    products: null,
    funnel: null
};

document.addEventListener('DOMContentLoaded', async () => {
    // Initial fetch for last 30 days
    await updateAnalytics('30');
});

async function updateAnalytics(period) {
    const pills = document.querySelectorAll('.date-pill');
    pills.forEach(p => {
        if (p.getAttribute('onclick').includes(period)) p.classList.add('active');
        else p.classList.remove('active');
    });

    showSkeletons();

    try {
        let startDate, endDate;
        const now = new Date();
        const end = now.toISOString().split('T')[0];
        
        const start = new Date();
        if (period === '1') start.setDate(now.getDate() - 1);
        else if (period === '7') start.setDate(now.getDate() - 7);
        else if (period === '30') start.setDate(now.getDate() - 30);
        else return; // Custom handled if needed

        startDate = start.toISOString().split('T')[0];
        endDate = end;

        const data = await window.fetchAPI(`/reports/analytics?startDate=${startDate}&endDate=${endDate}`);
        unifiedData = data;

        hideSkeletons();
        renderKPIs(data.kpis);
        renderRevenueChart(data.trends);
        renderCategoryChart(data.categories);
        renderProductChart(data.topProducts);
        renderFunnelChart(data.funnel);
        renderTransactionTable(data.recent);

    } catch (err) {
        window.showToast('Analytics synchronization failed.', 'error');
    }
}

function showSkeletons() {
    const kpiValues = document.querySelectorAll('.kpi-metric-card .value');
    kpiValues.forEach(v => v.innerHTML = '<div class="skeleton-pulse skeleton-value"></div>');
    
    const chartAreas = document.querySelectorAll('.chart-canvas-wrapper');
    chartAreas.forEach(a => a.classList.add('loading'));
}

function hideSkeletons() {
    const chartAreas = document.querySelectorAll('.chart-canvas-wrapper');
    chartAreas.forEach(a => a.classList.remove('loading'));
}

function renderKPIs(kpis) {
    animateNumber('valRevenue', kpis.revenue.current, '$');
    renderTrend('trendRevenue', kpis.revenue.current, kpis.revenue.previous);

    animateNumber('valOrders', kpis.orders.current, '');
    renderTrend('trendOrders', kpis.orders.current, kpis.orders.previous);

    animateNumber('valAOV', kpis.aov.current, '$');
    renderTrend('trendAOV', kpis.aov.current, kpis.aov.previous);

    animateNumber('valConv', kpis.conversion.current, '', '%');
    renderTrend('trendConv', kpis.conversion.current, kpis.conversion.previous);
}

function renderTrend(id, curr, prev) {
    const el = document.getElementById(id);
    if (prev === 0) {
        el.innerHTML = '<i class="fas fa-minus"></i> 0%';
        el.className = 'trend-badge';
        return;
    }
    const diff = ((curr - prev) / prev) * 100;
    const isUp = diff >= 0;
    el.innerHTML = `<i class="fas fa-caret-${isUp ? 'up' : 'down'}"></i> ${Math.abs(diff).toFixed(1)}%`;
    el.className = `trend-badge ${isUp ? 'up' : 'down'}`;
}

function animateNumber(id, target, prefix = '', suffix = '') {
    const el = document.getElementById(id);
    let start = 0;
    const duration = 1000;
    const startTime = performance.now();

    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (target - start) * progress;
        
        if (target > 1000) el.textContent = prefix + (current/1000).toFixed(1) + 'k' + suffix;
        else if (target % 1 !== 0) el.textContent = prefix + current.toFixed(2) + suffix;
        else el.textContent = prefix + Math.floor(current) + suffix;

        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = prefix + (target >= 1000 ? (target/1000).toFixed(1) + 'k' : (target % 1 !== 0 ? target.toFixed(2) : target)) + suffix;
    }
    requestAnimationFrame(update);
}

function renderRevenueChart(trends) {
    const ctx = document.getElementById('chartRevenue').getContext('2d');
    if (charts.revenue) charts.revenue.destroy();

    const currLabels = trends.current.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    const currValues = trends.current.map(d => d.total);
    const prevValues = trends.previous.map(d => d.total);

    charts.revenue = new Chart(ctx, {
        type: 'line',
        data: {
            labels: currLabels,
            datasets: [
                {
                    label: 'Current Period',
                    data: currValues,
                    borderColor: '#2563EB',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6
                },
                {
                    label: 'Previous Period',
                    data: prevValues,
                    borderColor: 'rgba(148, 163, 184, 0.3)',
                    borderDash: [5, 5],
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }
            ]
        },
        options: {
            interaction: { intersect: false, mode: 'index' },
            plugins: { legend: { display: false } },
            scales: {
                y: { display: false },
                x: { grid: { display: false }, ticks: { color: '#94A3B8', font: { size: 10 } } }
            }
        }
    });
}

function renderCategoryChart(categories) {
    const ctx = document.getElementById('chartCategory').getContext('2d');
    if (charts.category) charts.category.destroy();

    charts.category = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories.map(c => c.label),
            datasets: [{
                data: categories.map(c => c.value),
                backgroundColor: ['#2563EB', '#F97316', '#10B981', '#F59E0B', '#3B82F6'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            cutout: '75%',
            plugins: { 
                legend: { 
                    position: 'bottom', 
                    labels: { color: '#94A3B8', boxWidth: 12, padding: 20, font: { size: 11 } } 
                } 
            }
        }
    });
}

function renderProductChart(products) {
    const ctx = document.getElementById('chartProducts').getContext('2d');
    if (charts.products) charts.products.destroy();

    charts.products = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: products.map(p => p.name),
            datasets: [{
                label: 'Revenue',
                data: products.map(p => p.revenue),
                backgroundColor: '#F97316',
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
                x: { display: false },
                y: { ticks: { color: '#F8FAFC', font: { weight: 'bold', size: 11 } }, grid: { display: false } }
            }
        }
    });
}

function renderFunnelChart(funnel) {
    const ctx = document.getElementById('chartFunnel').getContext('2d');
    if (charts.funnel) charts.funnel.destroy();

    const data = [funnel.placed, funnel.processed, funnel.shipped, funnel.delivered];
    const labels = ['Placed', 'Processed', 'Shipped', 'Delivered'];
    
    // Custom funnel visualization using centered horizontal bars with varying widths
    charts.funnel = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: (ctx) => {
                    const colors = ['#2563EB', '#3B82F6', '#60A5FA', '#10B981'];
                    return colors[ctx.dataIndex];
                },
                borderRadius: 20,
                barThickness: 30
            }]
        },
        options: {
            indexAxis: 'y',
            plugins: { 
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (item) => {
                            const val = item.raw;
                            const prev = data[item.dataIndex - 1];
                            const pct = prev ? ((val/prev)*100).toFixed(0) + '% retention' : '100% start';
                            return `${val} orders (${pct})`;
                        }
                    }
                }
            },
            scales: {
                x: { display: false },
                y: { grid: { display: false }, ticks: { color: '#94A3B8' } }
            }
        }
    });
}

function renderTransactionTable(orders) {
    const tbody = document.getElementById('tableRecentTransactions');
    if (orders.length === 0) {
        window.TechUI.renderEmptyState('tableRecentTransactions', "No transactions recorded for this period.", "Reset View", "javascript:location.reload()");
        return;
    }

    orders.forEach(o => {
        const date = new Date(o.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const badgeClass = o.status === 'Delivered' ? 'green' : (o.status === 'Shipped' ? 'purple' : 'blue');
        
        tbody.insertAdjacentHTML('beforeend', `
            <tr class="table-row align-middle border-border border-bottom lift-hover">
                <td class="ps-4 text-secondary small fw-bold">${date}</td>
                <td class="text-white fw-bold">#${o.order_id}</td>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <div class="avatar-circle">${o.customer.charAt(0)}</div>
                        <span class="text-white small">${o.customer}</span>
                    </div>
                </td>
                <td class="text-secondary smaller" style="max-width: 250px;">${o.products}</td>
                <td class="text-white fw-bold">$${o.amount.toFixed(2)}</td>
                <td class="pe-4"><span class="badge-${badgeClass}">${o.status}</span></td>
            </tr>
        `);
    });
}

function exportExcel() {
    window.showToast('Generating intelligence report...', 'info');
    if (!unifiedData) return;
    
    let csv = 'Order ID,Date,Customer,Products,Amount,Status\n';
    unifiedData.recent.forEach(o => {
        csv += `${o.order_id},${o.created_at},"${o.customer}","${o.products}",${o.amount},${o.status}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TechMart_Analytics_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
}
