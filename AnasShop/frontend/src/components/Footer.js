import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>AnasShop</h3>
          <p>Your trusted online store for all products across Pakistan.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Legal</h3>
          <ul className="footer-links">
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
            <li><Link to="/refund-policy">Refund Policy</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul className="footer-contact">
            <li>Email: raoanasjarar@gmail.com</li>
            <li>Phone: 0314-3648103</li>
            <li>Instagram: <a href="https://instagram.com/anas._.jarar" target="_blank" rel="noopener noreferrer">@anas._.jarar</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} AnasShop. All Rights Reserved.</p>
          <p>Developed by Anas Jarar - BSCS Student</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;