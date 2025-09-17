import React, { useState } from 'react';
import './AdminSettings.css';

const AdminSettings = () => {
  // Store settings in state
  const [settings, setSettings] = useState({
    // Site information
    siteName: 'AnasShop',
    siteDescription: 'Your trusted online store for all products across Pakistan.',
    
    // Colors
    primaryColor: '#f44336',
    secondaryColor: '#333',
    accentColor: '#4caf50',
    
    // Contact information
    email: 'raoanasjarar@gmail.com',
    phone: '0314-3648103',
    instagram: '@anas._.jarar',
    
    // Features
    enableFeaturedProducts: true,
    enableNewArrivals: true,
    enableDiscountBanner: true,
    
    // Shipping
    freeShippingThreshold: 5000,
    standardShippingFee: 300,
    expressShippingFee: 500,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Handle color changes
  const handleColorChange = (e) => {
    const { name, value } = e.target;
    setSettings({
      ...settings,
      [name]: value,
    });
    
    // Update CSS variables in real-time
    document.documentElement.style.setProperty(`--${name.replace('Color', '-color')}`, value);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would save to a database
    alert('Settings saved successfully!');
    // Here you would typically make an API call to save settings
  };

  return (
    <div className="admin-settings-container">
      <h1>Website Settings</h1>
      <p className="settings-description">Customize your website appearance and functionality</p>
      
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="settings-section">
          <h2>General Information</h2>
          <div className="form-group">
            <label htmlFor="siteName">Site Name</label>
            <input
              type="text"
              id="siteName"
              name="siteName"
              value={settings.siteName}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="siteDescription">Site Description</label>
            <textarea
              id="siteDescription"
              name="siteDescription"
              value={settings.siteDescription}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Colors</h2>
          <div className="color-settings">
            <div className="form-group color-picker">
              <label htmlFor="primaryColor">Primary Color</label>
              <div className="color-preview" style={{ backgroundColor: settings.primaryColor }}></div>
              <input
                type="color"
                id="primaryColor"
                name="primaryColor"
                value={settings.primaryColor}
                onChange={handleColorChange}
              />
            </div>
            
            <div className="form-group color-picker">
              <label htmlFor="secondaryColor">Secondary Color</label>
              <div className="color-preview" style={{ backgroundColor: settings.secondaryColor }}></div>
              <input
                type="color"
                id="secondaryColor"
                name="secondaryColor"
                value={settings.secondaryColor}
                onChange={handleColorChange}
              />
            </div>
            
            <div className="form-group color-picker">
              <label htmlFor="accentColor">Accent Color</label>
              <div className="color-preview" style={{ backgroundColor: settings.accentColor }}></div>
              <input
                type="color"
                id="accentColor"
                name="accentColor"
                value={settings.accentColor}
                onChange={handleColorChange}
              />
            </div>
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Contact Information</h2>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={settings.phone}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="instagram">Instagram</label>
            <input
              type="text"
              id="instagram"
              name="instagram"
              value={settings.instagram}
              onChange={handleChange}
            />
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Features</h2>
          <div className="form-group checkbox-group">
            <input
              type="checkbox"
              id="enableFeaturedProducts"
              name="enableFeaturedProducts"
              checked={settings.enableFeaturedProducts}
              onChange={handleChange}
            />
            <label htmlFor="enableFeaturedProducts">Enable Featured Products Section</label>
          </div>
          
          <div className="form-group checkbox-group">
            <input
              type="checkbox"
              id="enableNewArrivals"
              name="enableNewArrivals"
              checked={settings.enableNewArrivals}
              onChange={handleChange}
            />
            <label htmlFor="enableNewArrivals">Enable New Arrivals Section</label>
          </div>
          
          <div className="form-group checkbox-group">
            <input
              type="checkbox"
              id="enableDiscountBanner"
              name="enableDiscountBanner"
              checked={settings.enableDiscountBanner}
              onChange={handleChange}
            />
            <label htmlFor="enableDiscountBanner">Enable Discount Banner</label>
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Shipping</h2>
          <div className="form-group">
            <label htmlFor="freeShippingThreshold">Free Shipping Threshold (PKR)</label>
            <input
              type="number"
              id="freeShippingThreshold"
              name="freeShippingThreshold"
              value={settings.freeShippingThreshold}
              onChange={handleChange}
              min="0"
              step="100"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="standardShippingFee">Standard Shipping Fee (PKR)</label>
            <input
              type="number"
              id="standardShippingFee"
              name="standardShippingFee"
              value={settings.standardShippingFee}
              onChange={handleChange}
              min="0"
              step="50"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="expressShippingFee">Express Shipping Fee (PKR)</label>
            <input
              type="number"
              id="expressShippingFee"
              name="expressShippingFee"
              value={settings.expressShippingFee}
              onChange={handleChange}
              min="0"
              step="50"
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="save-button">Save Settings</button>
          <button type="button" className="reset-button" onClick={() => window.location.reload()}>Reset Changes</button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;