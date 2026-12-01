const express = require('express');
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Нет токена' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(403).json({ error: 'Неверный токен' }); }
}

router.get('/', (req, res) => {
  const { search = '', format = '' } = req.query;
  let sql = `SELECT v.*, u.email as owner_email FROM vacancies v JOIN users u ON v.owner_id = u.id WHERE v.title LIKE '%${search}%'`;
  if (format) sql += ` AND v.format = '${format}'`;
  db.all(sql, [], (err, rows) => err ? res.status(500).json({ error: err.message }) : res.json(rows || []));
});

router.post('/', auth, (req, res) => {
  if (req.user.role !== 'employer') return res.status(403).json({ error: 'Только для работодателей' });
  const { title, description, requirements, conditions, format, payment, duration, contacts } = req.body;
  db.run('INSERT INTO vacancies (owner_id, title, description, requirements, conditions, format, payment, duration, contacts) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.user.userId, title, description, requirements, conditions, format, payment, duration || '3 месяца', contacts],
    function (err) { err ? res.status(400).json({ error: err.message }) : res.status(201).json({ id: this.lastID, message: 'Вакансия создана' }); }
  );
});

router.delete('/:id', auth, (req, res) => {
  db.run('DELETE FROM vacancies WHERE id = ? AND owner_id = ?', [req.params.id, req.user.userId], () => res.json({ message: 'Удалено' }));
});

module.exports = router;
