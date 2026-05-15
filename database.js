const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'kyb_database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ', err.message);
    } else {
        console.log('Connected to the SQLite Enterprise Database.');
        
        // Create the core Applications Table
        db.run(`CREATE TABLE IF NOT EXISTS Applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            company_name TEXT,
            status TEXT DEFAULT 'Pending Review',
            risk_score INTEGER,
            risk_level TEXT,
            validation_issues TEXT,
            extracted_data TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) console.error("Error creating Applications table", err);
            else console.log("Applications table ready.");
        });

        // Create Documents Table
        db.run(`CREATE TABLE IF NOT EXISTS Documents (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            application_id INTEGER,
            file_name TEXT,
            file_path TEXT,
            upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (application_id) REFERENCES Applications(id)
        )`, (err) => {
            if (err) console.error("Error creating Documents table", err);
            else console.log("Documents table ready.");
        });
    }
});

module.exports = db;
