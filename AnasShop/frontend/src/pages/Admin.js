import React, { useState } from 'react';
import AdminSettings from './AdminSettings';
import './Admin.css';

const Admin = () => {
  // Mock products data
  const [products, setProducts] = useState([
    { id: 1, name: 'Smartphone', price: 25000, category: 'Electronics', stock: 15, image: 'https://via.placeholder.com/100' },
    { id: 2, name: 'Laptop', price: 45000, category: 'Electronics', stock: 8, image: 'https://via.placeholder.com/100' },
    { id: 3, name: 'Headphones', price: 3500, category: 'Electronics', stock: 20, image: 'https://via.placeholder.com/100' },
    { id: 4, name: 'T-shirt', price: 1200, category: 'Clothing', stock: 25, image: 'https://via.placeholder.com/100' },
    { id: 5, name: 'Jeans', price: 2500, category: 'Clothing', stock: 18, image: 'https://via.placeholder.com/100' },
  ]);

  // Mock orders data
  const [orders, setOrders] = useState([
    { id: 1, customer: 'John Doe', date: '2023-05-15', total: 28500, status: 'Delivered' },
    { id: 2, customer: 'Jane Smith', date: '2023-05-16', total: 45000, status: 'Processing' },
    { id: 3, customer: 'Mike Johnson', date: '2023-05-17', total: 3500, status: 'Shipped' },
    { id: 4, customer: 'Sarah Williams', date: '2023-05-18', total: 7000, status: 'Pending' },
  ]);

  // Form state for adding/editing products
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    price: '',
    category: '',
    stock: '',
    image: ''
  });

  // UI state
  const [activeTab, setActiveTab] = useState('products');
  const [isEditing, setIsEditing] = useState(false);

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
    
    if (isEditing) {
      // Update existing product
      setProducts(products.map(product => 
        product.id === formData.id ? { ...formData, price: Number(formData.price), stock: Number(formData.stock) } : product
      ));
    } else {
      // Add new product
      const newProduct = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price),
        stock: Number(formData.stock)
      };
      setProducts([...products, newProduct]);
    }
    
    // Reset form
    resetForm();
  };

  // Edit product
  const handleEdit = (product) => {
    setFormData(product);
    setIsEditing(true);
  };

  // Delete product
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      price: '',
      category: '',
      stock: '',
      image: ''
    });
    setIsEditing(false);
  };

  // Update order status
  const handleStatusChange = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="admin-page">
      <div className="container">
        <h1 className="page-title">Admin Dashboard</h1>
        
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
          <button 
            className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>
        
        {activeTab === 'products' && (
          <div className="products-section">
            <div className="admin-content">
              <div className="product-form-container">
                <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit} className="product-form">
                  <div className="form-group">
                    <label htmlFor="name">Product Name</label>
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
                      <label htmlFor="price">Price (Rs.)</label>
                      <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="stock">Stock</label>
                      <input
                        type="number"
                        id="stock"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="category">Category</label>
                      <input
                        type="text"
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="image">Image URL</label>
                      <input
                        type="text"
                        id="image"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-buttons">
                    <button type="submit" className="btn btn-primary">
                      {isEditing ? 'Update Product' : 'Add Product'}
                    </button>
                    {isEditing && (
                      <button 
                        type="button" 
                        className="btn btn-secondary" 
                        onClick={resetForm}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
              
              <div className="products-list-container">
                <h2>Products List</h2>
                <div className="products-list">
                  <table>
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product.id}>
                          <td>
                            <img src={product.image} alt={product.name} className="product-thumbnail" />
                          </td>
                          <td>{product.name}</td>
                          <td>Rs. {product.price}</td>
                          <td>{product.category}</td>
                          <td>{product.stock}</td>
                          <td>
                            <button 
                              className="action-btn edit-btn"
                              onClick={() => handleEdit(product)}
                            >
                              Edit
                            </button>
                            <button 
                              className="action-btn delete-btn"
                              onClick={() => handleDelete(product.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="settings-section">
            <AdminSettings />
          </div>
        )}
        
        {activeTab === 'orders' && (
          <div className="orders-section">
            <h2>Orders Management</h2>
            <div className="orders-list">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.date}</td>
                      <td>Rs. {order.total}</td>
                      <td>
                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className="status-select"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;