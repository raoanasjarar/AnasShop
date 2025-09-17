import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ cartItemsCount = 0, isAuthenticated = false, userRole = 'guest', onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <h1>AnasShop</h1>
        </Link>
        
        <div className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link></li>
            <li>
              <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="cart-link">
                Cart
                {cartItemsCount > 0 && <span className="cart-count">{cartItemsCount}</span>}
              </Link>
            </li>
            {userRole === 'admin' && (
              <li><Link to="/admin" onClick={() => setIsMenuOpen(false)}>Admin</Link></li>
            )}
            {!isAuthenticated ? (
              <>
                <li><Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link></li>
                <li><Link to="/signup" onClick={() => setIsMenuOpen(false)}>Sign Up</Link></li>
              </>
            ) : (
              <li><button className="logout-btn" onClick={() => { onLogout(); setIsMenuOpen(false); }}>Logout</button></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;