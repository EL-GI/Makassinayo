const stripe = require('../config/stripe');
const db = require('../config/db');

const planPriceMap = {
  PRO: process.env.STRIPE_PRO_PRICE_ID || 'price_pro_placeholder',
  PREMIUM: process.env.STRIPE_PREMIUM_PRICE_ID || 'price_premium_placeholder',
};

async function createCheckoutSession(req, res) {
  const { plan } = req.body;
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'subscription',
    line_items: [{ price: planPriceMap[plan], quantity: 1 }],
    success_url: `${process.env.CLIENT_URL}/subscription/success`,
    cancel_url: `${process.env.CLIENT_URL}/subscription/cancel`,
    metadata: { userId: String(req.user.id), plan },
  });
  res.json({ url: session.url, sessionId: session.id });
}

async function stripeWebhook(req, res) {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET || 'whsec_placeholder');
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = Number(session.metadata.userId);
    const plan = session.metadata.plan;

    await db.query(
      `INSERT INTO subscriptions (user_id, stripe_customer_id, plan, status, renewal_date)
       VALUES ($1,$2,$3,'active', NOW() + INTERVAL '1 month')
       ON CONFLICT (user_id) DO UPDATE SET
         stripe_customer_id = EXCLUDED.stripe_customer_id,
         plan = EXCLUDED.plan,
         status = EXCLUDED.status,
         renewal_date = EXCLUDED.renewal_date`,
      [userId, session.customer, plan],
    );

    await db.query('UPDATE users SET subscription_plan = $1 WHERE id = $2', [plan, userId]);
  }

  res.json({ received: true });
}

async function subscriptionStatus(req, res) {
  const result = await db.query('SELECT * FROM subscriptions WHERE user_id = $1', [req.user.id]);
  res.json({ subscription: result.rows[0] || null });
}

async function cancelSubscription(req, res) {
  const result = await db.query('SELECT stripe_customer_id FROM subscriptions WHERE user_id = $1', [req.user.id]);
  if (!result.rows[0]) return res.status(404).json({ message: 'Subscription not found' });

  await db.query("UPDATE subscriptions SET status = 'cancelled' WHERE user_id = $1", [req.user.id]);
  await db.query("UPDATE users SET subscription_plan = 'FREE' WHERE id = $1", [req.user.id]);
  res.json({ message: 'Subscription cancelled' });
}

module.exports = {
  createCheckoutSession,
  stripeWebhook,
  subscriptionStatus,
  cancelSubscription,
};
