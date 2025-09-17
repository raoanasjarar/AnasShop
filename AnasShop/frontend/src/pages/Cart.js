import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  // Mock cart items
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Smartphone', price: 25000, image: 'https://via.placeholder.com/100', quantity: 1 },
    { id: 3, name: 'Headphones', price: 3500, image: 'https://via.placeholder.com/100', quantity: 2 },
  ]);

  // Calculate totals
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingPrice = itemsPrice > 5000 ? 0 : 500;
  const totalPrice = itemsPrice + shippingPrice;

  // Update quantity
  const updateQuantity = (id, quantity) => {
    setCartItems(
      cartItems.map(item => 
        item.id === id ? { ...item, quantity: parseInt(quantity) } : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <Link to="/products" className="btn btn-primary">Go Shopping</Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="cart-item-details">
                    <Link to={`/products/${item.id}`} className="item-name">{item.name}</Link>
                  </div>
                  
                  <div className="cart-item-quantity">
                    <select 
                      value={item.quantity} 
                      onChange={(e) => updateQuantity(item.id, e.target.value)}
                    >
                      {[...Array(10).keys()].map(x => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="cart-item-price">
                    Rs. {item.price}
                  </div>
                  
                  <div className="cart-item-total">
                    Rs. {item.price * item.quantity}
                  </div>
                  
                  <button 
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <h2>Order Summary</h2>
              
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
              
              <div className="payment-options">
                <p>✓ Cash on Delivery Available</p>
              </div>
              
              <Link to="/checkout" className="btn btn-primary checkout-btn">
                Proceed to Checkout
              </Link>
              
              <Link to="/products" className="continue-shopping">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;