const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { register, login, oauthLogin, requestPasswordReset, resetPassword } = require('../controllers/authController');

const router = express.Router();

router.post(
  '/register',
  validate(z.object({ body: z.object({ name: z.string(), email: z.string().email(), password: z.string().min(8), country: z.string(), language: z.string() }) })),
  register,
);
router.post('/login', validate(z.object({ body: z.object({ email: z.string().email(), password: z.string().min(8) }) })), login);
router.post('/oauth', validate(z.object({ body: z.object({ email: z.string().email(), provider: z.enum(['google', 'apple']), name: z.string().optional() }) })), oauthLogin);
router.post('/password-reset/request', validate(z.object({ body: z.object({ email: z.string().email() }) })), requestPasswordReset);
router.post('/password-reset/confirm', validate(z.object({ body: z.object({ token: z.string(), newPassword: z.string().min(8) }) })), resetPassword);

module.exports = router;
