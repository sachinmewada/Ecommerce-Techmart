let allOrders = [];
let selectedOrderIds = new Set();
let activeOrderId = null;
let currentStatusFilter = 'All';
let bulkStatusModalInstance = null;

// Filter State
let filterState = {
    search: '',
    from: '',
    to: ''
};

document.addEventListener('DOMContentLoaded', async () => {
    bulkStatusModalInstance = new bootstrap.Modal(document.getElementById('bulkStatusModal'));
    
    // Status Tab Listeners
    document.querySelectorAll('.status-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.status-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentStatusFilter = e.target.getAttribute('data-status');
            updateDisplay();
        });
    });

    // Global Search with Debounce
    const searchInput = document.getElementById('globalOrderSearch');
    searchInput.addEventListener('input', window.TechUI.debounce((e) => {
        filterState.search = e.target.value.toLowerCase();
        updateDisplay();
    }, 300));

    // Select All
    document.getElementById('selectAllOrders').addEventListener('change', (e) => {
        const isChecked = e.target.checked;
        const visibleOrders = getFilteredOrders();
        if (isChecked) {
            visibleOrders.forEach(o => selectedOrderIds.add(o.order_id));
        } else {
            selectedOrderIds.clear();
        }
        updateBulkBar();
        updateDisplay();
    });

    await loadOrders();
});

async function loadOrders() {
    try {
        allOrders = await window.fetchAPI('/orders');
        updateDisplay();
    } catch (err) {
        window.showToast(err.message, 'error');
    }
}

function getFilteredOrders() {
    return allOrders.filter(o => {
        const matchesStatus = currentStatusFilter === 'All' || o.status === currentStatusFilter;
        const matchesSearch = !filterState.search || 
                             o.order_id.toString().includes(filterState.search) || 
                             o.customer_name.toLowerCase().includes(filterState.search) ||
                             (o.item_summary && o.item_summary.toLowerCase().includes(filterState.search));
        
        let matchesDate = true;
        if (filterState.from && filterState.to) {
            const orderDate = new Date(o.created_at).toISOString().split('T')[0];
            matchesDate = orderDate >= filterState.from && orderDate <= filterState.to;
        }

        return matchesStatus && matchesSearch && matchesDate;
    });
}

