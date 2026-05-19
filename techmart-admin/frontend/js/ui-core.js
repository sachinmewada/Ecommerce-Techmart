/**
 * ui-core.js
 * TechMart Pro Dashboard - Global UI Engine
 * Handles: Loaders, Transitions, Toasts, Responsive Navigation, and Empty States.
 */

const TechUI = {
    cache: new Map(),
    cacheTTL: 30000, // 30 seconds

    init() {
        this.renderLoader();
        this.setupPageTransitions();
        this.setupMobileNav();
        this.initTooltips();
        this.updateUserInfo();
        
        window.addEventListener('load', () => {
            setTimeout(() => this.hideLoader(), 1200);
        });
    },

    // 1. Loading System
    renderLoader() {
        if (document.getElementById('tech-loader')) return;
        const loader = document.createElement('div');
        loader.id = 'tech-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-logo">
                    <div class="logo-icon"><i class="fas fa-truck-loading"></i></div>
                    <h2 class="logo-text">TechMart <span>Pro</span></h2>
                </div>
                <div class="loader-progress">
                    <div class="loader-progress-bar"></div>
                </div>
                <p class="loader-status">Initializing Warehouse Ledger...</p>
            </div>
        `;
        document.body.prepend(loader);
    },

    hideLoader() {
        const loader = document.getElementById('tech-loader');
        if (loader) {
            loader.classList.add('fade-out');
            setTimeout(() => loader.remove(), 500);
        }
    },

    // 2. Page Transitions
    setupPageTransitions() {
        const links = document.querySelectorAll('.sidebar-link, .bottom-nav-link');
        const main = document.querySelector('.main-wrapper') || document.querySelector('main');
        
        if (main) main.classList.add('page-fade-in');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || href === '#' || href.startsWith('javascript:')) return;
                
                e.preventDefault();
                if (main) {
                    main.classList.remove('page-fade-in');
                    main.classList.add('page-fade-out');
                }
                
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            });
        });
    },

    // 3. Mobile Navigation
    setupMobileNav() {
        // Toggle Sidebar on mobile via a floating button if needed, 
        // but we'll focus on the Bottom Nav implementation here.
        const bottomNav = document.createElement('div');
        bottomNav.className = 'bottom-nav d-md-none';
        bottomNav.innerHTML = `
            <a href="dashboard.html" class="bottom-nav-link ${window.location.pathname.includes('dashboard') ? 'active' : ''}">
                <i class="fas fa-th-large"></i><span>Home</span>
            </a>
            <a href="products.html" class="bottom-nav-link ${window.location.pathname.includes('products') ? 'active' : ''}">
                <i class="fas fa-box"></i><span>Items</span>
            </a>
            <a href="orders.html" class="bottom-nav-link ${window.location.pathname.includes('orders') ? 'active' : ''}">
                <i class="fas fa-shopping-cart"></i><span>Orders</span>
            </a>
            <a href="reports.html" class="bottom-nav-link ${window.location.pathname.includes('reports') ? 'active' : ''}">
                <i class="fas fa-chart-bar"></i><span>Stats</span>
            </a>
        `;
        document.body.appendChild(bottomNav);
    },

    // 4. Empty State Generator
    renderEmptyState(containerId, message = "No data found in this category.", btnText = "Add New Item", btnLink = "#") {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-illustration">
                    <i class="fas fa-box-open"></i>
                    <div class="dots"></div>
                </div>
                <h3>Nothing here yet</h3>
                <p>${message}</p>
                <a href="${btnLink}" class="btn btn-primary px-4 mt-2">
                    <i class="fas fa-plus me-2"></i> ${btnText}
                </a>
            </div>
        `;
    },

    // 5. Utility: Debounce
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    initTooltips() {
        // Basic tooltip initialization if needed
    },

    // 6. Update User Info in Sidebar
    updateUserInfo() {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user && user.name) {
            const nameEls = document.querySelectorAll('.admin-info p, .admin-name');
            const roleEls = document.querySelectorAll('.admin-info .badge, .admin-role');
            
            nameEls.forEach(el => el.textContent = user.name);
            roleEls.forEach(el => {
                el.textContent = (user.role || 'Admin').toUpperCase();
                // Update badge color if needed
                if (user.role === 'admin') {
                    el.classList.add('badge-info');
                    el.classList.remove('badge-secondary');
                }
            });

            // Update profile icons if user has a profile pic
            if (user.profile_pic) {
                const avatarEls = document.querySelectorAll('.admin-avatar img');
                avatarEls.forEach(img => img.src = user.profile_pic);
            }
        }
    }
};

// Advanced Toast System
window.showToast = (message, type = 'success') => {
    let container = document.getElementById('tech-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'tech-toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `tech-toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    toast.innerHTML = `
        <div class="toast-icon"><i class="fas ${icons[type] || icons.info}"></i></div>
        <div class="toast-content">
            <div class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;

    container.appendChild(toast);

    // Auto close
    const timer = setTimeout(() => {
        toast.classList.add('slide-out');
        setTimeout(() => toast.remove(), 400);
    }, 4000);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(timer);
        toast.classList.add('slide-out');
        setTimeout(() => toast.remove(), 400);
    });
};

// Start UI Engine
TechUI.init();
window.TechUI = TechUI;
