/**
 * TechMart Shared UI Component Loader mapping natively
 */

const SharedUI = {
    init: function() {
        this.injectNavbar();
        this.injectFooter();
        this.injectAIChat();
        this.injectToasts();
        this.initTheme();
    },

    injectNavbar: function() {
        const placeholder = document.getElementById('navbar-placeholder');
        if (!placeholder) return;

        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const isLoggedIn = !!localStorage.getItem('accessToken');
        
        placeholder.innerHTML = `
            <div class="navbar">
                <a href="index.html" class="navbar-logo">
                    TechMart
                    <span>Explore Plus</span>
                </a>

                <div class="navbar-search">
                    <input type="text" id="globalSearch" placeholder="Search for products, brands and more">
                    <button class="search-btn"><i class="fas fa-search"></i></button>
                    <div class="search-dropdown d-none" id="searchDropdown"></div>
                </div>

                <div class="navbar-actions">
                    <div id="authContainer">
                        ${isLoggedIn ? `
                            <div class="navbar-link dropdown">
                                <span class="dropdown-toggle" data-bs-toggle="dropdown">
                                    <i class="fas fa-user-circle me-1"></i> ${user.name.split(' ')[0]}
                                </span>
                                <ul class="dropdown-menu shadow border-0 mt-3">
                                    <li><a class="dropdown-item" href="profile.html">My Profile</a></li>
                                    <li><a class="dropdown-item" href="my-orders.html">Orders</a></li>
                                    <li><hr class="dropdown-divider"></li>
                                    <li><a class="dropdown-item text-danger" href="#" onclick="SharedUI.logout()">Logout</a></li>
                                </ul>
                            </div>
                        ` : `
                            <button class="navbar-btn" onclick="openLoginModal()">Login</button>
                        `}
                    </div>
                    <a href="budget-planner.html" class="navbar-link" style="color:#ffe500; font-weight:700;"><i class="fas fa-robot me-1"></i> AI Budget Planner</a>
                    <a href="wishlist.html" class="navbar-link">Wishlist</a>
                    <a href="cart.html" class="cart-icon">
                        <i class="fas fa-shopping-cart"></i>
                        <span>Cart</span>
                        <span class="badge bg-warning text-dark ms-1" id="cartCount">0</span>
                    </a>
                </div>
            </div>
        `;
    },

    injectFooter: function() {
        const placeholder = document.getElementById('footer-placeholder');
        if (!placeholder) return;
        
        placeholder.innerHTML = `
            <footer class="footer-dark py-5">
                <!-- Footer logic exactly as index.html -->
                <div class="container text-center">
                    <p class="text-gray-600 smaller">© 2026 TechMart. India's Most Trusted Tech Store.</p>
                </div>
            </footer>
        `;
    },

    injectAIChat: function() {
        if (!document.querySelector('.ai-chat-widget')) {
            // This is handled by ai-chat.js automatically in its init
        }
    },

    injectToasts: function() {
        if (!document.getElementById('tech-toast-container')) {
            document.body.insertAdjacentHTML('beforeend', '<div id="tech-toast-container"></div>');
        }
    },

    logout: function() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    },

    initTheme: function() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Inject the theme switcher button
        const container = document.querySelector('.nav-btns') || document.querySelector('.navbar-actions');
        if (container && !document.getElementById('themeToggleBtn')) {
            const toggleBtn = document.createElement('button');
            toggleBtn.id = 'themeToggleBtn';
            toggleBtn.className = 'theme-toggle-btn';
            toggleBtn.style.background = 'none';
            toggleBtn.style.border = 'none';
            toggleBtn.style.color = 'inherit';
            toggleBtn.style.cursor = 'pointer';
            toggleBtn.style.fontSize = '18px';
            toggleBtn.style.padding = '8px';
            toggleBtn.style.display = 'flex';
            toggleBtn.style.alignItems = 'center';
            toggleBtn.style.justifyContent = 'center';
            toggleBtn.style.marginLeft = '12px';
            
            // Initial icon
            toggleBtn.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            
            toggleBtn.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                toggleBtn.innerHTML = newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            });
            
            container.insertBefore(toggleBtn, container.firstChild);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => SharedUI.init());
