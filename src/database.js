const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Initialize database
const dbPath = path.resolve(__dirname, "capacity_tracker.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to the SQLite database.");
  }
});

// Create table if it doesn't exist
const createTableQuery = `
CREATE TABLE IF NOT EXISTS capacity_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  name TEXT,
  yesterdays_achievements TEXT NOT NULL,
  todays_plan TEXT NOT NULL,
  yesterdays_ticket_ids TEXT NOT NULL,
  todays_ticket_ids TEXT NOT NULL
);
`;

db.run(createTableQuery, (err) => {
  if (err) {
    console.error("Error creating table:", err.message);
  } else {
    console.log("Table created or already exists.");
  }
});

module.exports = db;
