// Simple in-memory notifications for demo purposes
const notifications = [];

function createNotification(message, type = 'info') {
  const note = { id: `${Date.now()}`, message, type, createdAt: new Date().toISOString() };
  notifications.unshift(note);
  if (notifications.length > 100) notifications.pop();
  return note;
}

function listNotifications(req, res) {
  res.json({ notifications });
}

module.exports = { listNotifications, createNotification };

