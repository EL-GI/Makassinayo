const db = require('../config/db');

async function listSkills(req, res) {
  const result = await db.query('SELECT * FROM skills ORDER BY created_at DESC LIMIT 100');
  res.json({ skills: result.rows });
}

async function createService(req, res) {
  const { title, description, price } = req.body;
  const result = await db.query(
    `INSERT INTO services (user_id, title, description, price)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [req.user.id, title, description, price],
  );
  res.status(201).json({ service: result.rows[0] });
}

async function createOrder(req, res) {
  const { service_id } = req.body;
  const result = await db.query(
    `INSERT INTO orders (buyer_id, service_id, status)
     VALUES ($1,$2,'pending') RETURNING *`,
    [req.user.id, service_id],
  );
  res.status(201).json({ order: result.rows[0] });
}

async function addReview(req, res) {
  const { order_id, rating, comment } = req.body;
  const result = await db.query(
    `INSERT INTO reviews (order_id, reviewer_id, rating, comment)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [order_id, req.user.id, rating, comment],
  );
  res.status(201).json({ review: result.rows[0] });
}

module.exports = { listSkills, createService, createOrder, addReview };
