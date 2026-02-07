const express = require('express');
const router = express.Router();

// Import Controllers
const claimController = require('../app/controllers/claimController');
const claimantController = require('../app/controllers/claimantController');
const policyController = require('../app/controllers/policyController');
const authController = require('../app/controllers/authController');

// Import Middleware
const { requireAuth } = require('../app/middleware/authMiddleware');

// ===== Authentication Routes (Public) =====
router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

// ===== Protected Routes (Require Login) =====

// Claims Routes
router.get('/', requireAuth, claimController.list);
router.get('/claim/new', requireAuth, claimController.showForm);
router.post('/claim/new', requireAuth, claimController.createClaim);

// Claimants Routes
router.get('/claimants', requireAuth, claimantController.list);
router.get('/claimants/new', requireAuth, claimantController.showForm);
router.post('/claimants/new', requireAuth, claimantController.create);
router.get('/claimants/:id/edit', requireAuth, claimantController.showEditForm);
router.post('/claimants/:id/edit', requireAuth, claimantController.update);
router.get('/claimants/:id/delete', requireAuth, claimantController.delete);

// Policies Routes
router.get('/policies', requireAuth, policyController.list);
router.get('/policies/:policyNo', requireAuth, policyController.showDetails);

module.exports = router;