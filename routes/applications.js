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

router.post('/', auth, (req, res) => {
  if (req.user.role !== 'student') return res.status(403).json({ error: 'Только для студентов' });
  db.run('INSERT INTO applications (student_id, vacancy_id, status) VALUES (?, ?, "new")', [req.user.userId, req.body.vacancy_id], function (err) {
    if (err) return res.status(400).json({ error: 'Вы уже откликались на эту стажировку' });
    db.run('INSERT INTO status_history (application_id, old_status, new_status) VALUES (?, NULL, "new")', [this.lastID]);
    res.status(201).json({ id: this.lastID, message: 'Отклик отправлен!' });
  });
});

router.get('/my', auth, (req, res) => {
  if (req.user.role === 'student') {
    db.all('SELECT a.*, v.title, v.payment, v.format FROM applications a JOIN vacancies v ON a.vacancy_id = v.id WHERE a.student_id = ?', [req.user.userId], (err, rows) => res.json(rows || []));
  } else {
    db.all('SELECT a.*, v.title, u.email as student_email, u.full_name, u.skills, u.education, u.projects_link FROM applications a JOIN vacancies v ON a.vacancy_id = v.id JOIN users u ON a.student_id = u.id WHERE v.owner_id = ?', [req.user.userId], (err, rows) => res.json(rows || []));
  }
});

router.patch('/:id/status', auth, (req, res) => {
  const { status } = req.body;
  db.get('SELECT * FROM applications WHERE id = ?', [req.params.id], (err, app) => {
    if (!app) return res.status(404).json({ error: 'Отклик не найден' });
    if ((app.status === 'new' && ['viewed', 'rejected'].includes(status)) || (app.status === 'viewed' && ['invited', 'rejected'].includes(status))) {
      db.run('UPDATE applications SET status = ? WHERE id = ?', [status, app.id]);
      res.json({ message: 'Статус обновлён', status });
    } else {
      res.status(400).json({ error: 'Недопустимый переход статуса' });
    }
  });
});

router.get('/notifications', auth, (req, res) => {
  db.all('SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC', [req.user.userId], (err, rows) => res.json(rows || []));
});

module.exports = router;
