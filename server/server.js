const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// ==================== MIDDLEWARE ====================
app.use(express.json());
app.use(cors());

// ==================== BASIC TEST ROUTE ====================
app.get('/', (req, res) => {
    res.status(200).json({
        status: "Success",
        message: "Allied Enterprise Inventory API Engine running successfully."
    });
});

// ==================== ROUTES ====================
// Import Route Files
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Mount Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/orders', orderRoutes);   // ← Order Router Attached Here

// ==================== DATABASE CONNECTION & SERVER START ====================
const PORT = process.env.PORT || 5000;
const DB_URI = process.env.MONGO_URI;

mongoose.connect(DB_URI)
    .then(() => {
        console.log("🔹 MongoDB Local Storage Pipeline Connected Safely.");
        
        app.listen(PORT, () => {
            console.log(`🚀 Enterprise Server actively running on port: ${PORT}`);
            console.log(`📍 API Base URL: http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ Database Connection Interruption Error: ", err.message);
        process.exit(1);
    });