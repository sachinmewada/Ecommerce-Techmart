/**
 * TechMart Role-Based Router mapping natively
 */

const Router = {
    checkAccess: function() {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const path = window.location.pathname;
        const isLoggedIn = !!localStorage.getItem('accessToken');

        // 1. Redirect if logged in and on index.html
        if (isLoggedIn && (path.endsWith('index.html') || path === '/')) {
            if (user.role === 'admin') {
                window.location.href = 'admin/dashboard.html';
            }
        }

        // 2. Protect Admin Pages
        if (path.includes('/admin/') && user.role !== 'admin') {
            window.location.href = '../index.html';
        }

        // 3. Protect Customer Private Pages
        const privatePages = ['checkout.html', 'my-orders.html', 'profile.html', 'wishlist.html'];
        if (privatePages.some(p => path.endsWith(p)) && !isLoggedIn) {
            window.location.href = 'index.html?login=true';
        }
    }
};

Router.checkAccess();
