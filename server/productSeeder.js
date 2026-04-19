/*
 * Product seeder. Used to import initial starting data into MongoDB. 
 * Once ran this script will not need to be ran again unless to repopulate data. 
 */ 

require('dotenv').config();
const mongoose = require('mongoose');
const ProductModel = require('./models/product.model');


// Convert inventoryList to products objects
const products = [
  { name: 'Apples', quantity: 4, price: 1.99, category: 'Fruit' },
  { name: 'Peaches', quantity: 4, price: 2.49, category: 'Fruit' },
  { name: 'Pears', quantity: 1, price: 1.49, category: 'Fruit' },
  { name: 'Cranberries', quantity: 9, price: 3.99, category: 'Fruit' },
  { name: 'Cantaloupe', quantity: 2, price: 4.99, category: 'Fruit' },
  { name: 'Limes', quantity: 1, price: 0.99, category: 'Fruit' },
  { name: 'Spinach', quantity: 5, price: 2.99, category: 'Vegetable' },
  { name: 'Broccoli', quantity: 7, price: 1.99, category: 'Vegetable' },
  { name: 'Peas', quantity: 8, price: 1.49, category: 'Vegetable' },
  { name: 'Radishes', quantity: 3, price: 1.29, category: 'Vegetable' },
  { name: 'Potatoes', quantity: 5, price: 0.99, category: 'Vegetable' },
  { name: 'Cucumbers', quantity: 7, price: 1.29, category: 'Vegetable' },
  { name: 'Zucchini', quantity: 9, price: 1.49, category: 'Vegetable' },
  { name: 'Onions', quantity: 4, price: 0.89, category: 'Vegetable' },
  { name: 'Cauliflower', quantity: 6, price: 2.99, category: 'Vegetable' },
  { name: 'Beets', quantity: 3, price: 1.99, category: 'Vegetable' },
  { name: 'Celery', quantity: 5, price: 1.29, category: 'Vegetable' },
  { name: 'Garlic', quantity: 7, price: 0.79, category: 'Vegetable' },
  { name: 'Yams', quantity: 5, price: 1.49, category: 'Vegetable' },
  { name: 'Pumpkins', quantity: 2, price: 5.99, category: 'Vegetable' },
];

async function productSeed() {
    try {
        // connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
        // clear database before reimport
        await ProductModel.deleteMany({});
        console.log('Database cleared')
        // insert products into database
        await ProductModel.insertMany(products);
        console.log('Seeding completed!');
        // catch error
    } catch (err) {
        console.error('Error: ', err.message);
    } finally {
        // disconnect from database
        mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

productSeed();