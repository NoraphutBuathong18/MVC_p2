const fs = require('fs');
const path = require('path');

const claimsFile = path.join(__dirname, '../data/claims.json');

// อ่านข้อมูล
function readData() {
    const data = fs.readFileSync(claimsFile, 'utf8');
    return JSON.parse(data);
}

// บันทึกข้อมูล
function writeData(data) {
    fs.writeFileSync(claimsFile, JSON.stringify(data, null, 2));
}

// ดึงทั้งหมด
exports.getAll = () => {
    return readData();
};

// สูตรคำนวณ (คะแนนหลัก)
exports.calculateCompensation = (firstname, lastname, income) => {

    income = parseFloat(income);
    let compensation = 0;
    let type = "";

    if (income < 6500) {
        compensation = 6500;
        type = "รายได้น้อย";
    }
    else if (income <= 50000) {
        compensation = income;
        if (compensation > 20000) compensation = 20000;
        type = "ทั่วไป";
    }
    else {
        compensation = income / 5;
        if (compensation > 20000) compensation = 20000;
        type = "รายได้สูง";
    }

    return {
        id: Date.now(),
        firstname,
        lastname,
        income,
        type,
        compensation,
        date: new Date().toLocaleDateString()
    };
};

// บันทึก
exports.save = (claim) => {
    const data = readData();
    data.push(claim);
    writeData(data);
};