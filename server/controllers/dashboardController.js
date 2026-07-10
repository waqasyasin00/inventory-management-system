const Product = require('../models/Product');
const Order = require('../models/Order'); // 👈 Order model import kiya

// @desc    Get complete enterprise inventory dashboard metrics
// @route   GET /api/v1/dashboard
// @access  Private (Admin, Manager, Employee)
exports.getDashboardMetrics = async (req, res) => {
    try {
        // 1. Total Products Count
        const totalProducts = await Product.countDocuments();

        // 2. Low Stock Products calculation
        const lowStockProductsList = await Product.find({
            $expr: { $lte: ["$quantity", "$minimumStockLevel"] },
            quantity: { $gt: 0 }
        });

        // 3. Out of Stock Products calculation
        const outOfStockCount = await Product.countDocuments({ quantity: 0 });

        // 4. Total Unique Suppliers
        const uniqueSuppliers = await Product.distinct('supplier');

        // 5. Total Live Corporate Orders Count 🔢
        const totalOrdersCount = await Order.countDocuments(); // 👈 Live Database Count!

        // 6. Calculate Total Inventory Capital Value
        const productsList = await Product.find();
        let totalInventoryValue = 0;
        productsList.forEach(prod => {
            totalInventoryValue += (prod.purchasePrice * prod.quantity);
        });

        res.status(200).json({
            success: true,
            metrics: {
                totalProducts,
                lowStockProducts: lowStockProductsList.length,
                outOfStockProducts: outOfStockCount,
                totalSuppliers: uniqueSuppliers.length,
                totalOrders: totalOrdersCount, // 👈 Ab yeh dynamically 1 show karega
                inventoryValue: totalInventoryValue
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};