const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Initialize tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usn TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    branch TEXT,
    sem TEXT,
    section TEXT,
    avatar TEXT,
    banner TEXT,
    github TEXT,
    linkedin TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    sem TEXT NOT NULL,
    branch TEXT,
    subject TEXT,
    desc TEXT,
    file_path TEXT,
    date TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    desc TEXT NOT NULL,
    branch TEXT,
    date TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    branch TEXT,
    date TEXT NOT NULL
  )`);

  // Insert default admin if not exists
  db.get(`SELECT id FROM users WHERE usn = ?`, ['admin'], (err, row) => {
    if (!row) {
      db.run(`INSERT INTO users (usn, password, name, role) VALUES (?, ?, ?, ?)`, 
      ['admin', 'admin123', 'Admin (Teacher)', 'admin']);
    }
  });
});

module.exports = db;