function updateDisplay() {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';

    const filtered = getFilteredOrders();

    filtered.forEach(o => {
        const initials = o.customer_name.split(' ').map(n => n[0]).join('').toUpperCase();
        const subtotal = parseFloat(o.total_amount);
        const statusClass = getStatusClass(o.status);
        const dateStr = new Date(o.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        const isSelected = selectedOrderIds.has(o.order_id);

        const row = `
            <tr class="table-row ${isSelected ? 'bg-blue-glow' : ''}" onclick="openSidePanel(${o.order_id})">
                <td class="ps-4" onclick="handleRowCheck(event, ${o.order_id})">
                    <input type="checkbox" class="form-check-input" ${isSelected ? 'checked' : ''}>
                </td>
                <td><span class="text-blue-400 fw-bold">#TM-${o.order_id.toString().padStart(5, '0')}</span></td>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <div class="avatar-circle">${initials}</div>
                        <span class="text-white fw-semibold">${o.customer_name}</span>
                    </div>
                </td>
                <td>
                    <div class="text-white fw-bold">₹${subtotal.toLocaleString()}</div>
                    <div class="text-secondary smaller text-truncate" style="max-width: 180px;" title="${o.item_summary}">
                        <i class="fas fa-box me-1 smaller"></i> ${o.item_count} items: ${o.item_summary}
                    </div>
                </td>
                <td><span class="text-${o.payment_status === 'Verified' ? 'green-500' : 'orange-400'} smaller fw-bold"><i class="fas fa-${o.payment_status === 'Verified' ? 'check-circle' : 'clock'} me-1"></i>${o.payment_status}</span></td>
                <td><span class="badge-${statusClass}">${o.status}</span></td>
                <td class="text-secondary smaller">${dateStr}</td>
                <td class="text-end pe-4">
                    <button class="btn btn-sm btn-secondary py-1 px-3 lift-hover">Manage</button>
                </td>
            </tr>
        `;
        tbody.insertAdjacentHTML('beforeend', row);
    });

    if (filtered.length === 0) {
        window.TechUI.renderEmptyState('ordersTableBody', "No orders found for the current search or status filter.", "Clear Filters", "javascript:location.reload()");
        return;
    }
}

function handleRowCheck(event, id) {
    event.stopPropagation();
    if (selectedOrderIds.has(id)) selectedOrderIds.delete(id);
    else selectedOrderIds.add(id);
    updateBulkBar();
    updateDisplay();
}

function updateBulkBar() {
    const bar = document.getElementById('bulkActionBar');
    const count = selectedOrderIds.size;
    document.getElementById('selectedOrderCount').textContent = count;
    if (count > 0) bar.classList.add('show');
    else bar.classList.remove('show');
}

function clearOrderSelection() {
    selectedOrderIds.clear();
    document.getElementById('selectAllOrders').checked = false;
    updateBulkBar();
    updateDisplay();
}

async function openSidePanel(id) {
    activeOrderId = id;
    document.getElementById('orderSidePanel').classList.add('show');
    document.getElementById('panelBackdrop').classList.add('show');
    
    try {
        const details = await window.fetchAPI(`/orders/${id}`);
        populatePanel(details);
    } catch (err) {
        window.showToast(err.message, 'error');
        closeSidePanel();
    }
}

function closeSidePanel() {
    document.getElementById('orderSidePanel').classList.remove('show');
    document.getElementById('panelBackdrop').classList.remove('show');
    activeOrderId = null;
}

function populatePanel(o) {
    document.getElementById('panelOrderId').textContent = `Order #TM-${o.order_id.toString().padStart(5, '0')}`;
    document.getElementById('panelOrderDate').textContent = new Date(o.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    document.getElementById('panelCustomerName').textContent = o.customer_name;
    document.getElementById('panelCustomerEmail').textContent = o.customer_email;
    document.getElementById('panelCustomerAvatar').textContent = o.customer_name.split(' ').map(n => n[0]).join('').toUpperCase();
    
    // Timeline update
    updateTimeline(o.status);

    // Items
    const list = document.getElementById('panelItemList');
    list.innerHTML = '';
    o.items.forEach(item => {
        list.insertAdjacentHTML('beforeend', `
            <div class="d-flex align-items-center gap-3 bg-navy-950 p-2 rounded border border-border">
                <img src="${item.image_url || 'https://placehold.co/50x50/0A1628/F8FAFC'}" class="rounded" style="width:48px; height:48px; object-fit:cover;">
                <div class="flex-grow-1">
                    <p class="text-white mb-0 small fw-bold">${item.product_name}</p>
                    <p class="text-secondary mb-0 smaller">Qty: ${item.quantity} × ₹${parseFloat(item.unit_price).toLocaleString()}</p>
                </div>
                <div class="text-blue-400 fw-bold small">₹${(item.quantity * item.unit_price).toLocaleString()}</div>
            </div>
        `);
    });

    // Totals (Simplified Calc)
    const grand = parseFloat(o.total_amount);
    const sub = grand / 1.18;
    const gst = grand - sub;
    
    document.getElementById('sumSubtotal').textContent = `₹${sub.toLocaleString(undefined, {maximumFractionDigits: 2})}`;
    document.getElementById('sumGST').textContent = `₹${gst.toLocaleString(undefined, {maximumFractionDigits: 2})}`;
    document.getElementById('sumGrand').textContent = `₹${grand.toLocaleString()}`;
}

function updateTimeline(status) {
    const stages = ['Pending', 'Processing', 'Shipped', 'Delivered'];
    const currentIdx = stages.indexOf(status);
    
    stages.forEach((s, i) => {
        const el = document.getElementById(`step-${s}`);
        el.classList.remove('completed', 'active');
        if (i < currentIdx) el.classList.add('completed');
        if (i === currentIdx) el.classList.add('active');
    });
}

async function updateCurrentOrderStatus() {
    if (!activeOrderId) return;
    const nextStatus = document.getElementById('nextStatusSelect').value;
    if (!nextStatus) return window.showToast('Please select a target status.', 'warning');

    const btn = document.getElementById('updateStatusBtn');
    try {
        btn.disabled = true;
        await window.fetchAPI(`/orders/${activeOrderId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status: nextStatus })
        });
        window.showToast(`Order status updated to ${nextStatus}.`, 'success');
        
        // Refresh panel and table
        const details = await window.fetchAPI(`/orders/${activeOrderId}`);
        populatePanel(details);
        await loadOrders();
    } catch (err) {
        window.showToast(err.message, 'error');
    } finally {
        btn.disabled = false;
    }
}

function openBulkStatusModal() {
    document.getElementById('bulkCountSpan').textContent = selectedOrderIds.size;
    bulkStatusModalInstance.show();
}

async function executeBulkStatusUpdate() {
    const status = document.getElementById('bulkStatusInput').value;
    try {
        window.showToast(`Batch processing ${selectedOrderIds.size} orders...`, 'info');
        for (let id of selectedOrderIds) {
            try {
                await window.fetchAPI(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
            } catch (e) { console.error(`Failed order ${id}:`, e); }
        }
        window.showToast('Bulk update cycle complete.', 'success');
        bulkStatusModalInstance.hide();
        clearOrderSelection();
        await loadOrders();
    } catch (err) {
        window.showToast(err.message, 'error');
    }
}

function applyFilters() {
    filterState.from = document.getElementById('dateFrom').value;
    filterState.to = document.getElementById('dateTo').value;
    updateDisplay();
}

function getStatusClass(status) {
    switch (status) {
        case 'Pending': return 'warning';
        case 'Processing': return 'info';
        case 'Shipped': return 'info';
        case 'Delivered': return 'success';
        case 'Cancelled': return 'danger';
        default: return 'secondary';
    }
}

function exportOrders() {
    window.showToast('Generating report snapshot...', 'info');
    // Simulated export
}
