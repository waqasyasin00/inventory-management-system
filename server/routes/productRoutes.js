const express = require('express');
const router = express.Router();
const { createProduct, getProducts } = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Sabhi product routes ko JWT secure zone mein daal rahe hain
router.use(protect);

// 🔐 RBAC: Sirf Admin aur Manager product add kar sakte hain, Employee sirf dekh sakta hai
router.route('/')
    .post(authorize('Admin', 'Manager'), createProduct)
    .get(getProducts);

module.exports = router;