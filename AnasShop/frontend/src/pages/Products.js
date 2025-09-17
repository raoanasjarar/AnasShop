import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

const Products = () => {
  // Mock products data
  const [products] = useState([
    { id: 1, name: 'Smartphone', price: 25000, image: 'https://via.placeholder.com/300', category: 'Electronics' },
    { id: 2, name: 'Laptop', price: 65000, image: 'https://via.placeholder.com/300', category: 'Electronics' },
    { id: 3, name: 'Headphones', price: 3500, image: 'https://via.placeholder.com/300', category: 'Electronics' },
    { id: 4, name: 'Smart Watch', price: 8000, image: 'https://via.placeholder.com/300', category: 'Electronics' },
    { id: 5, name: 'T-Shirt', price: 1200, image: 'https://via.placeholder.com/300', category: 'Clothing' },
    { id: 6, name: 'Jeans', price: 2500, image: 'https://via.placeholder.com/300', category: 'Clothing' },
    { id: 7, name: 'Sneakers', price: 3000, image: 'https://via.placeholder.com/300', category: 'Footwear' },
    { id: 8, name: 'Backpack', price: 1800, image: 'https://via.placeholder.com/300', category: 'Accessories' }
  ]);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Get unique categories
  const categories = [...new Set(products.map(product => product.category))];

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (categoryFilter === '' || product.category === categoryFilter)
    );
  });

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="page-title">All Products</h1>
        
        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="category-filter">
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">Rs. {product.price}</p>
                  <div className="product-actions">
                    <Link to={`/products/${product.id}`} className="btn btn-primary">View Details</Link>
                    <button className="btn btn-secondary">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-products">No products found matching your criteria.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;