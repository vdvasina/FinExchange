const express = require('express');
const db = require('../config/db');
const { authenticateToken } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', authenticateToken, (req, res) => {
  db.get('SELECT id, email, role, full_name, education, skills, projects_link FROM users WHERE id = ?', [req.user.userId], (err, row) => res.json(row || {}));
});

router.put('/', authenticateToken, (req, res) => {
  const { full_name, education, skills, projects_link } = req.body;
  db.run('UPDATE users SET full_name = ?, education = ?, skills = ?, projects_link = ? WHERE id = ?', [full_name, education, skills, projects_link, req.user.userId], () => res.json({ message: 'Профиль обновлён' }));
});

module.exports = router;
