const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

// Sabhi order pipelines ko secure kar rahe hain
router.post('/', protect, createOrder);

module.exports = router;