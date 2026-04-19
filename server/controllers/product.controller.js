const ProductModel = require('../models/product.model');


/**
 * Return all products
 * Select * FROM products
 * 
 */

exports.getAllProducts = async (req, res) => {
    const allProducts = await ProductModel.find();
    res.json(allProducts);
}


/**
 * Search for product/item
 * Convert StoreInventory
 * storeInventory.find(item) to .findOne(item) - Mongoose
 */

exports.runSearch = async (req, res) => {
    const productName = req.query.name;

    const product = await ProductModel.findOne({ name: productName });

    if (!product) {
        return res.status(404).json({ error: 'No results found.' });
    }

    res.json(product);
}