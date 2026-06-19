import { useState } from 'react';
import { Link } from 'react-router';
import './Navbar.css';

export function Navbar({ cart }) {
  // Calculate total items in cart
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Toggle mobile menu open/closed
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <img src="/images/logo-white.png" alt="Shop Logo" className="navbar-logo-img" />
        </Link>

        {/* Desktop Nav Links */}
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><Link to="/shop" className="navbar-link" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/orders" className="navbar-link" onClick={() => setMenuOpen(false)}>Orders</Link></li>
          <li>
            <Link to="/checkout" className="navbar-cart" onClick={() => setMenuOpen(false)}>
              <span className="cart-icon-wrap">
                🛒
                {totalQuantity > 0 && (
                  <span className="cart-badge">{totalQuantity}</span>
                )}
              </span>
              <span className="cart-label">Cart</span>
            </Link>
          </li>
        </ul>

        {/* Hamburger (mobile) */}
        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
