import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod'
  });

  // Mock cart items
  const cartItems = [
    { id: 1, name: 'Smartphone', price: 25000, image: 'https://via.placeholder.com/100', quantity: 1 },
    { id: 3, name: 'Headphones', price: 3500, image: 'https://via.placeholder.com/100', quantity: 2 },
  ];

  // Calculate totals
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingPrice = itemsPrice > 5000 ? 0 : 500;
  const totalPrice = itemsPrice + shippingPrice;

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would submit the order to the backend
    alert('Order placed successfully!');
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="page-title">Checkout</h1>
        
        <div className="checkout-content">
          <div className="checkout-form-container">
            <form onSubmit={handleSubmit} className="checkout-form">
              <h2>Shipping Information</h2>
              
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="postalCode">Postal Code</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <h2>Payment Method</h2>
              
              <div className="payment-methods">
                <div className="payment-method">
                  <input
                    type="radio"
                    id="cod"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <label htmlFor="cod">Cash on Delivery</label>
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary place-order-btn">
                Place Order
              </button>
            </form>
          </div>
          
          <div className="order-summary">
            <h2>Order Summary</h2>
            
            <div className="order-items">
              {cartItems.map(item => (
                <div className="order-item" key={item.id}>
                  <div className="order-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="order-item-details">
                    <h3>{item.name}</h3>
                    <p>{item.quantity} x Rs. {item.price} = Rs. {item.quantity * item.price}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="order-totals">
              <div className="summary-row">
                <span>Items:</span>
                <span>Rs. {itemsPrice}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping:</span>
                <span>{shippingPrice === 0 ? 'Free' : `Rs. ${shippingPrice}`}</span>
              </div>
              
              <div className="summary-row total">
                <span>Total:</span>
                <span>Rs. {totalPrice}</span>
              </div>
            </div>
            
            <div className="payment-note">
              <p>✓ Cash on Delivery - Pay when you receive your order</p>
            </div>
            
            <Link to="/cart" className="back-to-cart">
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;