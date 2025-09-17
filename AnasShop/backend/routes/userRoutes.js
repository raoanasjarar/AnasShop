const express = require('express');
const router = express.Router();

// Mock users data
const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    isAdmin: true
  },
  {
    id: 2,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john123',
    isAdmin: false
  }
];

// Login user
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: 'mock-token-' + user.id
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// Register user
router.post('/', (req, res) => {
  const { name, email, password } = req.body;
  
  const userExists = users.find(u => u.email === email);
  
  if (userExists) {
    res.status(400).json({ message: 'User already exists' });
    return;
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    isAdmin: false
  };
  
  users.push(newUser);
  
  res.status(201).json({
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    isAdmin: newUser.isAdmin,
    token: 'mock-token-' + newUser.id
  });
});

// Get user profile
router.get('/profile', (req, res) => {
  // In a real app, this would use authentication middleware
  // For demo, we'll just return the admin user
  const user = users[0];
  
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin
  });
});

module.exports = router;