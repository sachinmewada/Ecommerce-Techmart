// Using native fetch in Node 18+

const BASE_URL = 'http://localhost:5000/api';

async function testAuth() {
    console.log('--- Testing Unified Auth System ---');

    // 1. Register a new customer
    const regRes = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: 'Test Customer',
            email: `test_${Date.now()}@example.com`,
            password: 'customer123',
            phone: '1234567890'
        })
    });
    const regData = await regRes.json();
    console.log('Registration Response:', regRes.status, regData);

    // 2. Login as Admin
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: 'admin@techmart.com',
            password: 'admin123'
        })
    });
    const adminData = await adminLoginRes.json();
    console.log('Admin Login Role:', adminData.user?.role);
    console.log('Admin Token Payload:', JSON.parse(Buffer.from(adminData.accessToken.split('.')[1], 'base64').toString()));

    // 3. Login as the new Customer
    const custLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: regData.email || regRes.status === 201 ? regData.email : null, // Handle if needed
            // Wait, register doesn't return email, I'll use the one I sent
            email: `test_${Date.now()}@example.com`, // Need to keep track
            password: 'customer123'
        })
    });
    // Let's redo step 3 properly
}

async function runFixedTest() {
    const timestamp = Date.now();
    const customerEmail = `test_${timestamp}@example.com`;

    // 1. Register
    const regRes = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: 'Test Customer',
            email: customerEmail,
            password: 'customer123',
            phone: '1234567890'
        })
    });
    console.log('Registration Status:', regRes.status);

    // 2. Login as Customer
    const custLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: customerEmail, password: 'customer123' })
    });
    const custData = await custLoginRes.json();
    console.log('Customer Login Role:', custData.user?.role);
    console.log('Customer User Name:', custData.user?.name);
    
    // 3. Test "GET /me"
    const meRes = await fetch(`${BASE_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${custData.accessToken}` }
    });
    const meData = await meRes.json();
    console.log('Profile Me Response:', meRes.status, meData.email);

    // 4. Test Customer Addresses
    const addAddressRes = await fetch(`${BASE_URL}/customer/addresses`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${custData.accessToken}`
        },
        body: JSON.stringify({
            street: '123 Tech Lane',
            city: 'Silicon Valley',
            state: 'California',
            zip: '94025',
            is_default: true
        })
    });
    console.log('Add Address Status:', addAddressRes.status);

    const getAddressRes = await fetch(`${BASE_URL}/customer/addresses`, {
        headers: { 'Authorization': `Bearer ${custData.accessToken}` }
    });
    const addresses = await getAddressRes.json();
    console.log('Fetched Addresses Count:', addresses.length);
    // 5. Test Admin Only Route (Repair Images)
    console.log('Testing Admin Only Route access...');
    const repairRes = await fetch(`${BASE_URL}/admin/repair-images`, {
        headers: { 'Authorization': `Bearer ${custData.accessToken}` }
    });
    console.log('Customer accessing Admin Route (Expected 403):', repairRes.status);

    // 6. Login as Admin and test
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@techmart.com', password: 'admin123' })
    });
    const adminData = await adminLoginRes.json();
    console.log('Admin Login Status:', adminLoginRes.status);

    const adminRepairRes = await fetch(`${BASE_URL}/admin/repair-images`, {
        headers: { 'Authorization': `Bearer ${adminData.accessToken}` }
    });
    console.log('Admin accessing Admin Route (Expected 200):', adminRepairRes.status);
    
    console.log('--- Unified Auth System Test Complete ---');
}

runFixedTest().catch(console.error);
