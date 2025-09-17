const express = require('express');
const router = express.Router();

// Mock products data
const products = [
  { 
    id: 1, 
    name: 'Smartphone', 
    price: 25000, 
    description: 'Latest smartphone with high-end features',
    image: 'https://via.placeholder.com/300',
    category: 'Electronics',
    countInStock: 15
  },
  { 
    id: 2, 
    name: 'Laptop', 
    price: 65000, 
    description: 'Powerful laptop for work and gaming',
    image: 'https://via.placeholder.com/300',
    category: 'Electronics',
    countInStock: 10
  },
  { 
    id: 3, 
    name: 'Headphones', 
    price: 3500, 
    description: 'Wireless headphones with noise cancellation',
    image: 'https://via.placeholder.com/300',
    category: 'Electronics',
    countInStock: 20
  },
  { 
    id: 4, 
    name: 'Smart Watch', 
    price: 8000, 
    description: 'Track your fitness and stay connected',
    image: 'https://via.placeholder.com/300',
    category: 'Electronics',
    countInStock: 12
  },
];

// Get all products
router.get('/', (req, res) => {
  res.json(products);
});

// Get single product by ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// Admin: Create a product
router.post('/', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price,
    description: req.body.description,
    image: req.body.image || 'https://via.placeholder.com/300',
    category: req.body.category,
    countInStock: req.body.countInStock
  };
  
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Admin: Update a product
router.put('/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
  
  if (productIndex !== -1) {
    const updatedProduct = {
      ...products[productIndex],
      name: req.body.name || products[productIndex].name,
      price: req.body.price || products[productIndex].price,
      description: req.body.description || products[productIndex].description,
      image: req.body.image || products[productIndex].image,
      category: req.body.category || products[productIndex].category,
      countInStock: req.body.countInStock || products[productIndex].countInStock
    };
    
    products[productIndex] = updatedProduct;
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// Admin: Delete a product
router.delete('/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
  
  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

module.exports = router;