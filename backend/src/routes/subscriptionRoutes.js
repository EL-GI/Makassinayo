const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  createCheckoutSession,
  subscriptionStatus,
  cancelSubscription,
} = require('../controllers/subscriptionController');

const router = express.Router();

router.post('/create-checkout-session', authMiddleware, validate(z.object({ body: z.object({ plan: z.enum(['PRO', 'PREMIUM']) }) })), createCheckoutSession);
router.get('/subscription-status', authMiddleware, subscriptionStatus);
router.post('/cancel-subscription', authMiddleware, cancelSubscription);

module.exports = router;
