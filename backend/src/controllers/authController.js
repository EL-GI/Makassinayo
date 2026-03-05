const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role || 'user' }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

async function register(req, res) {
  const { name, email, password, country, language } = req.body;

  const existing = await db.query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rows.length) return res.status(409).json({ message: 'Email already used' });

  const hashed = await bcrypt.hash(password, 12);
  const result = await db.query(
    `INSERT INTO users (name, email, password, country, language, subscription_plan)
     VALUES ($1,$2,$3,$4,$5,'FREE') RETURNING id, name, email, subscription_plan`,
    [name, email, hashed, country, language],
  );

  const user = result.rows[0];
  const token = signToken(user);
  res.status(201).json({ user, token });
}

async function login(req, res) {
  const { email, password } = req.body;
  const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
  const user = result.rows[0];
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken(user);
  res.json({ user: { id: user.id, email: user.email, name: user.name, subscription_plan: user.subscription_plan }, token });
}

async function oauthLogin(req, res) {
  const { email, name, provider } = req.body;
  let userResult = await db.query('SELECT * FROM users WHERE email = $1', [email]);

  if (!userResult.rows.length) {
    userResult = await db.query(
      `INSERT INTO users (name, email, password, country, language, subscription_plan)
       VALUES ($1,$2,$3,'unknown','fr','FREE') RETURNING *`,
      [name || `${provider}_user`, email, 'oauth_no_password'],
    );
  }

  const user = userResult.rows[0];
  const token = signToken(user);
  res.json({ user: { id: user.id, email: user.email, name: user.name }, token });
}

async function requestPasswordReset(req, res) {
  const { email } = req.body;
  const token = jwt.sign({ email, action: 'reset' }, process.env.JWT_SECRET, { expiresIn: '15m' });
  res.json({ message: 'Reset token generated (send by email service)', resetToken: token });
}

async function resetPassword(req, res) {
  const { token, newPassword } = req.body;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const hashed = await bcrypt.hash(newPassword, 12);
  await db.query('UPDATE users SET password = $1 WHERE email = $2', [hashed, decoded.email]);
  res.json({ message: 'Password updated' });
}

module.exports = { register, login, oauthLogin, requestPasswordReset, resetPassword };
