/**
 * TechMart AI Spec Recommender mapping natively
 */

const SpecAI = {
    step: 1,
    answers: {},

    init: function() {
        const container = document.getElementById('specRecommender');
        if (!container) return;
        this.renderStep();
    },

    renderStep: function() {
        const container = document.getElementById('specRecommender');
        let html = '';

        if (this.step === 1) {
            html = `
                <div class="card border-0 shadow-sm p-4 bg-navy-900 text-white">
                    <h6 class="fw-bold mb-3"><i class="fas fa-magic me-2 text-warning"></i> Not sure which to pick?</h6>
                    <p class="smaller opacity-75 mb-4">Let our AI help you find the perfect match!</p>
                    <p class="smaller fw-bold mb-2">Q1: What will you use it for?</p>
                    <div class="d-grid gap-2">
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('purpose', 'Gaming')">Gaming</button>
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('purpose', 'Work')">Work/Office</button>
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('purpose', 'Study')">Study</button>
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('purpose', 'Editing')">Video Editing</button>
                    </div>
                </div>
            `;
        } else if (this.step === 2) {
            html = `
                <div class="card border-0 shadow-sm p-4 bg-navy-900 text-white">
                    <p class="smaller fw-bold mb-2">Q2: What's your budget?</p>
                    <div class="d-grid gap-2">
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('budget', '30000')">Under ₹30K</button>
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('budget', '60000')">₹30K - ₹60K</button>
                        <button class="btn btn-outline-light btn-sm" onclick="SpecAI.answer('budget', '100000')">Above ₹60K</button>
                    </div>
                </div>
            `;
        } else if (this.step === 3) {
            this.showResults();
            return;
        }

        container.innerHTML = html;
    },

    answer: function(key, val) {
        this.answers[key] = val;
        this.step++;
        this.renderStep();
    },

    showResults: async function() {
        const container = document.getElementById('specRecommender');
        container.innerHTML = '<div class="text-center p-4 text-white"><i class="fas fa-spinner fa-spin fa-2x"></i><br>Finding your match...</div>';
        
        try {
            const res = await fetch(`/api/products?maxPrice=${this.answers.budget}&limit=3`);
            const products = await res.json();
            
            container.innerHTML = `
                <div class="card border-0 shadow-sm p-3 bg-white">
                    <h6 class="fw-bold mb-3"><i class="fas fa-check-circle text-success me-2"></i> Recommended for you</h6>
                    <div class="d-flex flex-column gap-3">
                        ${products.map((p, i) => `
                            <div class="d-flex align-items-center gap-3 p-2 border rounded-3 position-relative cursor-pointer" onclick="window.location.href='product-detail.html?id=${p.product_id}'">
                                ${i === 0 ? '<span class="badge bg-warning position-absolute top-0 end-0 m-1">Best Match</span>' : ''}
                                <img 
                                    src="${p.image_url || 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop'}" 
                                    width="50" 
                                    alt="${p.name}" 
                                    data-category="${p.category_name || 'electronics'}" 
                                    onerror="this.src='https://picsum.photos/100/100?random=${p.product_id}'"
                                >
                                <div>
                                    <div class="smaller fw-bold text-dark text-truncate" style="max-width: 150px;">${p.name}</div>
                                    <div class="smaller text-primary fw-bold">₹${p.price.toLocaleString()}</div>
                                    <p class="smaller text-muted m-0" style="font-size: 10px;">Perfect for ${this.answers.purpose}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn btn-link btn-sm mt-2 p-0 text-decoration-none" onclick="SpecAI.reset()">Restart Quiz</button>
                </div>
            `;
        } catch (err) {
            container.innerHTML = '<p class="text-danger">Failed to load matches.</p>';
        }
    },

    reset: function() {
        this.step = 1;
        this.answers = {};
        this.renderStep();
    }
};

document.addEventListener('DOMContentLoaded', () => SpecAI.init());
