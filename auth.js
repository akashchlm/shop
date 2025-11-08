// Authentication System for Admin Panel

// Initialize admin credentials if not exists
function initializeAdmin() {
    const admin = localStorage.getItem('admin');
    if (!admin) {
        // Default admin credentials (should be changed on first login)
        const defaultAdmin = {
            username: 'admin',
            password: 'admin123' // Should be changed
        };
        localStorage.setItem('admin', JSON.stringify(defaultAdmin));
    }
}

// Get admin credentials
function getAdmin() {
    const admin = localStorage.getItem('admin');
    return admin ? JSON.parse(admin) : null;
}

// Save admin credentials
function saveAdmin(adminData) {
    localStorage.setItem('admin', JSON.stringify(adminData));
}

// Check if user is logged in
function isLoggedIn() {
    return sessionStorage.getItem('adminLoggedIn') === 'true';
}

// Set login status
function setLoggedIn(status) {
    if (status) {
        sessionStorage.setItem('adminLoggedIn', 'true');
    } else {
        sessionStorage.removeItem('adminLoggedIn');
    }
}

// Login function
function login(username, password) {
    const admin = getAdmin();
    if (!admin) {
        return { success: false, message: 'Admin account not found. Please register first.' };
    }
    
    if (admin.username === username && admin.password === password) {
        setLoggedIn(true);
        return { success: true, message: 'Login successful!' };
    } else {
        return { success: false, message: 'Invalid username or password.' };
    }
}

// Register/Update admin function
function register(username, password, confirmPassword) {
    if (!username || !password) {
        return { success: false, message: 'Username and password are required.' };
    }
    
    if (password !== confirmPassword) {
        return { success: false, message: 'Passwords do not match.' };
    }
    
    if (password.length < 6) {
        return { success: false, message: 'Password must be at least 6 characters long.' };
    }
    
    const adminData = {
        username: username,
        password: password
    };
    
    saveAdmin(adminData);
    setLoggedIn(true);
    return { success: true, message: 'Admin account created successfully!' };
}

// Logout function
function logout() {
    setLoggedIn(false);
    window.location.href = 'admin.html';
}

// Protect admin page
function protectAdminPage() {
    if (!isLoggedIn()) {
        window.location.href = 'admin-login.html';
    }
}

