const db = require('../config/db');
class NotificationObserver {
  update({ studentId, vacancyTitle, newStatus }) {
    const labels = { viewed: 'просмотрен работодателем', invited: 'одобрен! Приглашение на собеседование', rejected: 'отклонён' };
    db.run('INSERT INTO notifications (user_id, message) VALUES (?, ?)', [studentId, `Отклик на «${vacancyTitle}» ${labels[newStatus] || newStatus}.`]);
  }
}
module.exports = new NotificationObserver();
