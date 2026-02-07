const Policy = require('../models/policyModel');

// List all policies
exports.list = (req, res) => {
    const policies = Policy.getAll();
    res.render('policies/list', { policies });
};

// Show policy details
exports.showDetails = (req, res) => {
    const policy = Policy.getByPolicyNo(req.params.policyNo);
    if (policy) {
        res.render('policies/details', { policy });
    } else {
        res.redirect('/policies');
    }
};
