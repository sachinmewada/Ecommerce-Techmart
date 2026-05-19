/**
 * TechMart Smart Notifications mapping natively - Flipkart Edition
 */

const NotifSystem = {
    socket: null,
    unreadCount: 0,

    init: function() {
        this.connectSocket();
        this.renderBell();
        this.requestPushPermission();
        
        // Define global showToast if missing mapping natively
        if (!window.showToast) {
            window.showToast = (msg) => {
                const toast = document.createElement('div');
                toast.className = 'tech-toast';
                toast.textContent = msg;
                document.getElementById('tech-toast-container')?.appendChild(toast);
                setTimeout(() => toast.remove(), 3000);
            };
        }
    },

    connectSocket: function() {
        if (typeof io === 'undefined') return;
        this.socket = io();

        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.user_id) {
            this.socket.emit('join_user_room', user.user_id);
        }

        this.socket.on('notification', (data) => {
            this.handleIncoming(data);
        });
    },

    renderBell: function() {
        const placeholder = document.getElementById('notif-placeholder');
        if (!placeholder) return;

        placeholder.innerHTML = `
            <div class="dropdown">
                <a href="#" class="nav-link-item position-relative text-white" data-bs-toggle="dropdown" id="notifBell">
                    <i class="fas fa-bell fs-5"></i>
                    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger d-none" id="notifBadge">
                        0
                    </span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 p-0" style="width: 320px; max-height: 400px; overflow-y: auto;">
                    <li class="p-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                        <h6 class="m-0 fw-bold text-dark">Notifications</h6>
                        <a href="javascript:void(0)" class="smaller text-primary text-decoration-none" onclick="NotifSystem.markAllRead()">Mark all as read</a>
                    </li>
                    <div id="notifList" class="p-0">
                        <li class="p-4 text-center text-muted smaller">No new notifications</li>
                    </div>
                </ul>
            </div>
        `;
    },

    handleIncoming: function(data) {
        this.unreadCount++;
        this.updateBadge();
        this.addToList(data);
        this.showPush(data);
        window.showToast(data.message);
    },

    updateBadge: function() {
        const badge = document.getElementById('notifBadge');
        if (!badge) return;
        if (this.unreadCount > 0) {
            badge.textContent = this.unreadCount;
            badge.classList.remove('d-none');
        } else {
            badge.classList.add('d-none');
        }
    },

    addToList: function(data) {
        const list = document.getElementById('notifList');
        if (!list) return;

        if (list.innerHTML.includes('No new notifications')) list.innerHTML = '';

        const itemHtml = `
            <li class="p-3 border-bottom bg-light cursor-pointer">
                <div class="d-flex gap-3">
                    <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 35px; height: 35px; min-width: 35px;">
                        <i class="fas fa-info-circle"></i>
                    </div>
                    <div>
                        <p class="smaller m-0 text-dark fw-bold">${data.message}</p>
                        <span class="smaller text-muted" style="font-size: 10px;">Just now</span>
                    </div>
                </div>
            </li>
        `;
        list.insertAdjacentHTML('afterbegin', itemHtml);
    },

    markAllRead: function() {
        this.unreadCount = 0;
        this.updateBadge();
        document.querySelectorAll('#notifList li').forEach(li => li.classList.remove('bg-light'));
    },

    requestPushPermission: function() {
        if ('Notification' in window && Notification.permission !== 'granted') {
            Notification.requestPermission();
        }
    },

    showPush: function(data) {
        if (Notification.permission === 'granted' && document.hidden) {
            new Notification('TechMart Update', { body: data.message });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => NotifSystem.init());
