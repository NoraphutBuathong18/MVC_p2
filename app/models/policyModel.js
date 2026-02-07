const fs = require('fs');
const path = require('path');

const policiesFile = path.join(__dirname, '../data/policies.json');

// Read data
function readData() {
    const data = fs.readFileSync(policiesFile, 'utf8');
    return JSON.parse(data);
}

// Get all policies
exports.getAll = () => {
    return readData();
};

// Get by policy number
exports.getByPolicyNo = (policyNo) => {
    const policies = readData();
    return policies.find(p => p.policyNo === policyNo);
};

// Get policy by income (determine which policy applies)
exports.getPolicyByIncome = (income) => {
    const policies = readData();
    const incomeNum = parseFloat(income);

    return policies.find(p =>
        incomeNum >= p.minIncome && incomeNum <= p.maxIncome
    );
};
