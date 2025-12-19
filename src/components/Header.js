import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiMapPin, FiSearch } from 'react-icons/fi';
import { useSelector } from 'react-redux';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          BiteRush
        </Link>
        
        <nav className="nav-links">
          <Link 
            to="/restaurants" 
            className={`nav-link ${isActive('/restaurants') ? 'active' : ''}`}
          >
            Restaurants
          </Link>
          <Link 
            to="/instamart" 
            className={`nav-link ${isActive('/instamart') ? 'active' : ''}`}
          >
            Instamart
          </Link>
          <Link 
            to="/dineout" 
            className={`nav-link ${isActive('/dineout') ? 'active' : ''}`}
          >
            Dineout
          </Link>
          
          <div className="cart-icon" onClick={() => navigate('/cart')}>
            <FiShoppingCart size={20} />
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
          
          <button 
            className="signup-btn"
            onClick={() => navigate('/signup')}
          >
            Sign Up
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;