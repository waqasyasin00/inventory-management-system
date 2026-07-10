const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Target product not found in repository' });
    }

    if (product.quantity < quantity) {
      return res.status(400).json({ 
        message: `Transaction Aborted: Insufficient stock. Only ${product.quantity} units available.` 
      });
    }

    const totalAmount = product.sellingPrice * quantity;

    const newOrder = new Order({
      customerName,
      customerEmail,
      orderedProduct: productId,
      quantity,
      totalAmount,
      orderStatus: 'Pending'
    });

    await newOrder.save();

    product.quantity -= quantity;
    await product.save();

    res.status(201).json({ 
      message: 'Order placed successfully and stock adjusted', 
      order: newOrder 
    });

  } catch (error) {
    res.status(500).json({ message: 'Server Error processing corporate order pipeline', error: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('orderedProduct', 'name code');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching transaction logs', error: error.message });
  }
};