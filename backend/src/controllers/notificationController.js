const { sendPushNotification } = require('../services/notificationService');

async function sendSmartNotification(req, res) {
  const { token, type } = req.body;
  const presets = {
    motivation: {
      title: 'Motivation du jour',
      body: 'Tu es à une action de ton prochain palier. Continue !',
    },
    reminder: {
      title: 'Rappel objectif',
      body: 'N’oublie pas ton plan du jour pour ton objectif principal.',
    },
    advice: {
      title: 'Conseil IA',
      body: 'Astuce: Priorise 1 tâche à fort impact avant midi.',
    },
  };

  const preset = presets[type] || presets.advice;
  const result = await sendPushNotification(token, preset.title, preset.body, { type });
  res.json(result);
}

module.exports = { sendSmartNotification };
