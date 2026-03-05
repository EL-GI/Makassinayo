const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const { dashboardMetrics } = require('../controllers/adminController');

const router = express.Router();
router.get('/dashboard', authMiddleware, adminMiddleware, dashboardMetrics);

module.exports = router;
