const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');

const DB_FILE = path.join(__dirname, 'data.sqlite');

// Initialize DB if missing
const initSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

const dbExists = fs.existsSync(DB_FILE);
const db = new sqlite3.Database(DB_FILE);

db.serialize(() => {
  if (!dbExists) {
    console.log('Initializing new SQLite database...');
    db.exec(initSql, (err) => {
      if (err) console.error('DB init error', err);
      else console.log('Database initialized.');
    });
  }
});

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple health check
app.get('/api/health', (req, res) => res.json({status:'ok', now: new Date().toISOString()}));

// Create entry
app.post('/api/entries', (req, res) => {
  const { name, email, country, phone } = req.body;
  if (!name || !email) return res.status(400).json({error:'name and email required'});
  const id = uuidv4();
  const ticket = 'T-' + Math.random().toString(36).substring(2,8).toUpperCase();
  const created_at = new Date().toISOString();
  db.run(
    `INSERT INTO users (id,name,email,country,phone,created_at) VALUES (?,?,?,?,?,?)`,
    [id,name,email,country||'',phone||'',created_at],
    function(err) {
      if (err) return res.status(500).json({error:'db error', detail: err});
      const user_id = id;
      const entry_id = uuidv4();
      db.run(
        `INSERT INTO entries (id,user_id,ticket_number,draw_id,created_at) VALUES (?,?,?,?,?)`,
        [entry_id,user_id,ticket,null,created_at],
        function(err2){
          if (err2) return res.status(500).json({error:'db error', detail: err2});
          return res.json({ok:true, ticket, entry_id});
        }
      );
    }
  );
});

// Get recent winners
app.get('/api/winners', (req, res) => {
  db.all(
    `SELECT w.id as winner_id, w.prize, w.claimed_at, u.name as winner_name, u.email, e.ticket_number, d.draw_date
     FROM winners w
     JOIN entries e ON e.id = w.entry_id
     JOIN users u ON u.id = e.user_id
     LEFT JOIN draws d ON d.id = w.draw_id
     ORDER BY w.claimed_at DESC
     LIMIT 20`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({error:'db error'});
      res.json(rows);
    }
  );
});

// Get testimonials
app.get('/api/testimonials', (req, res) => {
  db.all(`SELECT id,public_name,text,location,created_at FROM testimonials WHERE consent = 1 ORDER BY created_at DESC LIMIT 20`, [], (err, rows) => {
    if (err) return res.status(500).json({error:'db error'});
    res.json(rows);
  });
});

// Admin: add winner (in production protect this endpoint)
app.post('/api/admin/mark-winner', (req, res) => {
  const { entry_id, prize, draw_id } = req.body;
  if (!entry_id || !prize) return res.status(400).json({error:'entry_id and prize required'});
  const id = uuidv4();
  const claimed_at = new Date().toISOString();
  db.run(`INSERT INTO winners (id,draw_id,entry_id,prize,claimed_at) VALUES (?,?,?,?,?)`, [id, draw_id||null, entry_id, prize, claimed_at], function(err){
    if (err) return res.status(500).json({error:'db error', detail: err});
    res.json({ok:true, winner_id:id});
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server listening on port', PORT));
