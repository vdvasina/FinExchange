require('dotenv').config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

exports.register = async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || password.length < 6 || !['student', 'employer'].includes(role)) {
    return res.status(400).json({ error: 'Некорректные данные регистрации' });
  }
  const hash = await bcrypt.hash(password, 10);
  db.run(
    'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
    [email, hash, role],
    function (err) {
      if (err) return res.status(400).json({ error: 'Email уже занят' });
      res.status(201).json({ message: 'Регистрация успешна', userId: this.lastID });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, role: user.role });
  });
};
