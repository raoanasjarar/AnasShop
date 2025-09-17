const express = require('express');
const router = express.Router();

// Mock orders data
let orders = [];

// Create new order
router.post('/', (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    totalPrice
  } = req.body;
  
  const newOrder = {
    id: orders.length + 1,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    totalPrice,
    isPaid: false,
    isDelivered: false,
    createdAt: new Date().toISOString()
  };
  
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Get order by ID
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// Update order to paid
router.put('/:id/pay', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  
  if (order) {
    order.isPaid = true;
    order.paidAt = new Date().toISOString();
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// Get logged in user orders
router.get('/myorders', (req, res) => {
  // In a real app, this would filter by user ID
  // For demo, we'll just return all orders
  res.json(orders);
});

module.exports = router;