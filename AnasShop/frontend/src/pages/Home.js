import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  // Mock featured products
  const featuredProducts = [
    { id: 1, name: 'Smartphone', price: 25000, image: 'https://via.placeholder.com/300' },
    { id: 2, name: 'Laptop', price: 65000, image: 'https://via.placeholder.com/300' },
    { id: 3, name: 'Headphones', price: 3500, image: 'https://via.placeholder.com/300' },
    { id: 4, name: 'Smart Watch', price: 8000, image: 'https://via.placeholder.com/300' },
  ];

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to AnasShop</h1>
            <p>Your one-stop shop for all products across Pakistan</p>
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <h3>Cash on Delivery</h3>
              <p>Pay when you receive your order</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Fast Shipping</h3>
              <p>Quick delivery across Pakistan</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🔄</div>
              <h3>Easy Returns</h3>
              <p>Hassle-free return policy</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Shopping</h3>
              <p>Your data is always protected</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">Rs. {product.price}</p>
                  <Link to={`/products/${product.id}`} className="btn btn-primary">View Details</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/products" className="btn btn-secondary">View All Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;