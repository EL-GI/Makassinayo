const db = require('../config/db');
const { structuredAiResponse } = require('../services/aiService');

async function sendMessage(req, res) {
  const { message } = req.body;
  const response = await structuredAiResponse(message, 'assistant de vie AI');

  const insert = await db.query(
    `INSERT INTO conversations (user_id, message, response)
     VALUES ($1, $2, $3) RETURNING id, user_id, message, response, timestamp`,
    [req.user.id, message, JSON.stringify(response)],
  );

  res.status(201).json({ conversation: insert.rows[0] });
}

async function getHistory(req, res) {
  const result = await db.query(
    `SELECT id, message, response, timestamp
     FROM conversations WHERE user_id = $1 ORDER BY timestamp DESC LIMIT 100`,
    [req.user.id],
  );
  res.json({ conversations: result.rows });
}

module.exports = { sendMessage, getHistory };
