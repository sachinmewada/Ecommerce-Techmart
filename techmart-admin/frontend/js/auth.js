/**
 * TechMart Authentication Controller - Robust Edition
 */

async function handleLogin() {
    const emailEl = document.getElementById('email');
    const passwordEl = document.getElementById('password');
    
    const email = emailEl ? emailEl.value : '';
    const password = passwordEl ? passwordEl.value : '';

    console.log('Attempting login for:', email);

    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        console.log('Login API Response:', data);

        if (res.ok) {
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            const role = data.user.role.toLowerCase().trim();
            console.log('User Role detected:', role);

            if (role === 'admin') {
                console.log('Redirecting to Admin Dashboard...');
                window.location.href = '/admin/dashboard.html';
            } else {
                const urlParams = new URLSearchParams(window.location.search);
                const returnUrl = urlParams.get('return');
                console.log('Redirecting to Customer Area. Return URL:', returnUrl);
                window.location.href = returnUrl ? `/${returnUrl}` : '/';
            }
        } else {
            alert(data.error || 'Login failed');
        }
    } catch (e) {
        console.error('CRITICAL LOGIN ERROR:', e);
        alert('An error occurred during login. Check console for details.');
    }
}

async function handleRegister() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    console.log('Attempting registration for:', email);

    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }

    try {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();
        console.log('Registration API Response:', data);

        if (res.ok) {
            alert('Registration successful! Redirecting to login...');
            window.location.href = '/login.html';
        } else {
            const errMsg = data.error || data.message || 'Registration failed';
            alert(errMsg);
        }
    } catch (e) {
        console.error('CRITICAL REGISTRATION ERROR:', e);
        alert('An error occurred during registration. Check console for details.');
    }
}

function logout() {
    console.log('Logging out...');
    localStorage.clear();
    window.location.href = '/';
}
