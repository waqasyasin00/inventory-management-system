const express = require('express');
const router = express.Router();
const { getDashboardMetrics } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

// Dashboard data secure tracking register
router.get('/', protect, getDashboardMetrics);

module.exports = router;