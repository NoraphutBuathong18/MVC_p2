const express = require('express');
const session = require('express-session');
const app = express();
const path = require('path');
require('dotenv').config();

// Session configuration
app.use(session({
    secret: 'your-secret-key-change-this-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// รับค่าจาก form
app.use(express.urlencoded({ extended: true }));

// static files
app.use(express.static('public'));

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'app/views'));

// Make auth status available to all views
const { isAuthenticated } = require('./app/middleware/authMiddleware');
app.use(isAuthenticated);

// routes
const webRoutes = require('./routes/web');
app.use('/', webRoutes);

// ***** จุดสำคัญ *****
const PORT = 3000;   // << อย่าใช้ process.env ก่อน

app.listen(PORT, () => {
    console.log('Server running at http://localhost:' + PORT);
});