let inventoryData = [];
let metrics = {};
let activeProductId = null;
let logModalInstance = null;
let filterState = { search: '' };

document.addEventListener('DOMContentLoaded', async () => {
    // Initial Load
    await refreshInventory();
    
    // Global Search with Debounce
    const searchInput = document.getElementById('searchInventory');
    if (searchInput) {
        searchInput.addEventListener('input', window.TechUI.debounce((e) => {
            filterState.search = e.target.value.toLowerCase();
            renderTable();
        }, 300));
    }
    
    // Auto-refresh every 2 mins
    setInterval(refreshInventory, 120000);
});

async function refreshInventory() {
    try {
        const [data, metricsData] = await Promise.all([
            window.fetchAPI('/inventory'),
            window.fetchAPI('/inventory/metrics')
        ]);
        
        inventoryData = data;
        metrics = metricsData;
        
        renderSummary();
        renderAlertBanner();
        renderTable();
    } catch (err) {
        window.showToast('Failed to sync warehouse data.', 'error');
    }
}

function renderSummary() {
    const grid = document.getElementById('summaryGrid');
    if (!grid) return;
    grid.innerHTML = `
        <div class="inventory-card lift-hover">
            <div class="icon-box bg-blue-glow text-blue-400"><i class="fas fa-boxes"></i></div>
            <p class="text-secondary small fw-bold text-uppercase mb-1">Total SKUs</p>
            <div class="d-flex align-items-end gap-2">
                <h2 class="text-white fw-bold mb-0">${metrics.total_skus}</h2>
                <span class="trend-indicator trend-up"><i class="fas fa-caret-up"></i> ${metrics.trends.skus}</span>
            </div>
        </div>
        <div class="inventory-card lift-hover">
            <div class="icon-box bg-orange-glow text-orange-400"><i class="fas fa-exclamation-triangle"></i></div>
            <p class="text-secondary small fw-bold text-uppercase mb-1">Low Stock Items</p>
            <div class="d-flex align-items-end gap-2">
                <h2 class="text-white fw-bold mb-0">${metrics.low_stock}</h2>
                <span class="trend-indicator trend-down"><i class="fas fa-caret-down"></i> ${metrics.trends.low}</span>
            </div>
        </div>
        <div class="inventory-card lift-hover">
            <div class="icon-box bg-red-glow text-red-500"><i class="fas fa-times-circle"></i></div>
            <p class="text-secondary small fw-bold text-uppercase mb-1">Out of Stock</p>
            <div class="d-flex align-items-end gap-2">
                <h2 class="text-white fw-bold mb-0">${metrics.out_of_stock}</h2>
                <span class="trend-indicator trend-up"><i class="fas fa-caret-up"></i> ${metrics.trends.out}</span>
            </div>
        </div>
    `;
}

function renderAlertBanner() {
    const container = document.getElementById('alertBannerContainer');
    if (!container) return;
    if (metrics.out_of_stock > 0) {
        container.innerHTML = `
            <div class="alert-banner-inventory">
                <div class="d-flex align-items-center gap-3">
                    <i class="fas fa-radiation fa-spin fs-4"></i>
                    <div>
                        <strong class="fs-5">${metrics.out_of_stock} products are out of stock</strong>
                        <p class="mb-0 smaller opacity-75">Immediate restocking required to prevent revenue leakage.</p>
                    </div>
                </div>
                <button class="btn btn-light btn-sm fw-bold px-4 lift-hover" onclick="filterByOut()">View All</button>
            </div>
        `;
    } else {
        container.innerHTML = '';
    }
}

function renderTable() {
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const filtered = inventoryData.filter(p => {
        return p.name.toLowerCase().includes(filterState.search) || 
               p.category_name.toLowerCase().includes(filterState.search) ||
               p.product_id.toString().includes(filterState.search);
    });

    if (filtered.length === 0) {
        window.TechUI.renderEmptyState('inventoryTableBody', "No matching products found in the warehouse ledger.", "Restock Suggestion", "javascript:location.reload()");
        return;
    }

    filtered.forEach(p => {
        const status = getStockStatus(p.stock_quantity, p.low_stock_threshold);
        const percent = Math.min((p.stock_quantity / (p.low_stock_threshold * 3)) * 100, 100);
        const barClass = status.bar;

        tbody.insertAdjacentHTML('beforeend', `
            <tr class="table-row align-middle border-bottom border-border" onclick="openRestockPanel(${p.product_id})">
                <td class="ps-4">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${p.image_url || 'https://placehold.co/40x40/0A1628/F8FAFC'}" class="rounded" style="width:40px; height:40px; object-fit:cover;">
                        <div>
                            <p class="text-white fw-bold mb-0">${p.name}</p>
                            <span class="text-secondary smaller">${p.category_name}</span>
                        </div>
                    </div>
                </td>
                <td class="text-secondary small fw-bold">#${p.product_id}</td>
                <td>
                    <span class="fw-bold fs-5 ${p.stock_quantity <= p.low_stock_threshold ? 'text-red-500' : 'text-white'}">${p.stock_quantity}</span>
                    <span class="text-muted smaller ms-1">units</span>
                </td>
                <td class="text-secondary small fw-bold">${p.low_stock_threshold} units</td>
                <td><span class="badge-${status.color}">${status.label}</span></td>
                <td style="width: 180px;">
                    <div class="d-flex justify-content-between smaller mb-1">
                        <span class="text-secondary">${Math.round(percent)}% Capacity</span>
                    </div>
                    <div class="stock-bar-wrapper">
                        <div class="stock-bar-fill ${barClass}" style="width: ${percent}%"></div>
                    </div>
                </td>
                <td class="pe-4">
                    <div class="quick-update-group lift-hover" onclick="event.stopPropagation()">
                        <button class="quick-update-btn interact-pop" onclick="quickStockChange(${p.product_id}, -1)"><i class="fas fa-minus"></i></button>
                        <input type="number" class="quick-update-input" value="${p.stock_quantity}" id="stock-val-${p.product_id}" onkeydown="if(event.key==='Enter') saveQuickStock(${p.product_id})">
                        <button class="quick-update-btn interact-pop" onclick="quickStockChange(${p.product_id}, 1)"><i class="fas fa-plus"></i></button>
                        <button class="quick-update-save" onclick="saveQuickStock(${p.product_id})">SAVE</button>
                    </div>
                </td>
            </tr>
        `);
    });
}

