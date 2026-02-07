const fs = require('fs');
const path = require('path');

const policiesFile = path.join(__dirname, '../data/policies.json');

function readData() {
    const data = fs.readFileSync(policiesFile, 'utf8');
    return JSON.parse(data);
}

exports.getAll = () => {
    return readData();
};

exports.getByPolicyNo = (policyNo) => {
    const policies = readData();
    return policies.find(p => p.policyNo === policyNo);
};

exports.getPolicyByIncome = (income) => {
    const policies = readData();
    const incomeNum = parseFloat(income);

    return policies.find(p =>
        incomeNum >= p.minIncome && incomeNum <= p.maxIncome
    );
};