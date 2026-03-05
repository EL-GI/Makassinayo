const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { authMiddleware } = require('../middleware/authMiddleware');
const { generatePlan } = require('../controllers/planController');

const router = express.Router();
router.post('/', authMiddleware, validate(z.object({ body: z.object({ goal: z.string().min(3) }) })), generatePlan);

module.exports = router;
