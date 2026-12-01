const express = require('express');
const db = require('../config/db');
const { authenticateToken, requireRole } = require('../middleware/authMiddleware');
const { validateVacancyInput } = require('../middleware/validateInput');
const { searchVacancies } = require('../services/vacancyService');
const router = express.Router();

router.get('/', (req, res) => searchVacancies(req.query, (err, rows) => err ? res.status(500).json({ error: err.message }) : res.json(rows || [])));

router.post('/', authenticateToken, requireRole('employer'), validateVacancyInput, (req, res) => {
  const { title, description, requirements, conditions, format, payment, duration, contacts } = req.body;
  db.run('INSERT INTO vacancies (owner_id, title, description, requirements, conditions, format, payment, duration, contacts) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.user.userId, title, description, requirements, conditions, format, payment, duration || '3 месяца', contacts],
    function (err) { err ? res.status(400).json({ error: err.message }) : res.status(201).json({ id: this.lastID, message: 'Вакансия создана' }); }
  );
});

router.delete('/:id', authenticateToken, requireRole('employer'), (req, res) => {
  db.run('DELETE FROM vacancies WHERE id = ? AND owner_id = ?', [req.params.id, req.user.userId], () => res.json({ message: 'Удалено' }));
});

module.exports = router;
