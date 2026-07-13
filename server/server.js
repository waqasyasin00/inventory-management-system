const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.status(200).json({
        status: "Success",
        message: "Allied Enterprise Inventory API Engine running successfully."
    });
});

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/orders', orderRoutes);

const seedAdminUser = async () => {
    try {
        const User = mongoose.model('User') || mongoose.model('User', new mongoose.Schema({
            name: { type: String, required: true },
            email: { type: String, required: true, unique: true },
            password: { type: String, required: true },
            role: { type: String, required: true, enum: ['Admin', 'Manager', 'Employee'] }
        }));

        const adminExists = await User.findOne({ email: 'waqasYasin00@gmail.com' });
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('12345', 10);
            await User.create({
                name: 'Muhammad Waqas Yasin',
                email: 'waqasYasin00@gmail.com',
                password: hashedPassword,
                role: 'Admin'
            });
            console.log("✅ Default Admin User Seeded Into Local Storage Pipeline Safely.");
        }
    } catch (err) {
        console.log("⚠️ Admin seeding status check completed.");
    }
};

const PORT = process.env.PORT || 5000;
const DB_URI = process.env.MONGO_URI;

mongoose.connect(DB_URI)
    .then(async () => {
        console.log("🔹 MongoDB Local Storage Pipeline Connected Safely.");
        await seedAdminUser();
        
        app.listen(PORT, () => {
            console.log(`🚀 Enterprise Server actively running on port: ${PORT}`);
            console.log(`📍 API Base URL: http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ Database Connection Interruption Error: ", err.message);
        process.exit(1);
    });