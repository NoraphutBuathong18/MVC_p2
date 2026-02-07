const Claimant = require('../models/claimantModel');

// List all claimants
exports.list = (req, res) => {
    const claimants = Claimant.getAll();
    res.render('claimants/list', { claimants });
};

// Show registration form
exports.showForm = (req, res) => {
    res.render('claimants/form', { claimant: null, action: 'create' });
};

// Create new claimant
exports.create = (req, res) => {
    const { firstname, lastname, age, address, phone, citizenId, income } = req.body;

    Claimant.create({
        firstname,
        lastname,
        age: parseInt(age),
        address,
        phone,
        citizenId,
        income: parseFloat(income)
    });

    res.redirect('/claimants');
};

// Show edit form
exports.showEditForm = (req, res) => {
    const claimant = Claimant.getById(req.params.id);
    if (claimant) {
        res.render('claimants/form', { claimant, action: 'edit' });
    } else {
        res.redirect('/claimants');
    }
};

// Update claimant
exports.update = (req, res) => {
    const { firstname, lastname, age, address, phone, citizenId, income } = req.body;

    Claimant.update(req.params.id, {
        firstname,
        lastname,
        age: parseInt(age),
        address,
        phone,
        citizenId,
        income: parseFloat(income)
    });

    res.redirect('/claimants');
};

// Delete claimant
exports.delete = (req, res) => {
    Claimant.delete(req.params.id);
    res.redirect('/claimants');
};
