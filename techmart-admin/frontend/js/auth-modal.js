/**
 * TechMart Auth Modal Controller mapping natively
 */

const AuthModal = {
    overlay: null,
    currentTab: 'login',

    init: function() {
        this.createModal();
        this.createToastContainer();
        this.bindGlobalEvents();
    },

    createToastContainer: function() {
        if (!document.getElementById('tech-toast-container')) {
            document.body.insertAdjacentHTML('beforeend', '<div id="tech-toast-container"></div>');
        }
    },

    createModal: function() {
        const html = `
            <div class="auth-modal-overlay" id="authOverlay">
                <div class="auth-modal">
                    <span class="auth-close" onclick="AuthModal.close()">&times;</span>
                    
                    <div class="auth-left">
                        <div class="mb-4">
                            <h2 id="authTitle">Login</h2>
                            <p id="authSubtext">Get access to your Orders, Wishlist and Recommendations</p>
                        </div>
                        <div class="auth-illustration">
                            <i class="fas fa-shopping-bag fa-4x opacity-50"></i>
                        </div>
                    </div>

                    <div class="auth-right">
                        <!-- TABS -->
                        <div id="authContent">
                            ${this.getLoginHTML()}
                        </div>
                        
                        <div class="mt-4 text-center">
                            <a href="javascript:void(0)" class="smaller-text auth-link" onclick="AuthModal.close()">Continue as Guest</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', html);
        this.overlay = document.getElementById('authOverlay');
    },

    getLoginHTML: function() {
        return `
            <div class="auth-tabs">
                <div class="auth-tab-link active" onclick="AuthModal.toggleLoginType(this, 'email')">Email</div>
                <div class="auth-tab-link" onclick="AuthModal.toggleLoginType(this, 'phone')">Mobile Number</div>
            </div>
            <form id="modalLoginForm">
                <div class="auth-form-group">
                    <label class="auth-label" id="loginLabel">Email Address</label>
                    <input type="text" class="auth-input" id="modalEmail" placeholder="Enter Email Address" required>
                </div>
                <div class="auth-form-group">
                    <label class="auth-label">Password</label>
                    <div class="auth-input-wrapper">
                        <input type="password" class="auth-input" id="modalPass" placeholder="Enter Password" required>
                        <i class="fas fa-eye auth-toggle-pass" onclick="AuthModal.togglePass(this)"></i>
                    </div>
                    <div class="text-end mt-1">
                        <a href="javascript:void(0)" class="smaller-text auth-link" onclick="AuthModal.switchTab('forgot')">Forgot?</a>
                    </div>
                </div>
                <button type="submit" class="btn-auth-primary">Login</button>
            </form>
            <div class="divider"><span>OR</span></div>
            <button class="btn-auth-google">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" width="18">
                Continue with Google
            </button>
            <button class="btn-auth-otp" onclick="AuthModal.switchTab('otp')">Request OTP</button>
            <div class="mt-5 text-center">
                <p class="smaller-text">New to TechMart? <a href="javascript:void(0)" class="auth-link" onclick="AuthModal.switchTab('signup')">Create an account</a></p>
            </div>
        `;
    },

    getSignupHTML: function() {
        return `
            <h5 class="fw-bold mb-4">Sign Up</h5>
            <form id="modalSignupForm">
                <div class="auth-form-group">
                    <label class="auth-label">Full Name</label>
                    <input type="text" class="auth-input" id="signupName" placeholder="Sachin Tendulkar" required>
                </div>
                <div class="auth-form-group">
                    <label class="auth-label">Email</label>
                    <input type="email" class="auth-input" id="signupEmail" placeholder="email@example.com" required>
                </div>
                <div class="auth-form-group">
                    <label class="auth-label">Mobile Number</label>
                    <input type="text" class="auth-input" id="signupPhone" placeholder="+91 00000 00000" required>
                </div>
                <div class="auth-form-group">
                    <label class="auth-label">Password</label>
                    <div class="auth-input-wrapper">
                        <input type="password" class="auth-input" id="signupPass" oninput="AuthModal.checkStrength(this.value)" required>
                        <i class="fas fa-eye auth-toggle-pass" onclick="AuthModal.togglePass(this)"></i>
                    </div>
                    <div class="strength-meter">
                        <div id="strengthBar" class="strength-bar"></div>
                    </div>
                </div>
                <div class="form-check mb-3">
                    <input type="checkbox" class="form-check-input" id="agreeTerms" required>
                    <label class="smaller-text text-muted" for="agreeTerms">I agree to Terms & Privacy Policy</label>
                </div>
                <button type="submit" class="btn-auth-primary">Create Account</button>
            </form>
            <div class="mt-4 text-center">
                <p class="smaller-text">Already have an account? <a href="javascript:void(0)" class="auth-link" onclick="AuthModal.switchTab('login')">Login →</a></p>
            </div>
        `;
    },

    getOTPHTML: function() {
        return `
            <h5 class="fw-bold mb-2">Verify OTP</h5>
            <p class="smaller-text text-muted mb-4">Enter 6-digit code sent to your mobile</p>
            <div class="otp-grid">
                <input type="text" class="otp-input" maxlength="1" oninput="AuthModal.moveFocus(this, 1)">
                <input type="text" class="otp-input" maxlength="1" oninput="AuthModal.moveFocus(this, 2)">
                <input type="text" class="otp-input" maxlength="1" oninput="AuthModal.moveFocus(this, 3)">
                <input type="text" class="otp-input" maxlength="1" oninput="AuthModal.moveFocus(this, 4)">
                <input type="text" class="otp-input" maxlength="1" oninput="AuthModal.moveFocus(this, 5)">
                <input type="text" class="otp-input" maxlength="1" oninput="AuthModal.moveFocus(this, 6)">
            </div>
            <button class="btn-auth-primary">Verify & Proceed</button>
            <div class="mt-4 text-center">
                <p class="smaller-text">Resend OTP in <span class="text-primary fw-bold" id="otpTimer">30s</span></p>
                <a href="javascript:void(0)" class="auth-link smaller-text" onclick="AuthModal.switchTab('login')">Back to Login</a>
            </div>
        `;
    },

    getForgotHTML: function() {
        return `
            <h5 class="fw-bold mb-2">Reset Password</h5>
            <p class="smaller-text text-muted mb-4">Enter your email to receive reset link</p>
            <form id="forgotForm">
                <div class="auth-form-group">
                    <label class="auth-label">Email Address</label>
                    <input type="email" class="auth-input" placeholder="email@example.com" required>
                </div>
                <button type="submit" class="btn-auth-primary">Send Reset Link</button>
            </form>
            <div class="mt-4 text-center">
                <a href="javascript:void(0)" class="auth-link smaller-text" onclick="AuthModal.switchTab('login')">Back to Login</a>
            </div>
        `;
    },

    open: function(tab = 'login') {
        this.overlay.style.display = 'flex';
        this.switchTab(tab);
        document.body.style.overflow = 'hidden';
    },

    close: function() {
        this.overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    },

    switchTab: function(tab) {
        const content = document.getElementById('authContent');
        const title = document.getElementById('authTitle');
        const sub = document.getElementById('authSubtext');

        if (tab === 'login') {
            content.innerHTML = this.getLoginHTML();
            title.textContent = 'Login';
            sub.textContent = 'Get access to your Orders, Wishlist and Recommendations';
            document.getElementById('modalLoginForm').onsubmit = (e) => this.handleLogin(e);
        } else if (tab === 'signup') {
            content.innerHTML = this.getSignupHTML();
            title.textContent = 'Sign Up';
            sub.textContent = 'Unlock exclusive benefits and premium tech offers natively';
            document.getElementById('modalSignupForm').onsubmit = (e) => this.handleSignup(e);
        } else if (tab === 'otp') {
            content.innerHTML = this.getOTPHTML();
            title.textContent = 'OTP';
            sub.textContent = 'Secure your account with 2-factor authentication strictly';
        } else if (tab === 'forgot') {
            content.innerHTML = this.getForgotHTML();
            title.textContent = 'Reset';
            sub.textContent = 'Get back into your TechMart account smoothly';
        }
    },

    toggleLoginType: function(el, type) {
        document.querySelectorAll('.auth-tab-link').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
        
        const label = document.getElementById('loginLabel');
        const input = document.getElementById('modalEmail');
        
        if (type === 'email') {
            label.textContent = 'Email Address';
            input.placeholder = 'Enter Email Address';
            input.type = 'email';
        } else {
            label.textContent = 'Mobile Number';
            input.placeholder = 'Enter 10-digit Mobile Number';
            input.type = 'tel';
        }
    },

    togglePass: function(el) {
        const input = el.previousElementSibling;
        if (input.type === 'password') {
            input.type = 'text';
            el.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            el.classList.replace('fa-eye-slash', 'fa-eye');
        }
    },

    checkStrength: function(val) {
        const bar = document.getElementById('strengthBar');
        bar.className = 'strength-bar';
        if (val.length === 0) return;
        if (val.length < 6) bar.classList.add('strength-weak');
        else if (val.length < 10) bar.classList.add('strength-fair');
        else bar.classList.add('strength-strong');
    },

    moveFocus: function(el, idx) {
        if (el.value && idx < 6) {
            el.parentElement.children[idx].focus();
        }
    },

    handleLogin: async function(e) {
        e.preventDefault();
        const email = document.getElementById('modalEmail').value;
        const password = document.getElementById('modalPass').value;
        const btn = e.target.querySelector('button');

        try {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            
            if (!response.ok) throw new Error(data.error || 'Login failed');
            
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            if (data.user.role === 'admin') {
                window.location.href = 'admin/dashboard.html';
            } else {
                window.location.href = 'index.html';
            }
        } catch (err) {
            showToast(err.message, 'error');
            btn.disabled = false;
            btn.textContent = 'Login';
        }
    },

    handleSignup: async function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const phone = document.getElementById('signupPhone').value;
        const password = document.getElementById('signupPass').value;
        const btn = e.target.querySelector('button');

        try {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, phone, password })
            });
            const data = await response.json();
            
            if (!response.ok) throw new Error(data.error || 'Signup failed');
            
            showToast('Account created! Please login.', 'success');
            this.switchTab('login');
        } catch (err) {
            showToast(err.message, 'error');
            btn.disabled = false;
            btn.textContent = 'Create Account';
        }
    },

    bindGlobalEvents: function() {
        window.onclick = (e) => {
            if (e.target === this.overlay) this.close();
        };
    }
};

AuthModal.init();
window.openLoginModal = (tab) => AuthModal.open(tab);

/**
 * Global Toast Utility mapping natively
 */
window.showToast = function(message, type = 'info') {
    const container = document.getElementById('tech-toast-container');
    if (!container) return;

    const id = 'toast-' + Date.now();
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    const html = `
        <div class="tech-toast ${type}" id="${id}">
            <div class="toast-icon"><i class="fas ${icons[type] || icons.info}"></i></div>
            <div class="toast-content">
                <div class="toast-title">${type.toUpperCase()}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', html);
    
    setTimeout(() => {
        const toast = document.getElementById(id);
        if (toast) {
            toast.classList.add('slide-out');
            setTimeout(() => toast.remove(), 400);
        }
    }, 4000);
};
