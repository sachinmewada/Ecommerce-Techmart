/**
 * TechMart Products Controller - Oceanic Flipkart Edition
 */

let currentFilters = {
    cat: new URLSearchParams(window.location.search).get('cat') || 'all',
    search: new URLSearchParams(window.location.search).get('search') || '',
    price: 200000
};

async function initProducts() {
    await loadCategories();
    updateUIFromFilters();
    await fetchProducts();
}

async function loadCategories() {
    const container = document.getElementById('categoryFilters');
    if (!container) return;
    try {
        const res = await fetch('/api/products/categories');
        const categories = await res.json();
        
        container.innerHTML = categories.map(c => {
            return `
            <label class="filter-label">
                <input type="checkbox" onchange="toggleFilter('cat', '${c.category_name}')" value="${c.category_name}"> ${c.category_name}
            </label>
            `;
        }).join('');
    } catch (e) {
        console.error('Error loading categories:', e);
    }
}

async function fetchProducts() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('resultCount');
    grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px;"><i class="fas fa-spinner fa-spin fa-3x" style="color:var(--fk-blue)"></i></div>';

    try {
        let url = `/api/products?limit=150`;
        if (currentFilters.cat !== 'all') url += `&category=${encodeURIComponent(currentFilters.cat)}`;
        if (currentFilters.search) url += `&search=${encodeURIComponent(currentFilters.search)}`;
        if (currentFilters.price) url += `&maxPrice=${currentFilters.price}`;

        const res = await fetch(url);
        const products = await res.json();

        countEl.textContent = `(${products.length} results)`;
        
        if (products.length === 0) {
            grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px;"><h3>No products found</h3><p>Try adjusting your filters</p></div>';
            return;
        }

        grid.innerHTML = products.map(p => renderFlipkartCard(p)).join('');
    } catch (e) {
        console.error('Fetch Error:', e);
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: red;">Failed to load products.</div>';
    }
}

function renderFlipkartCard(p) {
    const img = p.image || `https://picsum.photos/seed/${p.id}/200/200`;
    const discount = p.discount || 25;
    const rating = p.rating || 4.2;
    
    return `
    <div class="deal-card" style="width:auto; border:1px solid #f0f0f0; padding:15px; border-radius:4px; text-align:left; background:#fff" onclick="window.location='/product-detail.html?id=${p.id}'">
        <div style="height:200px; display:flex; align-items:center; justify-content:center; margin-bottom:15px">
            <img src="${img}" style="max-height:100%; max-width:100%; object-fit:contain" onerror="this.src='https://picsum.photos/200/200?random=${p.id}'">
        </div>
        <h6 style="font-size:14px; font-weight:500; margin-bottom:8px; height:40px; overflow:hidden; line-height:1.4">${p.name}</h6>
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px">
            <span style="background:var(--fk-green); color:#fff; font-size:12px; padding:2px 6px; border-radius:2px; font-weight:700">${rating} ★</span>
            <span style="color:#878787; font-size:12px">(${(p.reviewCount || 150).toLocaleString()})</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px">
            <span style="font-size:18px; font-weight:700">₹${p.price.toLocaleString()}</span>
            <span style="text-decoration:line-through; font-size:13px; color:#878787">₹${(p.price * 1.3).toFixed(0).toLocaleString()}</span>
            <span style="color:var(--fk-green); font-size:13px; font-weight:700">${discount}% off</span>
        </div>
        <p style="font-size:12px; color:#212121; margin-top:8px">Free delivery</p>
    </div>`;
}

function updateUIFromFilters() {
    const title = document.getElementById('pageTitle');
    const bread = document.getElementById('breadcrumb');
    
    const displayCat = currentFilters.cat;
    
    title.innerHTML = `${currentFilters.cat === 'all' ? 'All Products' : displayCat} <span style="color:#878787; font-size:13px; font-weight:400" id="resultCount">(0 results)</span>`;
    bread.textContent = `Home > ${displayCat}`;
    
    // Sync checkboxes
    document.querySelectorAll('#categoryFilters input').forEach(input => {
        input.checked = (input.value === currentFilters.cat);
    });
}

window.toggleFilter = (type, val) => {
    if (currentFilters.cat === val) {
        currentFilters.cat = 'all';
    } else {
        currentFilters.cat = val;
    }
    fetchProducts();
    updateUIFromFilters();
};

window.updatePrice = (val) => {
    currentFilters.price = val;
    fetchProducts();
};

window.clearFilters = () => {
    currentFilters = { cat: 'all', search: '', price: 200000 };
    document.querySelectorAll('#categoryFilters input').forEach(i => i.checked = false);
    fetchProducts();
    updateUIFromFilters();
};

window.toggleMobileFilters = () => {
    const sidebar = document.getElementById('filterSidebar');
    const text = document.getElementById('mobileFilterToggleText');
    if (sidebar) {
        sidebar.classList.toggle('expanded');
        if (text) {
            text.textContent = sidebar.classList.contains('expanded') ? '(Tap to collapse)' : '(Tap to expand)';
        }
    }
};

document.addEventListener('DOMContentLoaded', initProducts);
