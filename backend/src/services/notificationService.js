const admin = require('../config/firebase');

async function sendPushNotification(token, title, body, data = {}) {
  if (!admin.apps.length) {
    return { delivered: false, reason: 'Firebase non configuré' };
  }

  await admin.messaging().send({
    token,
    notification: { title, body },
    data,
  });

  return { delivered: true };
}

module.exports = { sendPushNotification };
