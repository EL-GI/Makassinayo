const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { authMiddleware } = require('../middleware/authMiddleware');
const { sendSmartNotification } = require('../controllers/notificationController');

const router = express.Router();
router.post(
  '/send-smart',
  authMiddleware,
  validate(z.object({ body: z.object({ token: z.string(), type: z.enum(['motivation', 'reminder', 'advice']) }) })),
  sendSmartNotification,
);

module.exports = router;
