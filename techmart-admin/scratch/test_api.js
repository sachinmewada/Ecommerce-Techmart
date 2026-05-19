async function testRegistration() {
    try {
        const res = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test User',
                email: `test${Date.now()}@example.com`,
                password: 'password123'
            })
        });
        const data = await res.json();
        console.log('Registration Response:', data);
    } catch (err) {
        console.error('Registration Failed:', err.message);
    }
}

async function testLogin() {
    try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@techmart.com',
                password: 'admin123'
            })
        });
        const data = await res.json();
        console.log('Login Response:', data);
    } catch (err) {
        console.error('Login Failed:', err.message);
    }
}

async function run() {
    await testRegistration();
    await testLogin();
}

run();
