const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { authMiddleware } = require('../middleware/authMiddleware');
const { listSkills, createService, createOrder, addReview } = require('../controllers/marketplaceController');

const router = express.Router();

router.get('/skills', listSkills);
router.post('/services', authMiddleware, validate(z.object({ body: z.object({ title: z.string(), description: z.string(), price: z.number().positive() }) })), createService);
router.post('/orders', authMiddleware, validate(z.object({ body: z.object({ service_id: z.number().int() }) })), createOrder);
router.post('/reviews', authMiddleware, validate(z.object({ body: z.object({ order_id: z.number().int(), rating: z.number().min(1).max(5), comment: z.string().min(2) }) })), addReview);

module.exports = router;
