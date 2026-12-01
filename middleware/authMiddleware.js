const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Токен авторизации отсутствует' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(403).json({ error: 'Недействительный токен' }); }
}

function requireRole(role) {
  return (req, res, next) => (!req.user || req.user.role !== role) ? res.status(403).json({ error: 'Доступ запрещён' }) : next();
}

module.exports = { authenticateToken, requireRole };
