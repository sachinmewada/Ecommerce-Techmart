/**
 * TechMart Cart Controller - Oceanic Flipkart Edition
 */

async function initCart() {
    renderCart();
    checkAuth();
}

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const listEl = document.getElementById('cartItemsList');
    const headerEl = document.getElementById('cartHeader');
    const countEl = document.getElementById('itemCount');
    const mrpEl = document.getElementById('totalMRP');
    const discountEl = document.getElementById('totalDiscount');
    const finalEl = document.getElementById('finalAmount');
    const savingsEl = document.getElementById('savingsAmount');
    const orderSection = document.getElementById('placeOrderSection');

    if (cart.length === 0) {
        // Keep the empty state defined in HTML
        orderSection.style.display = 'none';
        return;
    }

    orderSection.style.display = 'block';
    headerEl.textContent = `My Cart (${cart.length})`;
    countEl.textContent = cart.length;

    let totalMRP = 0;
    let totalFinal = 0;

    listEl.innerHTML = cart.map((item, index) => {
        const itemMRP = item.price * 1.3; // Simulated MRP
        totalMRP += itemMRP;
        totalFinal += item.price;

        return `
        <div class="cart-item">
            <div style="display:flex; flex-direction:column; align-items:center">
                <img src="${item.image || 'https://picsum.photos/200/200'}" class="cart-item-img">
                <div style="display:flex; align-items:center; gap:10px; margin-top:15px">
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    <input type="text" value="1" readonly style="width:30px; text-align:center; border:1px solid #e0e0e0">
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-info">
                <h4 style="font-size:16px; font-weight:400; margin-bottom:8px">${item.name}</h4>
                <p style="color:#878787; font-size:12px; margin-bottom:12px">Seller: TechMart Retail</p>
                <div style="display:flex; align-items:center; gap:10px">
                    <span style="font-size:18px; font-weight:700">₹${item.price.toLocaleString()}</span>
                    <span style="text-decoration:line-through; color:#878787; font-size:14px">₹${itemMRP.toLocaleString()}</span>
                    <span style="color:var(--fk-green); font-size:14px; font-weight:700">25% Off</span>
                </div>
                <div style="margin-top:20px; font-weight:700; cursor:pointer" onclick="removeItem(${index})">REMOVE</div>
            </div>
            <div style="font-size:14px">Delivery by Tue, Apr 28 | <span style="color:var(--fk-green)">FREE</span></div>
        </div>`;
    }).join('');

    mrpEl.textContent = `₹${totalMRP.toLocaleString()}`;
    discountEl.textContent = `-₹${(totalMRP - totalFinal).toLocaleString()}`;
    finalEl.textContent = `₹${totalFinal.toLocaleString()}`;
    savingsEl.textContent = `₹${(totalMRP - totalFinal).toLocaleString()}`;
}

window.removeItem = (index) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateGlobalCartCount();
};

function updateGlobalCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = cart.length;
}

function checkAuth() {
    const token = localStorage.getItem('accessToken');
    if (token) {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = user.name?.split(' ')[0] || 'Profile';
            loginBtn.onclick = () => window.location.href = '/profile.html';
        }
    }
}

window.proceedToCheckout = () => {
    window.location.href = '/checkout.html';
};

document.addEventListener('DOMContentLoaded', initCart);
