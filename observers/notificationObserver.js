class StatusEventManager {
  constructor() {
    this.subscribers = [];
  }

  subscribe(fn) {
    this.subscribers.push(fn);
  }

  notify(eventData) {
    this.subscribers.forEach((fn) => {
      try {
        fn(eventData);
      } catch (err) {
        console.error('[Observer Error]:', err.message);
      }
    });
  }
}

const statusEventManager = new StatusEventManager();
const inMemoryNotifications = [];

statusEventManager.subscribe(({ applicationId, studentId, oldStatus, newStatus }) => {
  inMemoryNotifications.push({
    id: inMemoryNotifications.length + 1,
    studentId,
    applicationId,
    message: `Статус вашего отклика #${applicationId} изменён с "${oldStatus}" на "${newStatus}"`,
    createdAt: new Date().toISOString(),
    isRead: false
  });
});

module.exports = { statusEventManager, inMemoryNotifications };
