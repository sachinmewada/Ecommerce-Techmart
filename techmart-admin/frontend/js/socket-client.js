/**
 * TechMart Socket.io Client mapping natively
 * Handles real-time order updates and user notifications.
 */

const TechSocket = {
    socket: null,
    isLocal: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1',

    init: function() {
        const token = localStorage.getItem('accessToken');
        if (!token) return;

        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const userId = user.user_id || user.userId;

        if (!userId) return;

        // Backend endpoint mapping natively
        const serverUrl = this.isLocal ? 'http://localhost:5000' : 'https://techmart-admin-api.onrender.com';
        
        this.socket = io(serverUrl);

        this.socket.on('connect', () => {
            console.log('Connected to TechMart Logistics Node');
            // Join personal room for private notifications mapping natively
            this.socket.emit('join_user_room', userId);
        });

        // Listen for Global Notifications mapping natively
        this.socket.on('notification_new', (data) => {
            console.log('New Notification Received:', data);
            if (window.showToast) {
                window.showToast(data.message, 'info');
            }
            if (window.Navbar) {
                window.Navbar.updateNotificationBadge(true);
            }
        });

        // Listen for Order Status Updates (Generic fallback if not on tracking page)
        this.socket.on('order_status_updated', (data) => {
            console.log('Order Status Update:', data);
            // If on a different page, show a toast
            if (!window.location.pathname.includes('order-tracking.html')) {
                window.showToast(`Order #TM-${data.order_id} is now ${data.status}!`, 'success');
            }
        });
    }
};

// Auto-init on load if socket.io is available mapping natively
document.addEventListener('DOMContentLoaded', () => {
    if (typeof io !== 'undefined') {
        TechSocket.init();
    }
});
