const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('database.sqlite');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS auditorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descripcion TEXT,
    estado TEXT NOT NULL
  )`);
});

app.get('/api/auditorias', (req, res) => {
  db.all('SELECT * FROM auditorias', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/auditorias', (req, res) => {
  const { titulo, descripcion, estado } = req.body;
  db.run('INSERT INTO auditorias (titulo, descripcion, estado) VALUES (?, ?, ?)', [titulo, descripcion, estado], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, titulo, descripcion, estado });
  });
});

app.put('/api/auditorias/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, estado } = req.body;
  db.run('UPDATE auditorias SET titulo = ?, descripcion = ?, estado = ? WHERE id = ?', [titulo, descripcion, estado, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

app.listen(4000, () => console.log('✅ Backend corriendo en http://localhost:4000'));