function getStockStatus(stock, threshold) {
    if (stock === 0) return { label: 'Empty', color: 'danger', bar: 'stock-critical' };
    if (stock <= 5) return { label: 'Critical', color: 'danger', bar: 'stock-critical' };
    if (stock <= threshold) return { label: 'Low', color: 'warning', bar: 'stock-low' };
    return { label: 'Healthy', color: 'success', bar: 'stock-high' };
}

function quickStockChange(id, delta) {
    const input = document.getElementById(`stock-val-${id}`);
    let val = parseInt(input.value) || 0;
    input.value = Math.max(0, val + delta);
}

async function saveQuickStock(id) {
    const val = parseInt(document.getElementById(`stock-val-${id}`).value);
    
    try {
        await window.fetchAPI(`/inventory/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ stock_quantity: val })
        });
        
        window.showToast('Stock ledger synchronized.', 'success');
        await refreshInventory();
    } catch (err) {
        window.showToast(err.message, 'error');
    }
}

async function openRestockPanel(id) {
    activeProductId = id;
    const p = inventoryData.find(x => x.product_id === id);
    if (!p) return;

    document.getElementById('restockPanel').classList.add('show');
    document.getElementById('panelBackdrop').classList.add('show');

    // Populate Info
    document.getElementById('rpProductName').textContent = p.name;
    document.getElementById('rpCurrentStock').textContent = `${p.stock_quantity} units`;
    document.getElementById('rpCategory').textContent = p.category_name;

    // Fetch History
    try {
        const logs = await window.fetchAPI(`/inventory/${id}/logs`);
        renderRestockLogs(logs);
        
        // Simulating Projected Days: stock / avg daily sales (fallback to 2 units/day if none)
        // In a real app, I'd fetch sales rate from backend
        const projection = Math.floor(p.stock_quantity / 1.5);
        document.getElementById('rpProjection').textContent = projection > 0 ? `${projection} days` : 'Immediate exhaustion';
    } catch (e) { console.error(e); }
}

function closeRestockPanel() {
    document.getElementById('restockPanel').classList.remove('show');
    document.getElementById('panelBackdrop').classList.remove('show');
    activeProductId = null;
}

function renderRestockLogs(logs) {
    const container = document.getElementById('restockHistory');
    container.innerHTML = '';
    
    if (logs.length === 0) {
        container.innerHTML = '<p class="text-center text-muted py-4 smaller">No restock history recorded for this SKU.</p>';
        return;
    }

    logs.forEach(l => {
        container.insertAdjacentHTML('beforeend', `
            <div class="bg-navy-950 p-2 rounded border border-border mb-2">
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="text-green-500 fw-bold small">+ ${l.quantity_added} units</span>
                    <span class="text-secondary smaller">${new Date(l.created_at).toLocaleDateString()}</span>
                </div>
                <p class="text-white mb-0 smaller italic">"${l.notes || 'No notes provided'}"</p>
            </div>
        `);
    });
}

async function saveRestock() {
    if (!activeProductId) return;
    const qty = parseInt(document.getElementById('restockQty').value);
    const notes = document.getElementById('restockNotes').value;
    
    if (!qty || qty <= 0) return window.showToast('Invalid restock quantity.', 'warning');

    const p = inventoryData.find(x => x.product_id === activeProductId);
    const newTotal = p.stock_quantity + qty;

    try {
        await window.fetchAPI(`/inventory/${activeProductId}`, {
            method: 'PUT',
            body: JSON.stringify({ 
                stock_quantity: newTotal,
                notes: notes,
                is_restock: true
             })
        });

        window.showToast('Restock successful. Inventory ledger updated.', 'success');
        document.getElementById('restockQty').value = '';
        document.getElementById('restockNotes').value = '';
        await refreshInventory();
        await openRestockPanel(activeProductId); // Refresh panel
    } catch (err) {
        window.showToast(err.message, 'error');
    }
}

function exportLowStock() {
    window.showToast('Compiling low stock report...', 'info');
    const lowItems = inventoryData.filter(p => p.stock_quantity <= p.low_stock_threshold);
    
    if (lowItems.length === 0) return window.showToast('No low stock items found.', 'success');

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Product ID,Product Name,Category,Current Stock,Threshold\n";
    lowItems.forEach(p => {
        csvContent += `${p.product_id},${p.name},${p.category_name},${p.stock_quantity},${p.low_stock_threshold}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `restock_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
}

function filterByOut() {
    const outItems = inventoryData.filter(p => p.stock_quantity === 0);
    renderTable(outItems);
}
