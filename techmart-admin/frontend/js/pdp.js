/**
 * TechMart Product Detail Controller - Oceanic Flipkart Edition
 */

async function initPDP() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    if (!id) {
        window.location.href = '/';
        return;
    }

    await fetchProductDetails(id);
    checkAuth();
}

async function fetchProductDetails(id) {
    try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const p = await res.json();

        // Populate UI
        document.title = `${p.name} — TechMart`;
        document.getElementById('productBrand').textContent = p.brand || 'TechMart Premium';
        document.getElementById('productTitle').textContent = p.name;
        document.getElementById('mainImg').src = p.image || p.images?.[0] || 'https://picsum.photos/400/400';
        document.getElementById('productPrice').textContent = `₹${p.price.toLocaleString()}`;
        document.getElementById('productOriginal').textContent = `₹${(p.price * 1.3).toFixed(0).toLocaleString()}`;
        document.getElementById('productDiscount').textContent = `${p.discount || 25}% off`;
        document.getElementById('productRating').textContent = `${p.rating || 4.2} ★`;
        document.getElementById('reviewCount').textContent = `${(p.reviewCount || 1240).toLocaleString()} Ratings & 150 Reviews`;

        // Render Specs
        const specTable = document.getElementById('specTable');
        const specs = p.specifications || { "Brand": p.brand, "Model": p.name, "Category": p.category };
        
        specTable.innerHTML = Object.entries(specs).map(([key, val]) => `
            <tr>
                <td class="spec-label">${key}</td>
                <td style="font-weight:500">${val}</td>
            </tr>
        `).join('');

    } catch (e) {
        console.error('PDP Error:', e);
        document.querySelector('.pdp-container').innerHTML = '<div style="text-align:center; padding:100px; width:100%"><h2>Product not found</h2><a href="/">Return to Home</a></div>';
    }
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

window.addToCart = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    try {
        const res = await fetch(`/api/products/${id}`);
        const p = await res.json();
        
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push({
            id: p.id,
            name: p.name,
            price: p.price,
            image: p.image || p.images?.[0],
            brand: p.brand
        });
        
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Product added to cart!');
        
        // Update global cart count
        const countEl = document.getElementById('cartCount');
        if (countEl) countEl.textContent = cart.length;
    } catch(e) {
        console.error('Add to cart error:', e);
        alert('Failed to add to cart');
    }
};

window.buyNow = () => {
    // Navigate directly to checkout or cart
    window.location.href = '/cart.html';
};

document.addEventListener('DOMContentLoaded', initPDP);
