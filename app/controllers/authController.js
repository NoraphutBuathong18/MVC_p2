// Simple authentication controller
// For demo purposes - uses hardcoded credentials

const DEMO_USER = {
    username: 'admin',
    password: 'admin123'
};

// Show login form
exports.showLogin = (req, res) => {
    const error = req.query.error;
    res.render('auth/login', { error });
};

// Handle login
exports.login = (req, res) => {
    const { username, password } = req.body;

    if (username === DEMO_USER.username && password === DEMO_USER.password) {
        // Set session
        req.session.user = { username };
        req.session.isAuthenticated = true;
        res.redirect('/');
    } else {
        res.redirect('/login?error=invalid');
    }
};

// Handle logout
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};
