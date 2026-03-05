require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const apiLimiter = require('./middleware/rateLimiter');
const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const coachRoutes = require('./routes/coachRoutes');
const planRoutes = require('./routes/planRoutes');
const marketplaceRoutes = require('./routes/marketplaceRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const { stripeWebhook } = require('./controllers/subscriptionController');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(apiLimiter);

app.post('/api/subscriptions/stripe-webhook', express.raw({ type: 'application/json' }), stripeWebhook);
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/coach', coachRoutes);
app.use('/api/plan', planRoutes);
app.use('/api/marketplace', marketplaceRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`AI Life Helper API running on port ${port}`);
});
