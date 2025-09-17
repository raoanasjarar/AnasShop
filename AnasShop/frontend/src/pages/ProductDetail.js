import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  
  // Mock product data (in a real app, this would be fetched from API)
  const product = {
    id: parseInt(id),
    name: 'Product ' + id,
    price: 25000,
    description: 'This is a detailed description of the product. It includes information about features, specifications, and benefits of using this product.',
    image: 'https://via.placeholder.com/600',
    countInStock: 10,
    category: 'Electronics',
    rating: 4.5,
    numReviews: 12
  };

  const addToCartHandler = () => {
    // In a real app, this would dispatch to Redux or context
    alert(`Added ${quantity} of ${product.name} to cart`);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/products" className="back-button">
          &larr; Back to Products
        </Link>
        
        <div className="product-detail">
          <div className="product-image-container">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-info-container">
            <h1 className="product-name">{product.name}</h1>
            
            <div className="product-rating">
              <span className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
              <span className="reviews">({product.numReviews} reviews)</span>
            </div>
            
            <div className="product-price">Rs. {product.price}</div>
            
            <div className="product-description">
              <h3>Description:</h3>
              <p>{product.description}</p>
            </div>
            
            <div className="product-meta">
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Availability:</strong> {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}</p>
            </div>
            
            {product.countInStock > 0 && (
              <div className="product-actions">
                <div className="quantity-selector">
                  <label htmlFor="quantity">Quantity:</label>
                  <select 
                    id="quantity" 
                    value={quantity} 
                    onChange={(e) => setQuantity(Number(e.target.value))}
                  >
                    {[...Array(product.countInStock).keys()].map(x => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>
                
                <button 
                  className="btn btn-primary add-to-cart-btn"
                  onClick={addToCartHandler}
                >
                  Add to Cart
                </button>
              </div>
            )}
            
            <div className="payment-options">
              <h3>Payment Options:</h3>
              <p>✓ Cash on Delivery Available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;