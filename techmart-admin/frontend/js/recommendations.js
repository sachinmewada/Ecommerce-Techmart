/**
 * TechMart AI Recommendation Engine mapping natively
 */

const Recommender = {
    init: function() {
        this.trackRecentView();
        const pdpId = new URLSearchParams(window.location.search).get('id');
        if (pdpId) {
            this.loadSimilar(pdpId);
            this.loadAccessories(pdpId);
        }
        this.renderRecentlyViewed();
    },

    trackRecentView: function() {
        const pdpId = new URLSearchParams(window.location.search).get('id');
        if (!pdpId) return;

        let viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
        viewed = [pdpId, ...viewed.filter(id => id !== pdpId)].slice(0, 8);
        localStorage.setItem('recentlyViewed', JSON.stringify(viewed));
    },

    loadSimilar: async function(id) {
        const container = document.getElementById('similarProducts');
        if (!container) return;

        try {
            const res = await fetch(`/api/products/similar/${id}`);
            const products = await res.json();
            this.renderGrid(container, products, 'Similar Products');
        } catch (err) { console.error(err); }
    },

    loadAccessories: async function(id) {
        const container = document.getElementById('accessoryProducts');
        if (!container) return;

        try {
            // First get product to know category
            const pRes = await fetch(`/api/products/${id}`);
            const product = await pRes.json();
            
            const res = await fetch(`/api/products/accessories/${product.category_id}`);
            const accessories = await res.json();
            this.renderGrid(container, accessories, 'Complete Your Setup');
        } catch (err) { console.error(err); }
    },

    renderRecentlyViewed: async function() {
        const container = document.getElementById('recentlyViewed');
        if (!container) return;

        const ids = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
        if (ids.length === 0) return;

        try {
            // Fetch multiple products by ID
            const products = await Promise.all(ids.map(async id => {
                const res = await fetch(`/api/products/${id}`);
                return res.ok ? await res.json() : null;
            }));
            
            this.renderGrid(container, products.filter(p => p !== null), 'Recently Viewed');
        } catch (err) { console.error(err); }
    },

    renderGrid: function(container, products, title) {
        if (!products.length) return;
        
        container.innerHTML = `
            <div class="mt-5">
                <h5 class="fw-bold mb-4">${title}</h5>
                <div class="row g-3">
                    ${products.map(p => `
                        <div class="col-6 col-md-3">
                            <div class="product-card-flipkart border h-100" onclick="window.location.href='product-detail.html?id=${p.product_id}'">
                                <img 
                                    src="${p.image_url || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop'}" 
                                    class="img-fluid mb-2" 
                                    style="height: 140px; object-fit: contain;" 
                                    alt="${p.name}" 
                                    data-category="${p.category_name || 'electronics'}" 
                                    onerror="this.src='https://picsum.photos/400/400?random=${p.product_id}'"
                                >
                                <div class="p-2">
                                    <h6 class="smaller text-dark fw-bold text-truncate">${p.name}</h6>
                                    <div class="text-primary fw-bold">₹${p.price.toLocaleString()}</div>
                                    <div class="badge bg-success smaller">4.2 ★</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
};

document.addEventListener('DOMContentLoaded', () => Recommender.init());
