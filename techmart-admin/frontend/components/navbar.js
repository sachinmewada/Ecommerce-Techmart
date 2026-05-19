/**
 * TechMart Centralized Navbar Component mapping natively
 */

const Navbar = {
    init: function() {
        this.render();
        this.bindEvents();
        this.updateCounts();
        this.loadNotifications();
    },

    render: function() {
        const placeholder = document.getElementById('navbar-placeholder');
        if (!placeholder) return;

        const user = JSON.parse(localStorage.getItem('user') || 'null');
        const isLoggedIn = !!localStorage.getItem('accessToken');
        const isCheckout = window.location.pathname.includes('checkout.html');

        if (isCheckout) {
            placeholder.innerHTML = `
                <header class="py-3 border-bottom border-border bg-navy-900 sticky-top">
                    <div class="container d-flex justify-content-between align-items-center">
                        <a href="index.html" class="d-flex align-items-center text-decoration-none text-white">
                            <div class="bg-blue-500 rounded p-1 me-2" style="width:32px; height:32px; display:flex; align-items:center; justify-content:center;">
                                <i class="fas fa-shopping-cart small"></i>
                            </div>
                            <span class="fs-4 fw-bold tracking-tight">TechMart</span>
                        </a>
                        <div class="text-secondary small d-none d-md-flex align-items-center gap-2">
                            <i class="fas fa-shield-alt text-blue-400"></i> 100% Secure Transaction
                        </div>
                    </div>
                </header>
            `;
            return;
        }

        const html = `
            <div class="announcement-bar">
                <div class="scrolling-text">
                    🚀 Flash Deal: Up to 60% off on Laptops and Tablets! | Free delivery on orders above ₹999 | Use code TECH10 for 10% off
                </div>
            </div>

            <nav class="sticky-nav">
                <div class="container d-flex align-items-center">
                    <a href="index.html" class="d-flex align-items-center text-decoration-none text-white me-4">
                        <div class="bg-blue-500 rounded p-1 me-2" style="width:32px; height:32px; display:flex; align-items:center; justify-content:center;">
                            <i class="fas fa-shopping-cart small"></i>
                        </div>
                        <span class="fs-4 fw-bold tracking-tight">TechMart</span>
                    </a>

                    <div class="search-bar-container flex-grow-1 mx-4">
                        <input type="text" class="search-bar-rounded" id="mainSearchInput" placeholder="Search for products, brands and more...">
                        <button class="search-btn-orange" id="searchTrigger"><i class="fas fa-search"></i></button>
                        
                        <div id="searchSuggestions" class="glass-panel position-absolute w-100 mt-2 p-3 d-none" style="z-index: 1100;">
                            <div id="suggestionsSection">
                                <small class="text-secondary fw-bold text-uppercase" style="font-size: 10px;">Suggestions</small>
                                <ul class="list-unstyled mt-2 mb-0" id="suggestionsList"></ul>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex align-items-center gap-4">
                        ${isLoggedIn ? `
                            <div class="dropdown">
                                <button class="nav-icon-btn position-relative" data-bs-toggle="dropdown" id="notifDropdown">
                                    <i class="far fa-bell"></i>
                                    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger d-none" id="notifBadge">0</span>
                                </button>
                                <div class="dropdown-menu dropdown-menu-end glass-panel border-border p-0 mt-3" style="width: 300px;">
                                    <div class="p-3 border-bottom border-border d-flex justify-content-between align-items-center">
                                        <h6 class="mb-0 text-white">Notifications</h6>
                                        <button class="btn btn-link btn-sm text-blue-400 p-0 text-decoration-none" id="markAllRead">Mark all read</button>
                                    </div>
                                    <div id="notifList" class="p-0" style="max-height: 350px; overflow-y: auto;">
                                        <p class="text-secondary text-center py-4 mb-0">No new alerts mapping natively.</p>
                                    </div>
                                </div>
                            </div>

                            <a href="wishlist.html" class="nav-icon-btn position-relative">
                                <i class="far fa-heart"></i>
                                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-blue-500 d-none" id="wishlistCount">0</span>
                            </a>
                        ` : ''}

                        <a href="cart.html" class="nav-icon-btn position-relative">
                            <i class="fas fa-shopping-bag"></i>
                            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-orange-500" id="cartCount">0</span>
                        </a>

                        <div class="dropdown">
                            <button class="nav-profile-btn d-flex align-items-center gap-2" data-bs-toggle="dropdown">
                                <div class="profile-avatar-sm">
                                    <i class="fas fa-user-circle"></i>
                                </div>
                                <div class="text-start d-none d-md-block">
                                    <p class="profile-name-sm mb-0">${isLoggedIn ? user.name : 'Sign In'}</p>
                                    <p class="profile-role-sm mb-0">${isLoggedIn ? 'Customer' : 'Guest'}</p>
                                </div>
                                <i class="fas fa-chevron-down smaller text-secondary"></i>
                            </button>
                            <ul class="dropdown-menu dropdown-menu-end glass-panel border-border mt-3">
                                ${isLoggedIn ? `
                                    <li><a class="dropdown-item" href="${user.role === 'admin' ? 'dashboard.html' : 'index.html'}"><i class="fas fa-th-large me-2"></i> Dashboard</a></li>
                                    <li><a class="dropdown-item" href="${user.role === 'admin' ? 'orders.html' : 'my-orders.html'}"><i class="fas fa-box me-2"></i> My Orders</a></li>
                                    <li><a class="dropdown-item" href="profile.html"><i class="fas fa-user-cog me-2"></i> Settings</a></li>
                                    <li><hr class="dropdown-divider border-border"></li>
                                    <li><button class="dropdown-item text-danger logoutBtn"><i class="fas fa-sign-out-alt me-2"></i> Logout</button></li>
                                ` : `
                                    <li><a class="dropdown-item" href="index.html"><i class="fas fa-sign-in-alt me-2"></i> Sign In</a></li>
                                    <li><a class="dropdown-item" href="register.html"><i class="fas fa-user-plus me-2"></i> Create Account</a></li>
                                `}
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        `;
        placeholder.innerHTML = html;
    },

    bindEvents: function() {
        // Search Suggestions Logic mapping natively
        const searchInput = document.getElementById('mainSearchInput');
        const suggestionsBox = document.getElementById('searchSuggestions');
        const suggestionsList = document.getElementById('suggestionsList');
        let debounceTimer;

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                clearTimeout(debounceTimer);
                const query = e.target.value.trim();
                
                if (query.length < 2) {
                    suggestionsBox.classList.add('d-none');
                    return;
                }

                debounceTimer = setTimeout(async () => {
                    try {
                        const suggestions = await fetchAPI(`/search/suggestions?q=${query}`);
                        if (suggestions.length > 0) {
                            suggestionsList.innerHTML = suggestions.map(s => `
                                <li class="suggestion-item py-2 border-bottom border-border-dim" onclick="window.location.href='products.html?search=${encodeURIComponent(s)}'">
                                    <i class="fas fa-search text-secondary me-2 smaller"></i> ${s}
                                </li>
                            `).join('');
                            suggestionsBox.classList.remove('d-none');
                        } else {
                            suggestionsBox.classList.add('d-none');
                        }
                    } catch (err) { console.error(err); }
                }, 300);
            });

            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    window.location.href = `products.html?search=${encodeURIComponent(searchInput.value)}`;
                }
            });

            document.getElementById('searchTrigger')?.addEventListener('click', () => {
                window.location.href = `products.html?search=${encodeURIComponent(searchInput.value)}`;
            });
        }

        // Close suggestions on click outside mapping natively
        document.addEventListener('click', (e) => {
            if (!searchInput?.contains(e.target) && !suggestionsBox?.contains(e.target)) {
                suggestionsBox?.classList.add('d-none');
            }
        });

        // Notifications mark as read mapping natively
        document.getElementById('markAllRead')?.addEventListener('click', async () => {
            try {
                await fetchAPI('/notifications/read', { method: 'PUT' });
                this.loadNotifications();
                this.updateNotificationBadge(false);
            } catch (err) { console.error(err); }
        });

        // Re-bind logout buttons mapping natively
        document.querySelectorAll('.logoutBtn').forEach(btn => {
            btn.addEventListener('click', () => {
                localStorage.clear();
                window.location.href = 'index.html';
            });
        });
    },

    updateCounts: function() {
        // Cart Count
        const cartCountEl = document.getElementById('cartCount');
        if (cartCountEl) {
            if (localStorage.getItem('accessToken')) {
                fetchAPI('/cart').then(items => {
                    cartCountEl.textContent = items.length;
                }).catch(() => {});
            } else {
                const cart = JSON.parse(localStorage.getItem('cart') || '[]');
                cartCountEl.textContent = cart.length;
            }
        }

        // Wishlist Count
        const wishlistCountEl = document.getElementById('wishlistCount');
        if (wishlistCountEl && localStorage.getItem('accessToken')) {
            fetchAPI('/wishlist').then(items => {
                wishlistCountEl.textContent = items.length;
                wishlistCountEl.classList.toggle('d-none', items.length === 0);
            }).catch(() => {});
        }
    },

    loadNotifications: async function() {
        const notifList = document.getElementById('notifList');
        const badge = document.getElementById('notifBadge');
        if (!notifList || !localStorage.getItem('accessToken')) return;

        try {
            const notifications = await fetchAPI('/notifications');
            const unread = notifications.filter(n => !n.is_read);
            
            if (badge) {
                badge.textContent = unread.length;
                badge.classList.toggle('d-none', unread.length === 0);
            }

            if (notifications.length > 0) {
                notifList.innerHTML = notifications.slice(0, 8).map(n => `
                    <div class="p-3 border-bottom border-border-dim ${n.is_read ? '' : 'bg-navy-800'}" style="cursor: pointer;">
                        <div class="d-flex gap-3">
                            <div class="bg-blue-500 rounded-circle d-flex align-items-center justify-content-center" style="width: 32px; height: 32px; flex-shrink: 0;">
                                <i class="fas ${this.getNotifIcon(n.type)} text-white smaller"></i>
                            </div>
                            <div>
                                <p class="text-white small mb-1">${n.message}</p>
                                <p class="smaller text-secondary mb-0">${new Date(n.created_at).toLocaleTimeString()}</p>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        } catch (err) { console.error(err); }
    },

    getNotifIcon: function(type) {
        switch(type) {
            case 'ORDER_CONFIRMED': return 'fa-check';
            case 'STATUS_CHANGE': return 'fa-truck';
            case 'LOW_STOCK': return 'fa-exclamation-triangle';
            case 'PRICE_DROP': return 'fa-tag';
            default: return 'fa-bell';
        }
    },

    updateNotificationBadge: function(show) {
        const badge = document.getElementById('notifBadge');
        if (badge) {
            if (show) {
                const current = parseInt(badge.textContent) || 0;
                badge.textContent = current + 1;
                badge.classList.remove('d-none');
                badge.classList.add('pulse-notif');
            } else {
                badge.classList.add('d-none');
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => Navbar.init());
window.updateGlobalCartCount = () => Navbar.updateCounts(); // Maintain backward compatibility
