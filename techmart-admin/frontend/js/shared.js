/**
 * TechMart Shared Controller - Oceanic UI & Chat Support
 */

document.addEventListener('DOMContentLoaded', () => {
    initShared();
    injectChatWidget();
});

function initShared() {
    console.log('--- TechMart Global Engine Initialized ---');
    updateCartBadge();
    checkAuthStatus();
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
        b.textContent = cart.length;
        b.style.display = cart.length > 0 ? 'flex' : 'none';
    });
}

function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const loginBtn = document.getElementById('navbarLoginBtn');
    if (loginBtn && user.name) {
        loginBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${user.name.split(' ')[0]}`;
        loginBtn.onclick = () => window.location.href = '/profile.html';
    }
}

function injectChatWidget() {
    const chatHTML = `
        <div id="techmart-chat" style="position:fixed; bottom:20px; right:20px; z-index:9999; font-family:'Inter', sans-serif">
            <!-- Floating Button -->
            <div id="chat-bubble" style="width:60px; height:60px; background:var(--fk-blue); border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff; cursor:pointer; box-shadow:0 4px 15px rgba(0,0,0,0.2); transition:0.3s" onclick="toggleChat()">
                <i class="fas fa-comments fa-2x"></i>
            </div>

            <!-- Chat Window -->
            <div id="chat-window" style="display:none; width:350px; height:450px; background:#fff; border-radius:15px; position:absolute; bottom:80px; right:0; box-shadow:0 10px 30px rgba(0,0,0,0.15); overflow:hidden; flex-direction:column">
                <div style="background:var(--fk-blue); color:#fff; padding:20px; display:flex; justify-content:space-between; align-items:center">
                    <div style="display:flex; align-items:center; gap:10px">
                        <div style="width:10px; height:10px; background:#4ade80; border-radius:50%"></div>
                        <span style="font-weight:700">TechMart Support</span>
                    </div>
                    <i class="fas fa-times" style="cursor:pointer" onclick="toggleChat()"></i>
                </div>
                <div id="chat-messages" style="flex:1; padding:20px; overflow-y:auto; background:#f8fafc; font-size:14px; display:flex; flex-direction:column; gap:15px">
                    <div style="background:#e2e8f0; padding:10px 15px; border-radius:15px 15px 15px 0; align-self:flex-start; max-width:80%">
                        Hello! How can I help you today?
                    </div>
                </div>
                <div style="padding:15px; border-top:1px solid #eee; display:flex; gap:10px">
                    <input type="text" id="chat-input" placeholder="Type a message..." style="flex:1; border:none; outline:none; font-size:14px">
                    <button onclick="sendChatMessage()" style="background:none; border:none; color:var(--fk-blue); cursor:pointer"><i class="fas fa-paper-plane fa-lg"></i></button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatHTML);
}

function toggleChat() {
    const win = document.getElementById('chat-window');
    win.style.display = win.style.display === 'none' ? 'flex' : 'none';
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const container = document.getElementById('chat-messages');
    
    // User Message
    container.innerHTML += `
        <div style="background:var(--fk-blue); color:#fff; padding:10px 15px; border-radius:15px 15px 0 15px; align-self:flex-end; max-width:80%">
            ${msg}
        </div>
    `;
    
    input.value = '';
    container.scrollTop = container.scrollHeight;

    // Simulated Bot Reply
    setTimeout(() => {
        container.innerHTML += `
            <div style="background:#e2e8f0; padding:10px 15px; border-radius:15px 15px 15px 0; align-self:flex-start; max-width:80%">
                Our team will assist you shortly. In the meantime, you can check your <a href="/my-orders.html" style="color:var(--fk-blue)">Orders</a> for updates.
            </div>
        `;
        container.scrollTop = container.scrollHeight;
    }, 1000);
}
