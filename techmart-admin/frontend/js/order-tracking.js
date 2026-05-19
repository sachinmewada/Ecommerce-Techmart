/**
 * TechMart Order Tracking Logic mapping natively - Flipkart Edition
 */

const OrderTracking = {
    orderId: null,
    socket: null,

    init: async function () {
        const params = new URLSearchParams(window.location.search);
        this.orderId = params.get('id');

        if (!this.orderId) {
            window.location.href = 'my-orders.html';
            return;
        }

        await this.loadInitialData();
        this.initSocket();
    },

    loadInitialData: async function () {
        try {
            const res = await fetch(`/api/orders/${this.orderId}/track`);
            const data = await res.json();
            this.renderOrderDetails(data);
            this.updateStepper(data.status);
        } catch (err) { console.error(err); }
    },

    initSocket: function () {
        if (typeof io === 'undefined') return;
        this.socket = io();

        this.socket.on('connect', () => {
            this.socket.emit('join_order_room', this.orderId);
        });

        this.socket.on('order_status_updated', (data) => {
            this.updateStepper(data.status);
            if (window.showToast) window.showToast(`Order status updated to: ${data.status}`);
        });
    },

    renderOrderDetails: function (order) {
        document.getElementById('orderIdHeader').textContent = `Order ID: TM-${order.order_id.toString().padStart(5, '0')}`;
        const itemsList = document.getElementById('trackedItems');
        itemsList.innerHTML = order.items.map(item => `
            <div class="d-flex gap-3 mb-3 border-bottom pb-3">
                <img src="${item.image_url}" width="80" height="80" class="rounded border">
                <div>
                    <h6 class="text-dark fw-bold mb-1">${item.name}</h6>
                    <p class="smaller text-muted mb-0">Qty: ${item.quantity} | ₹${item.unit_price.toLocaleString()}</p>
                </div>
            </div>
        `).join('');
    },

    updateStepper: function (currentStatus) {
        const statuses = ['Pending', 'Packed', 'Shipped', 'Delivered'];
        const currentIndex = statuses.indexOf(currentStatus);

        statuses.forEach((status, idx) => {
            const stepEl = document.getElementById(`step-${status}`);
            if (!stepEl) return;
            stepEl.classList.remove('active', 'completed');
            if (idx <= currentIndex) stepEl.classList.add('active');
            if (idx < currentIndex) stepEl.classList.add('completed');
        });
    }
};

document.addEventListener('DOMContentLoaded', () => OrderTracking.init());
