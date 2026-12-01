const db = require('../config/db');
function searchVacancies({ search = '', format = '' }, callback) {
  const params = [`%${search}%`];
  let sql = 'SELECT v.*, u.email as owner_email FROM vacancies v JOIN users u ON v.owner_id = u.id WHERE v.title LIKE ?';
  if (format) { sql += ' AND v.format = ?'; params.push(format); }
  db.all(sql, params, callback);
}
module.exports = { searchVacancies };
