const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { name, category, supplier, purchasePrice, sellingPrice, quantity, minStock } = req.body;

    if (Number(sellingPrice) < Number(purchasePrice)) {
      return res.status(400).json({ 
        message: 'Business Validation Alert: Selling Price cannot be lower than Purchase Price.' 
      });
    }

    if (Number(quantity) < 0) {
      return res.status(400).json({ 
        message: 'Business Validation Alert: Product stock quantity cannot be negative.' 
      });
    }

    const count = await Product.countDocuments();
    const nextId = String(count + 1).padStart(4, '0');
    const productCode = `ASE-PRD-${nextId}`;

    const newProduct = new Product({
      code: productCode,
      name,
      category,
      supplier,
      purchasePrice,
      sellingPrice,
      quantity,
      minStock
    });

    await newProduct.save();
    res.status(201).json({ message: 'Product successfully added', product: newProduct });

  } catch (error) {
    res.status(500).json({ message: 'Server Error during core asset injection', error: error.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching data profiles', error: error.message });
  }
};