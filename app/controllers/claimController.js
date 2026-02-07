const Claim = require('../models/claimModel');

// หน้า list
exports.list = (req, res) => {
    const claims = Claim.getAll();
    res.render('claims/list', { claims });
};

// แสดงฟอร์ม
exports.showForm = (req, res) => {
    res.render('claims/form');
};

// สร้างคำขอ + คำนวณ
exports.createClaim = (req, res) => {

    const { firstname, lastname, income } = req.body;

    const result = Claim.calculateCompensation(firstname, lastname, income);

    Claim.save(result);

    res.redirect('/');
};