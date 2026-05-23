const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + '-' + file.originalname.replace(/[^a-zA-Z0-9.]/g, '_'))
  }
})
const upload = multer({ storage: storage })

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API: Login
app.post('/api/login', (req, res) => {
  const { usn, password, branch } = req.body;
  db.get(`SELECT * FROM users WHERE usn = ? AND password = ?`, [usn, password], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });
    
    const user = { ...row };
    if (branch) user.branch = branch;
    
    res.json({ user });
  });
});

// API: Register
app.post('/api/register', (req, res) => {
  const { usn, name, branch, sem, password } = req.body;
  const role = 'student';
  const section = 'A';
  const avatar = '🧑‍🎓';
  const banner = 'linear-gradient(135deg,#6366f1,#06b6d4)';

  db.run(`INSERT INTO users (usn, password, name, role, branch, sem, section, avatar, banner, github, linkedin) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '#', '#')`,
    [usn, password, name, role, branch, sem, section, avatar, banner],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'USN already exists' });
        }
        return res.status(500).json({ error: err.message });
      }
      db.get(`SELECT * FROM users WHERE id = ?`, [this.lastID], (err, row) => {
        res.json({ user: row });
      });
    });
});

// API: Get Users (for directory)
app.get('/api/students', (req, res) => {
  db.all(`SELECT usn, name, branch, sem, section, avatar, banner, github, linkedin FROM users WHERE role = 'student'`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// API: Documents
app.get('/api/documents', (req, res) => {
  const branch = req.query.branch;
  let query = `SELECT * FROM documents ORDER BY id DESC`;
  let params = [];
  if (branch && branch !== 'All') {
    query = `SELECT * FROM documents WHERE branch = ? OR branch = 'All' ORDER BY id DESC`;
    params = [branch];
  }
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/documents', upload.single('file'), (req, res) => {
  const { title, sem, branch, subject, desc, date } = req.body;
  const file_path = req.file ? '/uploads/' + req.file.filename : null;
  
  db.run(`INSERT INTO documents (title, sem, branch, subject, desc, file_path, date) VALUES (?, ?, ?, ?, ?, ?, ?)`, 
    [title, sem, branch || 'All', subject || '', desc, file_path, date], 
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, file_path });
  });
});

// API: Notifications
app.get('/api/notifications', (req, res) => {
  const branch = req.query.branch;
  let query = `SELECT * FROM notifications ORDER BY id DESC`;
  let params = [];
  if (branch && branch !== 'All') {
    query = `SELECT * FROM notifications WHERE branch = ? OR branch = 'All' ORDER BY id DESC`;
    params = [branch];
  }
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/notifications', (req, res) => {
  const { title, desc, branch, date } = req.body;
  db.run(`INSERT INTO notifications (title, desc, branch, date) VALUES (?, ?, ?, ?)`, 
    [title, desc, branch || 'All', date], 
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
  });
});

// API: Links
app.get('/api/links', (req, res) => {
  const branch = req.query.branch;
  let query = `SELECT * FROM links ORDER BY id DESC`;
  let params = [];
  if (branch && branch !== 'All') {
    query = `SELECT * FROM links WHERE branch = ? OR branch = 'All' ORDER BY id DESC`;
    params = [branch];
  }
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/links', (req, res) => {
  const { title, url, branch, date } = req.body;
  db.run(`INSERT INTO links (title, url, branch, date) VALUES (?, ?, ?, ?)`, 
    [title, url, branch || 'All', date], 
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
  });
});

// Fallback to serve index.html for SPA
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Express API Server running at http://localhost:${PORT}/`);
});
