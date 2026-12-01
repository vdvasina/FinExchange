const express = require('express');
const db = require('../config/db');
const { authenticateToken, requireRole } = require('../middleware/authMiddleware');
const { changeApplicationStatus } = require('../services/applicationService');
const router = express.Router();

router.post('/', authenticateToken, requireRole('student'), (req, res) => {
  db.run('INSERT INTO applications (student_id, vacancy_id, status) VALUES (?, ?, "new")', [req.user.userId, req.body.vacancy_id], function (err) {
    if (err) return res.status(400).json({ error: 'Вы уже откликались на эту стажировку' });
    db.run('INSERT INTO status_history (application_id, old_status, new_status) VALUES (?, NULL, "new")', [this.lastID]);
    res.status(201).json({ id: this.lastID, message: 'Отклик отправлен!' });
  });
});

router.get('/my', authenticateToken, (req, res) => {
  if (req.user.role === 'student') {
    db.all('SELECT a.*, v.title, v.payment, v.format FROM applications a JOIN vacancies v ON a.vacancy_id = v.id WHERE a.student_id = ?', [req.user.userId], (err, rows) => res.json(rows || []));
  } else {
    db.all('SELECT a.*, v.title, u.email as student_email, u.full_name, u.skills, u.education, u.projects_link FROM applications a JOIN vacancies v ON a.vacancy_id = v.id JOIN users u ON a.student_id = u.id WHERE v.owner_id = ?', [req.user.userId], (err, rows) => res.json(rows || []));
  }
});

router.patch('/:id/status', authenticateToken, requireRole('employer'), (req, res) => {
  changeApplicationStatus(req.params.id, req.body.status, (err, result) => err ? res.status(err.code).json({ error: err.message }) : res.json(result));
});

router.get('/notifications', authenticateToken, (req, res) => {
  db.all('SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC', [req.user.userId], (err, rows) => res.json(rows || []));
});

module.exports = router;
