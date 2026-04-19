require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const routes = require('./routes/product.route');
// const product = require('./models/product.model');
const app = express();


// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => {
        console.error('Error connecting to MongoDB: ', err.message);
    });


app.use('/api/allProducts', routes);

// Test connection
app.listen(3000, () => console.log('Server running on port 3000'));


