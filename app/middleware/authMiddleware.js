// Authentication middleware
exports.requireAuth = (req, res, next) => {
    if (req.session && req.session.isAuthenticated) {
        next(); // User is authenticated, continue
    } else {
        res.redirect('/login'); // Not authenticated, redirect to login
    }
};

// Check if user is authenticated (for views)
exports.isAuthenticated = (req, res, next) => {
    res.locals.isAuthenticated = req.session && req.session.isAuthenticated;
    res.locals.user = req.session ? req.session.user : null;
    next();
};
