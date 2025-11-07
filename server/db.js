// db.js
const sqlite3 = require('sqlite3').verbose();

// This just opens your existing SQLite file
const db = new sqlite3.Database('./primary_dev_populated.db', (err) => {
  if (err) console.error('Could not connect to DB', err);
  else console.log('Connected to SQLite database.');
});

module.exports = db;
