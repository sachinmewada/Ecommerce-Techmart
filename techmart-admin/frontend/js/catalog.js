/**
 * TechMart Catalog Management mapping natively - Premium Flipkart Style
 */

const Catalog = {
    state: {
        category: null,
        brand: [],
        minPrice: 0,
        maxPrice: 200000,
        minRating: 0,
        minDiscount: 0,
        inStock: false,
        sort: 'relevance',
        limit: 24,
        page: 1,
        search: ''
    },

    init: async function() {
        this.parseURL();
        this.bindUI();
        this.loadCategories();
        this.fetchProducts();
    },

    parseURL: function() {
        const params = new URLSearchParams(window.location.search);
        this.state.category = params.get('category') || params.get('cat') || null;
        this.state.search = params.get('search') || '';
        this.state.sort = params.get('sort') || 'relevance';
        this.state.maxPrice = parseInt(params.get('maxPrice')) || 200000;
        this.state.minRating = parseInt(params.get('minRating')) || 0;
        this.state.minDiscount = parseInt(params.get('minDiscount')) || 0;
        this.state.inStock = params.get('inStock') === 'true';
        this.state.page = parseInt(params.get('page')) || 1;
        
        this.syncStateToUI();
    },

    syncStateToUI: function() {
        const slider = document.getElementById('priceRange');
        if (slider) {
            slider.value = this.state.maxPrice;
            document.getElementById('maxPriceLabel').textContent = `₹${this.state.maxPrice.toLocaleString()}`;
        }
        
        // Sync Sort Tabs
        document.querySelectorAll('.sort-tab').forEach(tab => {
            if (tab.dataset.sort === this.state.sort) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Sync Checkboxes
        if (this.state.minRating) document.getElementById(`rate${this.state.minRating}`).checked = true;
        if (this.state.minDiscount) document.getElementById(`disc${this.state.minDiscount}`).checked = true;
        if (this.state.inStock) document.getElementById('inStockOnly').checked = true;
        
        if (this.state.category) {
            document.getElementById('breadcrumbCategory').textContent = this.state.category;
            document.getElementById('resultsHeader').textContent = this.state.category;
        }
    },

    bindUI: function() {
        const slider = document.getElementById('priceRange');
        if (slider) {
            slider.addEventListener('change', (e) => {
                this.state.maxPrice = parseInt(e.target.value);
                this.refresh();
            });
        }
    },

    refresh: function() {
        this.state.page = 1;
        this.updateURL();
        this.fetchProducts();
    },

    updateURL: function() {
        const params = new URLSearchParams();
        if (this.state.category) params.set('category', this.state.category);
        if (this.state.search) params.set('search', this.state.search);
        if (this.state.maxPrice < 200000) params.set('maxPrice', this.state.maxPrice);
        if (this.state.sort !== 'relevance') params.set('sort', this.state.sort);
        if (this.state.minRating > 0) params.set('minRating', this.state.minRating);
        if (this.state.minDiscount > 0) params.set('minDiscount', this.state.minDiscount);
        if (this.state.inStock) params.set('inStock', 'true');
        if (this.state.page > 1) params.set('page', this.state.page);
        
        window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    },

    setSort: function(sort, el) {
        this.state.sort = sort;
        document.querySelectorAll('.sort-tab').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        this.refresh();
    },

    toggleRating: function(val) {
        this.state.minRating = document.getElementById(`rate${val}`).checked ? val : 0;
        this.refresh();
    },

    toggleDiscount: function(val) {
        this.state.minDiscount = document.getElementById(`disc${val}`).checked ? val : 0;
        this.refresh();
    },

    toggleAvailability: function(val) {
        this.state.inStock = document.getElementById('inStockOnly').checked;
        this.refresh();
    },

    clearFilters: function() {
        window.location.href = 'products.html';
    },

    loadCategories: async function() {
        try {
            const res = await fetch('/api/products/categories');
            const categories = await res.json();
            const container = document.getElementById('categoryFilterList');
            if (container) {
                container.innerHTML = categories.map(c => `
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="cat" id="cat${c.category_id}" ${this.state.category == c.category_name ? 'checked' : ''} onchange="Catalog.setCategory('${c.category_name}')">
                        <label class="form-check-label smaller" for="cat${c.category_id}">${c.category_name}</label>
                    </div>
                `).join('');
            }
        } catch (err) { console.error(err); }
    },

    setCategory: function(cat) {
        this.state.category = cat;
        document.getElementById('breadcrumbCategory').textContent = cat;
        document.getElementById('resultsHeader').textContent = cat;
        this.refresh();
    },

    fetchProducts: async function() {
        const container = document.getElementById('productContainer');
        const resultsCountEl = document.getElementById('resultsCount');
        if (!container) return;

        container.innerHTML = '<div class="col-12 text-center py-5"><i class="fas fa-spinner fa-spin fa-3x text-primary"></i></div>';

        const paramsData = {
            limit: this.state.limit,
            page: this.state.page,
            sort: this.state.sort,
            maxPrice: this.state.maxPrice,
            minRating: this.state.minRating,
            minDiscount: this.state.minDiscount,
            inStock: this.state.inStock,
            ...(this.state.category && { category: this.state.category }),
            ...(this.state.search && { search: this.state.search })
        };

        const queryString = new URLSearchParams(paramsData).toString();
        
        try {
            const res = await fetch(`/api/products?${queryString}`);
            const products = await res.json();
            
            if (!products || products.length === 0) {
                container.innerHTML = '<div class="col-12 text-center py-5"><h4>No products found</h4><p class="text-muted">Try adjusting your filters</p></div>';
                if (resultsCountEl) resultsCountEl.textContent = '(0 results)';
                this.renderPagination(0);
                return;
            }

            if (resultsCountEl) resultsCountEl.textContent = `(Showing 1-${products.length} of ${products.length} results)`;
            container.innerHTML = products.map(p => this.renderProduct(p)).join('');
            this.renderPagination(products.length); // Simplified pagination for demo
        } catch (err) {
            container.innerHTML = '<p class="text-danger text-center">Error loading products.</p>';
        }
    },

    renderProduct: function(p) {
        const discount = p.discount || Math.round((1 - p.price / p.originalPrice) * 100) || 0;
        const highlights = p.highlights ? (typeof p.highlights === 'string' ? JSON.parse(p.highlights) : p.highlights) : [];
        
        return `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <div class="product-card" onclick="window.location.href='product-detail.html?id=${p.id || p.product_id}'">
                    <div class="card-image">
                        <img 
                            src="${p.image_url || p.image || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop'}" 
                            alt="${p.name}" 
                            data-category="${p.category_name || p.brand || 'electronics'}" 
                            loading="lazy" 
                            onerror="this.src='https://picsum.photos/400/400?random=${p.product_id || p.id}'"
                        >
                        <div class="wishlist-btn">♡</div>
                        ${discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : ''}
                        ${p.stock === 0 ? `<div class="oos-overlay">Out of Stock</div>` : ''}
                    </div>
                    <div class="card-details">
                        <p class="brand">${p.brand || 'TechMart'}</p>
                        <p class="product-name">${p.name}</p>
                        <div class="rating-row">
                            <span class="rating-badge">★ ${p.rating || '4.2'}</span>
                            <span class="review-count">(${p.reviewCount ? p.reviewCount.toLocaleString() : '1,234'})</span>
                        </div>
                        <div class="price-row">
                            <span class="current-price">₹${p.price.toLocaleString()}</span>
                            ${p.originalPrice > p.price ? `
                                <span class="original-price">₹${p.originalPrice.toLocaleString()}</span>
                                <span class="discount-text">${discount}% off</span>
                            ` : ''}
                        </div>
                        <p class="delivery-info">✓ <span>Free delivery</span></p>
                        ${highlights.length > 0 ? `
                            <ul class="highlights">
                                <li>${highlights[0]}</li>
                                ${highlights[1] ? `<li>${highlights[1]}</li>` : ''}
                            </ul>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    },

    renderPagination: function(total) {
        const container = document.getElementById('paginationContainer');
        if (!container) return;
        
        // Mock pagination logic
        container.innerHTML = `
            <a href="#" class="page-link">&laquo;</a>
            <a href="#" class="page-link active">1</a>
            <a href="#" class="page-link">2</a>
            <a href="#" class="page-link">3</a>
            <a href="#" class="page-link">4</a>
            <a href="#" class="page-link">&raquo;</a>
        `;
    }
};

document.addEventListener('DOMContentLoaded', () => Catalog.init());
