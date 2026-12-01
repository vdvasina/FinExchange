const db = require('../config/db');
const { getStateInstance } = require('../states/applicationStates');
const notificationObserver = require('../observers/notificationObserver');

function changeApplicationStatus(applicationId, nextStatus, callback) {
  db.get('SELECT a.*, v.title as vacancy_title FROM applications a JOIN vacancies v ON a.vacancy_id = v.id WHERE a.id = ?', [applicationId], (err, app) => {
    if (err) return callback({ code: 500, message: err.message });
    if (!app) return callback({ code: 404, message: 'Отклик не найден' });
    if (!getStateInstance(app.status).canTransitionTo(nextStatus)) {
      return callback({ code: 400, message: `Недопустимый переход из ${app.status} в ${nextStatus}` });
    }
    db.run('UPDATE applications SET status = ? WHERE id = ?', [nextStatus, app.id], (uErr) => {
      if (uErr) return callback({ code: 500, message: uErr.message });
      db.run('INSERT INTO status_history (application_id, old_status, new_status) VALUES (?, ?, ?)', [app.id, app.status, nextStatus]);
      notificationObserver.update({ studentId: app.student_id, vacancyTitle: app.vacancy_title, newStatus: nextStatus });
      callback(null, { id: app.id, status: nextStatus, message: 'Статус успешно обновлён' });
    });
  });
}

module.exports = { changeApplicationStatus };
