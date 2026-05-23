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
    initTheme();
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
    if (document.querySelector('.ai-chat-widget') || window.TechBot) {
        return;
    }

    // 1. Dynamically load AI Chat stylesheet
    if (!document.querySelector('link[href*="ai-chat.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/css/ai-chat.css';
        document.head.appendChild(link);
    }

    const html = `
        <div class="ai-chat-widget">
            <div class="chat-trigger" id="chatTrigger" title="TechMart AI Support">
                <i class="fas fa-comment-dots"></i>
                <div class="notif-dot"></div>
            </div>

            <div class="chat-window" id="chatWindow" style="display: none;">
                <div class="chat-header">
                    <div class="bot-avatar-sm">T</div>
                    <div class="chat-header-info">
                        <h6>TechMart AI Assistant</h6>
                        <div class="online-status">
                            <span class="status-dot"></span> Online
                        </div>
                    </div>
                    <div class="chat-controls">
                        <i class="fas fa-minus" onclick="TechBot.toggle()"></i>
                        <i class="fas fa-times" onclick="TechBot.toggle()"></i>
                    </div>
                </div>

                <div class="chat-body" id="chatBody"></div>

                <div class="quick-replies" id="quickReplies">
                    <div class="reply-chip" onclick="TechBot.handleQuickReply('Track my order')">Track my order</div>
                    <div class="reply-chip" onclick="TechBot.handleQuickReply('Return/Refund')">Return/Refund</div>
                    <div class="reply-chip" onclick="TechBot.handleQuickReply('Product help')">Product help</div>
                    <div class="reply-chip" onclick="TechBot.handleQuickReply('Talk to human')">Talk to human</div>
                </div>

                <div class="chat-footer">
                    <div class="chat-input-wrapper">
                        <input type="text" id="chatInput" placeholder="Type your message...">
                        <div class="chat-send-btn" onclick="TechBot.handleSend()">
                            <i class="fas fa-paper-plane"></i>
                        </div>
                    </div>
                    <div class="ai-powered-tag">Powered by TechMart AI</div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    // 2. Initialize TechBot Engine
    window.TechBot = {
        isOpen: false,
        history: JSON.parse(localStorage.getItem('chatHistory') || '[]'),
        responses: {
            greetings: ["hi", "hello", "hey", "hlo", "namaste", "morning", "afternoon", "evening"],
            order_track: ["track", "order", "status", "where", "delivery", "reached"],
            returns: ["return", "refund", "cancel", "exchange", "faulty", "wrong"],
            payment: ["payment", "pay", "upi", "card", "cod", "bank", "emi"],
            delivery_info: ["delivery", "shipping", "when", "days", "charges"],
            discount: ["coupon", "offer", "discount", "promo", "code", "sale"],
            product_help: ["laptop", "phone", "tv", "camera", "specs", "best", "compare"],
            complaint: ["complaint", "problem", "issue", "bad", "worst", "broken"],
            human: ["human", "agent", "person", "support", "call", "talk"]
        },

        init: function() {
            this.bindEvents();
            if (this.history.length > 0) {
                this.history.forEach(msg => this.appendMessage(msg.text, msg.type, false));
            } else {
                this.sendBotGreeting();
            }
        },

        bindEvents: function() {
            document.getElementById('chatTrigger').addEventListener('click', () => this.toggle());
            document.getElementById('chatInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleSend();
            });
        },

        toggle: function() {
            this.isOpen = !this.isOpen;
            const win = document.getElementById('chatWindow');
            win.style.display = this.isOpen ? 'flex' : 'none';
            if (this.isOpen) {
                document.querySelector('.notif-dot').style.display = 'none';
                this.scrollToBottom();
            }
        },

        sendBotGreeting: function() {
            const hour = new Date().getHours();
            let greeting = "Hi! I'm TechMart's AI Assistant.";
            if (hour < 12) greeting = "Good morning! " + greeting;
            else if (hour < 17) greeting = "Good afternoon! " + greeting;
            else if (hour < 21) greeting = "Good evening! " + greeting;
            else greeting = "Working late? " + greeting;

            const user = JSON.parse(localStorage.getItem('user') || '{}');
            if (user.name) greeting = `Hello ${user.name.split(' ')[0]}! ` + greeting;

            this.botReply(greeting + " How can I help you today?");
        },

        handleSend: function() {
            const input = document.getElementById('chatInput');
            const text = input.value.trim();
            if (!text) return;

            this.appendMessage(text, 'user');
            input.value = '';
            this.processUserMessage(text);
        },

        handleQuickReply: function(text) {
            this.appendMessage(text, 'user');
            this.processUserMessage(text);
        },

        processUserMessage: function(msg) {
            const text = msg.toLowerCase();
            this.showTypingIndicator();

            setTimeout(() => {
                this.removeTypingIndicator();

                if (this.matches(text, 'greetings')) {
                    this.botReply("Hello! Welcome to TechMart. How can I help you find the perfect tech today?");
                } 
                else if (this.matches(text, 'order_track')) {
                    this.botReply("Please share your Order ID (e.g. TM-12345) and I'll check its current location for you!");
                }
                else if (this.matches(text, 'returns')) {
                    this.botReply("You can return items within 7 days of delivery. Would you like to start a return request now?");
                    this.addOptions(["Yes, Start Return", "No, Just checking"]);
                }
                else if (this.matches(text, 'payment')) {
                    this.botReply("We accept UPI, Credit/Debit Cards, Net Banking and Cash on Delivery. EMI is also available on orders above ₹5,000!");
                }
                else if (this.matches(text, 'delivery_info')) {
                    this.botReply("Standard delivery takes 3-5 days (FREE above ₹999). Express delivery is available for ₹99!");
                }
                else if (this.matches(text, 'discount')) {
                    this.botReply("Active Offers:\n• NEW10 — 10% off for new users\n• TECH20 — ₹200 off above ₹2,000\n• FLASH50 — 50% off select items");
                }
                else if (this.matches(text, 'product_help')) {
                    this.botReply("I can help you find the perfect product! What's your budget range?");
                    this.addOptions(["Under ₹20K", "₹20K - ₹50K", "Above ₹50K"]);
                }
                else if (this.matches(text, 'complaint')) {
                    this.botReply("I'm sorry to hear you're having trouble. Let me create a priority ticket for you. Could you describe the issue?");
                }
                else if (this.matches(text, 'human')) {
                    this.botReply("Connecting you to a support agent... Expected wait time: 2 minutes. You can also reach us at support@techmart.com.");
                }
                else if (text.startsWith('tm-') || /^\d+$/.test(text)) {
                    this.checkOrder(text.toUpperCase());
                }
                else {
                    this.botReply("I didn't quite get that. Here is what I can help with:");
                    document.getElementById('quickReplies').style.display = 'flex';
                }
            }, 1000);
        },

        matches: function(text, key) {
            return this.responses[key].some(keyword => text.includes(keyword));
        },

        botReply: function(text) {
            this.appendMessage(text, 'bot');
            if (!this.isOpen) {
                document.querySelector('.notif-dot').style.display = 'block';
            }
        },

        appendMessage: function(text, type, save = true) {
            const body = document.getElementById('chatBody');
            if (!body) return;
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            const html = `
                <div class="chat-msg msg-${type}">
                    ${text.replace(/\n/g, '<br>')}
                    <span class="msg-time">${time}</span>
                </div>
            `;
            body.insertAdjacentHTML('beforeend', html);
            this.scrollToBottom();

            if (save) {
                this.history.push({ text, type, time });
                localStorage.setItem('chatHistory', JSON.stringify(this.history.slice(-20)));
            }
        },

        showTypingIndicator: function() {
            const html = `
                <div class="chat-msg msg-bot" id="typingIndicator">
                    <div class="typing-dots">
                        <div class="dot-bounce"></div>
                        <div class="dot-bounce"></div>
                        <div class="dot-bounce"></div>
                    </div>
                </div>
            `;
            document.getElementById('chatBody').insertAdjacentHTML('beforeend', html);
            this.scrollToBottom();
        },

        removeTypingIndicator: function() {
            const el = document.getElementById('typingIndicator');
            if (el) el.remove();
        },

        addOptions: function(options) {
            const container = document.getElementById('quickReplies');
            if (!container) return;
            container.innerHTML = options.map(opt => `
                <div class="reply-chip" onclick="TechBot.handleQuickReply('${opt}')">${opt}</div>
            `).join('');
            container.style.display = 'flex';
        },

        scrollToBottom: function() {
            const body = document.getElementById('chatBody');
            if (body) body.scrollTop = body.scrollHeight;
        },

        checkOrder: async function(orderId) {
            try {
                const id = orderId.replace('TM-', '');
                const response = await fetch(`/api/orders/${id}/track`);
                const data = await response.json();
                
                if (response.ok) {
                    this.botReply(`Order #${orderId} status: **${data.status}**\nEstimated Delivery: ${data.delivery_date || 'Within 3 days'}`);
                } else {
                    this.botReply(`I couldn't find an order with ID ${orderId}. Please check the number and try again.`);
                }
            } catch (err) {
                this.botReply("Sorry, I'm having trouble connecting to the tracking system right now.");
            }
        }
    };

    window.TechBot.init();
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Inject the theme switcher button into navigation bar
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
