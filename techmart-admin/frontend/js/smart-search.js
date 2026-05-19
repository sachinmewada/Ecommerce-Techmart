/**
 * TechMart AI Smart Search mapping natively
 */

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('globalSearch');
    const dropdown = document.getElementById('searchDropdown');
    
    if (!searchInput || !dropdown) return;

    let selectedIndex = -1;

    searchInput.addEventListener('input', debounce(async (e) => {
        const query = e.target.value.trim();
        if (query.length < 2) {
            dropdown.classList.add('d-none');
            return;
        }

        const data = await fetchSuggestions(query);
        renderSuggestions(data, query);
    }, 300));

    searchInput.addEventListener('keydown', (e) => {
        const items = dropdown.querySelectorAll('.suggestion-item');
        if (!items.length) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = (selectedIndex + 1) % items.length;
            updateSelection(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = (selectedIndex - 1 + items.length) % items.length;
            updateSelection(items);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            items[selectedIndex].click();
        }
    });

    async function fetchSuggestions(q) {
        try {
            const res = await fetch(`/api/products/search/suggest?q=${encodeURIComponent(q)}`);
            return await res.json();
        } catch (err) { return { products: [], categories: [] }; }
    }

    function renderSuggestions(data, query) {
        let html = '';

        if (data.categories && data.categories.length > 0) {
            html += `<div class="dropdown-section">
                <h6 class="dropdown-title">In Categories</h6>
                ${data.categories.map(c => `
                    <div class="suggestion-item p-2 cursor-pointer border-bottom-dim" onclick="window.location.href='products.html?category=${c.category_id}'">
                        <i class="fas fa-search text-muted me-2"></i> ${c.category_name} <span class="smaller text-muted">in TechMart</span>
                    </div>
                `).join('')}
            </div>`;
        }

        if (data.products && data.products.length > 0) {
            html += `<div class="dropdown-section">
                <h6 class="dropdown-title">Products</h6>
                ${data.products.map(p => `
                    <div class="suggestion-item p-2 cursor-pointer border-bottom-dim d-flex align-items-center gap-3" onclick="window.location.href='product-detail.html?id=${p.product_id}'">
                        <img 
                            src="${p.image_url || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop'}" 
                            width="30" height="30" class="rounded" 
                            alt="${p.name}" 
                            data-category="${p.category_name || 'electronics'}" 
                            onerror="this.src='https://picsum.photos/100/100?random=${p.product_id}'"
                        >
                        <div>
                            <div class="smaller fw-bold text-white text-truncate" style="max-width: 200px;">${p.name}</div>
                            <div class="smaller text-blue-400 fw-bold">₹${p.price.toLocaleString()}</div>
                        </div>
                    </div>
                `).join('')}
            </div>`;
        } else if (query.length >= 3) {
            html += `<div class="p-3 text-center smaller text-muted">No exact matches. Did you mean <span class="text-white fw-bold">iPhone</span>?</div>`;
        }

        if (data.trending) {
            html += `<div class="dropdown-section border-top">
                <h6 class="dropdown-title">Trending Search</h6>
                <div class="trending-tags">
                    ${data.trending.map(t => `<span class="trending-tag" onclick="window.location.href='products.html?search=${t}'">${t}</span>`).join('')}
                </div>
            </div>`;
        }

        dropdown.innerHTML = html;
        dropdown.classList.remove('d-none');
        selectedIndex = -1;
    }

    function updateSelection(items) {
        items.forEach((item, i) => {
            if (i === selectedIndex) {
                item.style.background = 'rgba(255,255,255,0.1)';
            } else {
                item.style.background = 'transparent';
            }
        });
    }

    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }
});
