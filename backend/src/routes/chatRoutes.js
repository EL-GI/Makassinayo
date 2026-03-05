const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { authMiddleware } = require('../middleware/authMiddleware');
const { sendMessage, getHistory } = require('../controllers/chatController');

const router = express.Router();

router.post('/', authMiddleware, validate(z.object({ body: z.object({ message: z.string().min(1) }) })), sendMessage);
router.get('/history', authMiddleware, getHistory);

module.exports = router;
