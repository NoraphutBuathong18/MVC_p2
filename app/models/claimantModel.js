const fs = require('fs');
const path = require('path');

const claimantsFile = path.join(__dirname, '../data/claimants.json');

// Read data
function readData() {
    const data = fs.readFileSync(claimantsFile, 'utf8');
    return JSON.parse(data);
}

// Write data
function writeData(data) {
    fs.writeFileSync(claimantsFile, JSON.stringify(data, null, 2));
}

// Get all claimants
exports.getAll = () => {
    return readData();
};

// Get by ID
exports.getById = (id) => {
    const claimants = readData();
    return claimants.find(c => c.id === parseInt(id));
};

// Create new claimant
exports.create = (claimantData) => {
    const claimants = readData();
    const newClaimant = {
        id: Date.now(),
        ...claimantData,
        registeredDate: new Date().toLocaleDateString('th-TH')
    };
    claimants.push(newClaimant);
    writeData(claimants);
    return newClaimant;
};

// Update claimant
exports.update = (id, claimantData) => {
    const claimants = readData();
    const index = claimants.findIndex(c => c.id === parseInt(id));
    if (index !== -1) {
        claimants[index] = {
            ...claimants[index],
            ...claimantData,
            id: parseInt(id) // Ensure ID doesn't change
        };
        writeData(claimants);
        return claimants[index];
    }
    return null;
};

// Delete claimant
exports.delete = (id) => {
    const claimants = readData();
    const filtered = claimants.filter(c => c.id !== parseInt(id));
    writeData(filtered);
    return filtered.length < claimants.length; // Return true if deleted
};
