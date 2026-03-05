const db = require('../config/db');

async function dashboardMetrics(req, res) {
  const [users, activeUsers, monthlyRevenue, aiUsage] = await Promise.all([
    db.query('SELECT COUNT(*)::int AS total FROM users'),
    db.query("SELECT COUNT(DISTINCT user_id)::int AS active FROM conversations WHERE timestamp > NOW() - INTERVAL '30 days'"),
    db.query("SELECT COUNT(*)::int * 10 AS mrr FROM subscriptions WHERE status = 'active'"),
    db.query("SELECT COUNT(*)::int AS messages FROM conversations WHERE timestamp > NOW() - INTERVAL '30 days'"),
  ]);

  res.json({
    users: users.rows[0].total,
    activeUsers: activeUsers.rows[0].active,
    monthlyRevenue: monthlyRevenue.rows[0].mrr,
    aiMessagesUsed: aiUsage.rows[0].messages,
  });
}

module.exports = { dashboardMetrics };
