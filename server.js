const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('finance.db');

db.run(`
  CREATE TABLE IF NOT EXISTS gastos (
    id INTEGER PRIMARY KEY,
    userId INTEGER,
    mes TEXT,
    salary REAL,
    meta REAL,
    desc TEXT,
    amount REAL
  );
`);

app.post('/salvarMes', (req, res) => {
  const { userId, mes, salary, meta } = req.body;

  db.run(
    "INSERT INTO gastos (userId, mes, salary, meta) VALUES (?, ?, ?, ?)",
    [userId, mes, salary, meta],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send({ ok: true });
    }
  );
});

app.get('/mes/:userId/:mes', (req, res) => {
  const { userId, mes } = req.params;

  db.all(
    "SELECT * FROM gastos WHERE userId = ? AND mes = ?",
    [userId, mes],
    (err, rows) => {
      if (err) return res.status(500).send(err);
      res.send(rows);
    }
  );
});

app.post('/addGasto', (req, res) => {
  const { userId, mes, desc, amount } = req.body;

  db.run(
    "INSERT INTO gastos (userId, mes, desc, amount) VALUES (?, ?, ?, ?)",
    [userId, mes, desc, amount],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send({ ok: true });
    }
  );
});

app.delete('/deleteGasto/:id', (req, res) => {
  db.run(
    "DELETE FROM gastos WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send({ ok: true });
    }
  );
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
