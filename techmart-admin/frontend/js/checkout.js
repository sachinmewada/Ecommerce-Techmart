/**
 * TechMart Checkout Controller - Premium Edition
 */

const Checkout = {
    cart: [],

    init: async function() {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            window.location.href = '/login.html?return=checkout.html';
            return;
        }

        this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (this.cart.length === 0) {
            window.location.href = '/cart.html';
            return;
        }

        this.renderOrderSummary();
        this.renderPriceDetails();
    },

    renderOrderSummary: function() {
        const listEl = document.getElementById('checkoutItemsList');
        if (!listEl) return;

        listEl.innerHTML = this.cart.map(item => `
            <div style="display:flex; gap:20px; padding:20px 0; border-bottom:1px solid #f0f0f0">
                <img src="${item.image}" style="width:80px; height:80px; object-fit:contain">
                <div style="flex:1">
                    <h4 style="font-size:16px; font-weight:400">${item.name}</h4>
                    <p style="color:#878787; font-size:14px; margin-top:5px">Seller: TechMart Retail</p>
                    <div style="margin-top:10px; font-size:18px; font-weight:800">₹${item.price.toLocaleString()}</div>
                </div>
                <div style="font-size:14px; color:#212121">Delivery by Tomorrow | <span style="color:var(--fk-green)">FREE</span></div>
            </div>
        `).join('');
    },

    renderPriceDetails: function() {
        let total = 0;
        this.cart.forEach(item => total += item.price);

        document.getElementById('itemCount').textContent = this.cart.length;
        document.getElementById('subtotal').textContent = `₹${total.toLocaleString()}`;
        document.getElementById('totalAmount').textContent = `₹${total.toLocaleString()}`;
    },

    placeOrder: async function() {
        console.log('--- PLACING ORDER ---');
        try {
            const token = localStorage.getItem('accessToken');
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    items: this.cart.map(i => ({ product_id: i.id, quantity: 1 })),
                    shipping_address: '123, Tech Tower, Silicon Valley, Bangalore, Karnataka - 560001',
                    delivery_method: 'Standard'
                })
            });

            if (res.status === 401) {
                alert('Your session has expired. Please login again.');
                localStorage.removeItem('accessToken');
                window.location.href = '/login.html?return=checkout.html';
                return;
            }

            if (res.ok) {
                const data = await res.json();
                console.log('Order Placed Success:', data);
                localStorage.removeItem('cart'); 
                window.location.href = '/order-success.html';
            } else {
                const err = await res.json();
                alert(err.error || 'Failed to place order');
            }
        } catch (e) {
            console.error('CRITICAL ORDER ERROR:', e);
            alert('Something went wrong. Please check your connection.');
        }
    }
};

window.placeOrder = () => Checkout.placeOrder();
document.addEventListener('DOMContentLoaded', () => Checkout.init());
