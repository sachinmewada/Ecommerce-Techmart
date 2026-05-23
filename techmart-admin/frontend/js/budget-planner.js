/**
 * TechMart AI Budget Planner Controller
 * Premium, interactive shopping budget distributor and bundle builder
 */

const BudgetPlanner = {
    totalBudget: 50000,
    archetype: 'gaming',
    categories: ['Mobiles', 'Electronics', 'Appliances'], // Matches DB category names
    
    // Archetype default splits
    archetypeSplits: {
        gaming: {
            'Mobiles': 40,
            'Electronics': 50,
            'Appliances': 10
        },
        student: {
            'Mobiles': 30,
            'Electronics': 60,
            'Appliances': 10
        },
        office: {
            'Mobiles': 25,
            'Electronics': 55,
            'Appliances': 20
        },
        smarthome: {
            'Mobiles': 20,
            'Electronics': 30,
            'Appliances': 50
        }
    },
    
    allocations: {},
    recommendations: {}, // stores category -> list of products
    selectedProducts: {}, // stores category -> selected product object
    
    init: function() {
        this.resetAllocationsToDefault();
        this.bindEvents();
        this.renderUI();
        this.generatePlan();
    },
    
    resetAllocationsToDefault: function() {
        const splits = this.archetypeSplits[this.archetype];
        this.allocations = {};
        this.categories.forEach(cat => {
            this.allocations[cat] = splits[cat] || Math.floor(100 / this.categories.length);
        });
        this.normalizeAllocations();
    },
    
    normalizeAllocations: function() {
        let sum = 0;
        this.categories.forEach(cat => {
            sum += this.allocations[cat] || 0;
        });
        
        if (sum === 0) {
            this.categories.forEach(cat => {
                this.allocations[cat] = 100 / this.categories.length;
            });
            return;
        }
        
        // Scale to 100%
        this.categories.forEach(cat => {
            this.allocations[cat] = Math.round(((this.allocations[cat] || 0) / sum) * 100);
        });
        
        // Correct rounding errors
        let roundSum = this.categories.reduce((s, c) => s + this.allocations[c], 0);
        if (roundSum !== 100) {
            let diff = 100 - roundSum;
            this.allocations[this.categories[0]] += diff;
        }
    },
    
    bindEvents: function() {
        const slider = document.getElementById('budgetSlider');
        if (slider) {
            slider.addEventListener('input', (e) => {
                this.totalBudget = parseInt(e.target.value);
                this.updateBudgetDisplay();
                this.updateAllocationAmounts();
            });
            slider.addEventListener('change', () => {
                this.generatePlan();
            });
        }
    },
    
    updateBudgetDisplay: function() {
        const display = document.getElementById('budgetValueDisplay');
        if (display) {
            display.textContent = `₹${this.totalBudget.toLocaleString()}`;
        }
    },
    
    setPreset: function(amount) {
        this.totalBudget = amount;
        const slider = document.getElementById('budgetSlider');
        if (slider) slider.value = amount;
        
        // Update active preset button style
        document.querySelectorAll('.preset-btn').forEach(btn => {
            if (parseInt(btn.getAttribute('data-value')) === amount) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        this.updateBudgetDisplay();
        this.updateAllocationAmounts();
        this.generatePlan();
    },
    
    setArchetype: function(type) {
        this.archetype = type;
        
        document.querySelectorAll('.archetype-card').forEach(card => {
            if (card.getAttribute('data-type') === type) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
        
        this.resetAllocationsToDefault();
        this.renderAllocationsGrid();
        this.generatePlan();
    },
    
    toggleCategory: function(catCheckbox) {
        const cat = catCheckbox.value;
        if (catCheckbox.checked) {
            if (!this.categories.includes(cat)) {
                this.categories.push(cat);
            }
        } else {
            this.categories = this.categories.filter(c => c !== cat);
        }
        
        this.resetAllocationsToDefault();
        this.renderAllocationsGrid();
        this.generatePlan();
    },
    
    adjustAllocation: function(changedCat, newValue) {
        if (this.categories.length <= 1) {
            this.allocations[changedCat] = 100;
            this.renderAllocationsGrid();
            return;
        }
        
        newValue = parseInt(newValue);
        let oldValue = this.allocations[changedCat] || 0;
        let diff = newValue - oldValue;
        this.allocations[changedCat] = newValue;
        
        let remainingCats = this.categories.filter(c => c !== changedCat);
        let sumOthers = remainingCats.reduce((sum, c) => sum + (this.allocations[c] || 0), 0);
        
        if (sumOthers > 0) {
            remainingCats.forEach(c => {
                let portion = (this.allocations[c] || 0) / sumOthers;
                this.allocations[c] = Math.max(0, Math.min(100, this.allocations[c] - diff * portion));
            });
        } else {
            remainingCats.forEach(c => {
                this.allocations[c] = Math.max(0, Math.min(100, (100 - newValue) / remainingCats.length));
            });
        }
        
        this.normalizeAllocations();
        
        // Update slider values directly in UI without full re-render for smooth dragging
        this.categories.forEach(c => {
            const slider = document.getElementById(`slider-${c}`);
            const pctText = document.getElementById(`pct-${c}`);
            const valDisplay = document.getElementById(`val-${c}`);
            
            if (slider) slider.value = this.allocations[c];
            if (pctText) pctText.textContent = `${this.allocations[c]}%`;
            
            const limit = Math.round(this.totalBudget * (this.allocations[c] / 100));
            if (valDisplay) valDisplay.textContent = `₹${limit.toLocaleString()}`;
        });
    },
    
    updateAllocationAmounts: function() {
        this.categories.forEach(c => {
            const valDisplay = document.getElementById(`val-${c}`);
            const limit = Math.round(this.totalBudget * (this.allocations[c] / 100));
            if (valDisplay) valDisplay.textContent = `₹${limit.toLocaleString()}`;
        });
    },
    
    renderAllocationsGrid: function() {
        const grid = document.getElementById('allocationSlidersGrid');
        if (!grid) return;
        
        grid.innerHTML = this.categories.map(cat => {
            const pct = this.allocations[cat] || 0;
            const limit = Math.round(this.totalBudget * (pct / 100));
            
            let icon = 'fa-tag';
            if (cat === 'Mobiles') icon = 'fa-mobile-alt';
            else if (cat === 'Electronics') icon = 'fa-laptop';
            else if (cat === 'Appliances') icon = 'fa-tv';
            else if (cat === 'Home & Kitchen') icon = 'fa-blender';
            else if (cat === 'Fashion') icon = 'fa-tshirt';
            else if (cat === 'Beauty & Toys') icon = 'fa-gamepad';
            
            return `
                <div class="allocation-row">
                    <div class="cat-label">
                        <i class="fas ${icon}"></i> ${cat}
                    </div>
                    <div class="cat-bar-container">
                        <input type="range" 
                               id="slider-${cat}" 
                               class="cat-slider" 
                               min="0" 
                               max="100" 
                               value="${pct}" 
                               oninput="BudgetPlanner.adjustAllocation('${cat}', this.value)"
                               onchange="BudgetPlanner.generatePlan()">
                        <span id="pct-${cat}" class="cat-pct">${pct}%</span>
                    </div>
                    <div id="val-${cat}" class="cat-val-display">₹${limit.toLocaleString()}</div>
                </div>
            `;
        }).join('');
    },
    
    renderUI: function() {
        this.updateBudgetDisplay();
        this.renderAllocationsGrid();
    },
    
    generatePlan: async function() {
        const resultsContainer = document.getElementById('recommendationsContainer');
        if (!resultsContainer) return;
        
        resultsContainer.innerHTML = `
            <div class="text-center p-5 text-muted">
                <i class="fas fa-spinner fa-spin fa-3x text-primary mb-3"></i>
                <p class="mb-0 fw-medium">AI is generating your custom tech bundle...</p>
            </div>
        `;
        
        this.recommendations = {};
        this.selectedProducts = {};
        
        try {
            // Fetch products for each category in parallel
            const fetchPromises = this.categories.map(async (cat) => {
                const limitAmount = Math.round(this.totalBudget * ((this.allocations[cat] || 0) / 100));
                if (limitAmount <= 0) {
                    this.recommendations[cat] = [];
                    return;
                }
                
                // Fetch products up to the allocated category price
                const url = `/api/products?category=${encodeURIComponent(cat)}&maxPrice=${limitAmount}&limit=3`;
                const res = await fetch(url);
                if (res.ok) {
                    const products = await res.json();
                    this.recommendations[cat] = products;
                    
                    // Auto select the first product (or highest rated / best fit)
                    if (products.length > 0) {
                        this.selectedProducts[cat] = products[0];
                    }
                } else {
                    this.recommendations[cat] = [];
                }
            });
            
            await Promise.all(fetchPromises);
            this.renderRecommendations();
            this.updateSummaryBar();
            this.generateAITips();
            
        } catch (e) {
            console.error('Error generating plan:', e);
            resultsContainer.innerHTML = `
                <div class="alert alert-danger rounded-4 p-4 text-center">
                    <i class="fas fa-exclamation-circle fa-2x mb-2"></i>
                    <h5>Failed to Fetch Recommendations</h5>
                    <p class="mb-0 smaller opacity-75">Please make sure the server is running and try again.</p>
                </div>
            `;
        }
    },
    
    selectProduct: function(cat, productId) {
        const products = this.recommendations[cat] || [];
        const selected = products.find(p => p.id === productId);
        if (selected) {
            this.selectedProducts[cat] = selected;
            
            // Toggle active card state in DOM
            document.querySelectorAll(`.card-${cat}`).forEach(card => {
                if (parseInt(card.getAttribute('data-id')) === productId) {
                    card.classList.add('selected');
                } else {
                    card.classList.remove('selected');
                }
            });
            
            this.updateSummaryBar();
            this.generateAITips();
        }
    },
    
    renderRecommendations: function() {
        const container = document.getElementById('recommendationsContainer');
        if (!container) return;
        
        if (this.categories.length === 0) {
            container.innerHTML = `
                <div class="text-center p-5 border rounded-4 bg-white shadow-sm">
                    <i class="fas fa-list-ul fa-3x text-muted mb-3"></i>
                    <h5>No Categories Selected</h5>
                    <p class="text-muted smaller">Select at least one category above to plan your budget.</p>
                </div>
            `;
            return;
        }
        
        let html = '';
        
        this.categories.forEach(cat => {
            const limit = Math.round(this.totalBudget * ((this.allocations[cat] || 0) / 100));
            const products = this.recommendations[cat] || [];
            const selectedProduct = this.selectedProducts[cat];
            
            html += `
                <div class="category-block">
                    <div class="block-header">
                        <h3><i class="fas ${this.getCategoryIcon(cat)}"></i> ${cat} Recommendations</h3>
                        <span class="allocation-limit">Max Budget: ₹${limit.toLocaleString()}</span>
                    </div>
                    <div class="product-row-items">
            `;
            
            if (products.length === 0) {
                html += `
                    <div class="empty-results">
                        <i class="fas fa-search-dollar fa-2x mb-2 text-muted"></i>
                        <p class="mb-0 smaller text-muted">No products found under ₹${limit.toLocaleString()} in this category.</p>
                        <p class="mb-0 x-small text-muted-gray">Try increasing the budget or category split slider.</p>
                    </div>
                `;
            } else {
                products.forEach(p => {
                    const isSelected = selectedProduct && selectedProduct.id === p.id;
                    const rating = p.rating || 4.1;
                    const simulatedMRP = Math.round(p.price * 1.3);
                    const discount = p.discount || 25;
                    const imgUrl = p.image || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop';
                    
                    html += `
                        <div class="rec-product-card card-${cat} ${isSelected ? 'selected' : ''}" 
                             data-id="${p.id}"
                             onclick="BudgetPlanner.selectProduct('${cat}', ${p.id})">
                            <div class="product-img-box">
                                <img src="${imgUrl}" alt="${p.name}" onerror="this.src='https://picsum.photos/150/150?random=${p.id}'">
                            </div>
                            <div class="product-details">
                                <span class="product-brand">${p.brand || 'Premium'}</span>
                                <h4 class="product-title" title="${p.name}">${p.name}</h4>
                                <div class="product-rating">
                                    <span class="rating-badge">${rating} ★</span>
                                    <span class="rating-count">(${Math.round(rating * 100)} reviews)</span>
                                </div>
                                <div class="product-price-info">
                                    <span class="price">₹${p.price.toLocaleString()}</span>
                                    <span class="text-muted text-decoration-line-through smaller">₹${simulatedMRP.toLocaleString()}</span>
                                    <span class="discount">${discount}% Off</span>
                                </div>
                            </div>
                        </div>
                    `;
                });
            }
            
            html += `
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    },
    
    getCategoryIcon: function(cat) {
        switch(cat) {
            case 'Mobiles': return 'fa-mobile-alt';
            case 'Electronics': return 'fa-laptop';
            case 'Appliances': return 'fa-tv';
            case 'Home & Kitchen': return 'fa-blender';
            case 'Fashion': return 'fa-tshirt';
            case 'Beauty & Toys': return 'fa-gamepad';
            default: return 'fa-tag';
        }
    },
    
    updateSummaryBar: function() {
        let totalItems = 0;
        let totalCost = 0;
        let totalMRP = 0;
        
        Object.keys(this.selectedProducts).forEach(cat => {
            const p = this.selectedProducts[cat];
            if (p) {
                totalItems++;
                totalCost += p.price;
                totalMRP += Math.round(p.price * 1.3);
            }
        });
        
        const countEl = document.getElementById('summaryCount');
        const costEl = document.getElementById('summaryCost');
        const savingsEl = document.getElementById('summarySavings');
        
        if (countEl) countEl.textContent = `${totalItems} Items`;
        if (costEl) costEl.textContent = `₹${totalCost.toLocaleString()}`;
        if (savingsEl) {
            const savings = totalMRP - totalCost;
            savingsEl.textContent = `₹${savings.toLocaleString()}`;
        }
    },
    
    generateAITips: function() {
        const tipContainer = document.getElementById('aiTipsContent');
        if (!tipContainer) return;
        
        let totalCost = 0;
        Object.keys(this.selectedProducts).forEach(cat => {
            const p = this.selectedProducts[cat];
            if (p) totalCost += p.price;
        });
        
        const remaining = this.totalBudget - totalCost;
        let html = '';
        
        if (remaining > 5000) {
            html = `
                <h4><i class="fas fa-lightbulb text-warning me-1"></i> Optimization Opportunity!</h4>
                <p>You have <strong>₹${remaining.toLocaleString()}</strong> remaining from your total budget. Consider increasing the slider allocation for your primary category to upgrade to a higher-spec product!</p>
            `;
        } else if (remaining < 0) {
            html = `
                <h4><i class="fas fa-exclamation-triangle text-danger me-1"></i> Over Allocation!</h4>
                <p>Your current product choices exceed your budget by <strong>₹${Math.abs(remaining).toLocaleString()}</strong>. Drag the sliders or select lower-priced products to keep within budget.</p>
            `;
        } else {
            // General archetype advice
            if (this.archetype === 'gaming') {
                html = `
                    <h4><i class="fas fa-robot text-primary me-1"></i> TechMart AI Pro Tip</h4>
                    <p>Great gaming combination! The selected laptop/accessory package gives you the best framerates for the price. Consider upgrading to a high-speed router from the Electronics category for lag-free multiplayer gaming.</p>
                `;
            } else if (this.archetype === 'student') {
                html = `
                    <h4><i class="fas fa-robot text-primary me-1"></i> TechMart AI Pro Tip</h4>
                    <p>Perfect for study! We prioritize reliable processing and battery life in the Electronics section. A smart noise-cancelling headset in the Audio category is highly recommended for focused learning environments.</p>
                `;
            } else {
                html = `
                    <h4><i class="fas fa-robot text-primary me-1"></i> TechMart AI Pro Tip</h4>
                    <p>Your allocated plan is balanced and offers high utility-per-rupee. All recommended products feature top-tier user ratings and include free 3-day express delivery.</p>
                `;
            }
        }
        
        tipContainer.innerHTML = html;
    },
    
    addBundleToCart: function() {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        let addedCount = 0;
        
        Object.keys(this.selectedProducts).forEach(cat => {
            const p = this.selectedProducts[cat];
            if (p) {
                // Avoid adding duplicates
                if (!cart.some(item => item.id === p.id)) {
                    cart.push({
                        id: p.id,
                        name: p.name,
                        price: p.price,
                        image: p.image || p.images?.[0] || 'https://picsum.photos/200/200',
                        brand: p.brand || 'Premium'
                    });
                    addedCount++;
                }
            }
        });
        
        if (addedCount === 0) {
            alert('Items are already in your cart or no items were selected!');
            return;
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update badges
        const badges = document.querySelectorAll('.cart-badge');
        badges.forEach(b => {
            b.textContent = cart.length;
            b.style.display = 'flex';
        });
        
        // Visual feedback / Toast notification
        alert(`Successfully added ${addedCount} bundle items to your cart!`);
        window.location.href = '/cart.html';
    }
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    BudgetPlanner.init();
});
