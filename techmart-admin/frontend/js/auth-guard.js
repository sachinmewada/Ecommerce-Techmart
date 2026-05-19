/**
 * TechMart Auth Guard mapping natively safely
 */
(function() {
    const publicPages = ['index.html', 'home.html', 'products.html', 'login.html', 'register.html'];
    const adminPages = ['dashboard.html', 'inventory.html', 'orders.html', 'customers.html', 'reports.html'];
    
    const pathname = window.location.pathname;
    const currentPage = pathname.split('/').pop() || 'index.html';
    const token = localStorage.getItem('accessToken');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const isPublicPage = publicPages.includes(currentPage);
    const isAdminPage = pathname.includes('/admin/') || adminPages.includes(currentPage);

    // 1. Redirect to login if no token on protected pages safely
    if (!token && !isPublicPage) {
        window.location.href = '/login.html';
        return;
    }

    // 2. Admin Protection Mapping
    if (isAdminPage) {
        if (!token || !user || user.role !== 'admin') {
            console.warn('Access Denied: Admin role required strictly.');
            window.location.href = (user && user.role === 'customer') ? '/index.html' : '/login.html';
            return;
        }
    }

    // 3. Prevent staying on login page if already logged in (optional but premium)
    if (currentPage === 'login.html' && token) {
        if (user.role === 'admin') window.location.href = '/admin/dashboard.html';
        else window.location.href = '/index.html';
    }

    // 4. Token Expiry Check natively stably
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const expiry = payload.exp * 1000; // exp is in seconds
            if (Date.now() >= expiry) {
                console.error('Token expired perfectly.');
                localStorage.clear();
                window.location.href = '/login.html';
            }
        } catch (e) {
            localStorage.clear();
            window.location.href = '/login.html';
        }
    }
})();

