import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

// 1. Added { cartCount } back as a prop
const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      <div className="logo">🍗 KFC</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/deals">Deals</Link>
      </div>

      {/* 2. Created a wrapper for search and cart */ }
      <div className="nav-right">
        <div className="search-container">
          <input type="text" placeholder="Search food..." />
          <button>Search</button>
        </div>

        {/* 3. Added the Cart Link back */ }
        <Link to="/cart" className="cart-status">
          Bucket ({cartCount})
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;