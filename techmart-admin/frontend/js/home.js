/**
 * TechMart Home Controller - Oceanic Flipkart Edition
 */

async function initHome() {
  await loadProducts();
  startDealTimer();
  initSearchDropdown();
  startHeroSlider();
  checkAuth();
}

async function loadProducts() {
  const dealContainer = document.getElementById('dealProducts');
  const featuredContainer = document.getElementById('featuredProducts') || document.getElementById('featuredGrid');
  
  try {
    const res = await fetch('/api/products?limit=36');
    const products = await res.json();
    
    if (dealContainer) {
        // Render 8 deals with progress bars (more variety)
        dealContainer.innerHTML = products.slice(0, 8).map(p => `
            <div class="deal-card" onclick="window.location='/product-detail.html?id=${p.id}'">
                <div style="height:160px; display:flex; align-items:center; justify-content:center; margin-bottom:12px">
                    <img src="${p.image_url || p.image || '/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9'}" 
                         style="max-height:100%; max-width:100%; object-fit:contain"
                         onerror="this.onerror=null; this.src='/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9'">
                </div>
                <div style="color:var(--fk-green); font-weight:700; font-size:12px; margin-bottom:4px">
                    Deal of the Day
                </div>
                <h6 style="font-size:14px; font-weight:500; margin-bottom:4px; height:36px; overflow:hidden; color:var(--fk-text)">${p.name}</h6>
                <p style="font-weight:700; color:var(--fk-text); font-size:16px; margin-bottom:4px">₹${Number(p.price).toLocaleString('en-IN')}</p>
                <div class="claim-bar"><div class="claim-fill" style="width: ${Math.floor(Math.random() * 40) + 40}%"></div></div>
                <p style="font-size:11px; color:var(--fk-green); font-weight:600">Special Offer</p>
            </div>
        `).join('');
    }
    
    if (featuredContainer) {
        const isFeaturedGrid = featuredContainer.id === 'featuredGrid';
        
        if (isFeaturedGrid) {
            featuredContainer.innerHTML = products.slice(8, 24).map(p => `
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="product-card border rounded-3 overflow-hidden shadow-sm" onclick="window.location='/product-detail.html?id=${p.id}'">
                        <div class="product-img-wrap" style="height: 180px; display: flex; align-items: center; justify-content: center; background: #fff;">
                            <img src="${p.image_url || p.image || '/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9'}" 
                                 style="max-height: 100%; max-width: 100%; object-fit: contain;"
                                 alt="${p.name}"
                                 onerror="this.onerror=null; this.src='/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9'">
                        </div>
                        <div class="product-info">
                            <div class="product-brand" style="font-weight: 700; color: var(--fk-text-gray); font-size: 12px; margin-bottom: 2px;">${p.brand || 'TechMart'}</div>
                            <div class="product-name" style="font-size: 14px; font-weight: 400; color: var(--fk-text-dark); height: 40px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.4; margin-bottom: 4px;" title="${p.name}">${p.name}</div>
                            <div class="rating-row" style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
                                <span class="rating-badge" style="background: var(--fk-green); color: #fff; font-size: 11px; font-weight: 500; padding: 2px 6px; border-radius: 2px;">${p.rating || '4.3'} ★</span>
                                <span class="rating-count" style="color: var(--fk-text-gray); font-size: 12px;">(${p.review_count || Math.floor(Math.random() * 80) + 40})</span>
                            </div>
                            <div class="price-row" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                <span class="price-current" style="font-size: 18px; font-weight: 700; color: var(--fk-text-dark);">₹${Number(p.price).toLocaleString('en-IN')}</span>
                                <span class="price-original" style="font-size: 13px; color: var(--fk-text-gray); text-decoration: line-through;">₹${(p.price * 1.3).toLocaleString('en-IN', {maximumFractionDigits:0})}</span>
                                <span class="price-discount" style="font-size: 13px; color: var(--fk-green); font-weight: 700;">30% Off</span>
                            </div>
                            <div class="free-delivery" style="font-size: 12px; color: var(--fk-text-gray); margin-top: 6px;">Free delivery</div>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            featuredContainer.innerHTML = products.slice(8, 24).map(p => `
                <div class="deal-card" style="width:auto; border:1px solid #f0f0f0; padding:15px; border-radius:4px" onclick="window.location='/product-detail.html?id=${p.id}'">
                    <div style="height:120px; display:flex; align-items:center; justify-content:center; margin-bottom:10px">
                        <img src="${p.image_url || p.image || '/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9'}" 
                             style="max-height:100%; max-width:100%; object-fit:contain"
                             onerror="this.onerror=null; this.src='/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9'">
                    </div>
                    <h6 style="font-size:13px; font-weight:600; margin:10px 0 5px; height:34px; overflow:hidden">${p.name}</h6>
                    <div style="display:flex; align-items:center; justify-content:center; gap:8px">
                        <span style="font-weight:700">₹${Number(p.price).toLocaleString('en-IN')}</span>
                        <span style="text-decoration:line-through; font-size:12px; color:#878787">₹${(p.price * 1.3).toLocaleString('en-IN', {maximumFractionDigits:0})}</span>
                    </div>
                    <div style="color:#388e3c; font-size:12px; margin-top:5px; font-weight:600">
                        Extra ₹${Math.floor(p.price * 0.1)} off
                    </div>
                </div>
            `).join('');
        }
    }
  } catch(e) {
    console.error('API Error:', e);
  }
}

function startDealTimer() {
    let time = 10 * 3600 + 23 * 60 + 45;
    const el = document.getElementById('dealTimer');
    setInterval(() => {
        time--;
        const h = String(Math.floor(time/3600)).padStart(2,'0');
        const m = String(Math.floor((time%3600)/60)).padStart(2,'0');
        const s = String(time%60).padStart(2,'0');
        if (el) el.textContent = `${h}:${m}:${s}`;
    }, 1000);
}

function initSearchDropdown() {
    const input = document.getElementById('globalSearch');
    input.addEventListener('focus', () => {
        // Simple logic for trending/recent
        console.log('Search focus - showing trending');
    });
}

function startHeroSlider() {
    const slider = document.getElementById('mainSlider');
    const slides = [
        { title: "Super Cooling Days", sub: "Smart TVs from ₹24,999", img: "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1593640408182-31c70c8268f5%3Fq%3D80%26w%3D800", bg: "#006d77" },
        { title: "New Arrivals", sub: "iPhone 16 Pro", img: "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1511707171634-5f897ff02aa9%3Fq%3D80%26w%3D800", bg: "#1e293b" },
        { title: "Gaming Week", sub: "MacBook Pro M4", img: "/api/proxy-image?url=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1517336714731-489689fd1ca8%3Fq%3D80%26w%3D800", bg: "#4c1d95" }
    ];
    let current = 0;
    
    setInterval(() => {
        current = (current + 1) % slides.length;
        const s = slides[current];
        slider.innerHTML = `
            <div class="slide active" style="background:${s.bg}; color:#fff;">
                <div style="flex:1">
                    <p style="font-size:14px;opacity:0.8">${s.title}</p>
                    <h2 style="font-size:40px;margin:10px 0">${s.sub}</h2>
                    <button class="login-btn" style="background:#fff; color:${s.bg}; margin-top:20px" onclick="window.location='/products.html'">Shop Now</button>
                </div>
                <img src="${s.img}" style="width:400px; height:280px; object-fit:cover; border-radius:8px">
            </div>
        `;
    }, 4000);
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

window.doSearch = () => {
    const q = document.getElementById('globalSearch').value;
    if (q) window.location.href = `/products.html?search=${encodeURIComponent(q)}`;
};

window.filterCat = (cat) => {
    window.location.href = `/products.html?cat=${encodeURIComponent(cat)}`;
};

window.openLoginModal = () => window.location.href = '/login.html';

document.addEventListener('DOMContentLoaded', initHome);
