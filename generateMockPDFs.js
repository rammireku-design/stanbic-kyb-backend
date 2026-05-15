const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Output to Desktop/Bank_Mock_Documents
const desktopPath = path.join(require('os').homedir(), 'Desktop');
const outputDir = path.join(desktopPath, 'Bank_Mock_Documents');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

const mockDocuments = [
    {
        filename: 'Acme_Holdings_Inc.pdf',
        content: `CERTIFICATE OF INCORPORATION\n\nCompany Name: Acme Holdings Incorporated\nRegistration Number: REG-2019-AM22\nDate of Incorporation: 10 Nov 2019\nIndustry: Finance & Investment\n\nRegistered Address: 14 Bank Street, London, EC14\n\nThis document certifies the legal formation of the entity. Standard compliance regulations apply to all Holding corporate structures.`
    },
    {
        filename: 'Nexus_Logistics_Ltd.pdf',
        content: `OFFICIAL REGISTRY CERTIFICATE\n\nEntity Name: Nexus Logistics Ltd\nEntity ID / CRN: 11459820\nTax ID: GB 982 1104 33\nDate of Registration: 12 August 2015\n\nRegistered Office: Level 32, One Canada Square, London\n\nDeclared Beneficial Owners:\n- Sarah Jenkins, CEO\n- Michael Chen, CTO`
    },
    {
        filename: 'Invalid_Personal_Resume.pdf',
        content: `John Doe - Resume 2024\n\nExperience: Junior Developer at Random Startup.\nSkills: React, Node.js, CSS.\n\nThis is a standard resume and does not contain any corporate entity data, registration numbers, or official tax IDs.`
    }
];

mockDocuments.forEach(doc => {
    const pdf = new PDFDocument();
    pdf.pipe(fs.createWriteStream(path.join(outputDir, doc.filename)));
    pdf.fontSize(14).text(doc.content, 50, 50);
    pdf.end();
});

console.log('Success! Created 3 Mock PDFs in the "Bank_Mock_Documents" folder on your Desktop.');
