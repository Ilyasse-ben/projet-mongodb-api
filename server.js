const express = require('express');
const seedProducts=require('./seedProducts');
const productRoutes = require('./routes/products');
const app = express();
const { mongoose } = require('mongoose');
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/prodicts').then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Failed to connect to MongoDB', err);
});
// Routes
app.use('/api/products', productRoutes);
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

