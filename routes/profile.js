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

router.get('/', auth, (req, res) => {
  db.get('SELECT id, email, role, full_name, education, skills, projects_link FROM users WHERE id = ?', [req.user.userId], (err, row) => res.json(row || {}));
});

router.put('/', auth, (req, res) => {
  const { full_name, education, skills, projects_link } = req.body;
  db.run('UPDATE users SET full_name = ?, education = ?, skills = ?, projects_link = ? WHERE id = ?', [full_name, education, skills, projects_link, req.user.userId], () => res.json({ message: 'Профиль обновлён' }));
});

module.exports = router;
