const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { authMiddleware } = require('../middleware/authMiddleware');
const { runCoach } = require('../controllers/coachController');

const router = express.Router();
router.post('/:type', authMiddleware, validate(z.object({ body: z.object({ prompt: z.string().min(1) }) })), runCoach);

module.exports = router;
