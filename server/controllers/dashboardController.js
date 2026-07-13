const Product = require('../models/Product');
const Order = require('../models/Order');

exports.getDashboardMetrics = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();

        const lowStockProductsList = await Product.find({
            $expr: { $lte: ["$quantity", "$minimumStockLevel"] },
            quantity: { $gt: 0 }
        });

        const outOfStockCount = await Product.countDocuments({ quantity: 0 });

        const uniqueSuppliers = await Product.distinct('supplier');

        const totalOrdersCount = await Order.countDocuments();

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
                totalOrders: totalOrdersCount,
                inventoryValue: totalInventoryValue
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};