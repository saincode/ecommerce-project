import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './Navbar.css';

export function Navbar({ cart }) {
  // Calculate total items in cart
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Toggle mobile menu open/closed
  const [menuOpen, setMenuOpen] = useState(false);

  // Read auth state from localStorage
  const storedUser = localStorage.getItem('user');
  const user = storedUser ? JSON.parse(storedUser) : null;
  const isGuest = localStorage.getItem('guestMode') === 'true';

  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('guestMode');
    localStorage.removeItem('rememberMe');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-text">Shop<strong>Smart</strong></span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <Link
              to={user ? '/shop' : '/signup'}
              className="navbar-link"
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </Link>
          </li>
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
          <li>
            {user ? (
              // Logged-in: show first name + sign-out
              <span className="navbar-user-wrap">
                <span className="navbar-user-name">👤 {user.name.split(' ')[0]}</span>
                <button className="navbar-signout-btn" onClick={handleSignOut}>Sign Out</button>
              </span>
            ) : isGuest ? (
              // Guest mode: offer proper sign-in
              <Link to="/login" className="navbar-signin-btn" onClick={() => setMenuOpen(false)}>
                Sign In
              </Link>
            ) : (
              // Unauthenticated
              <Link to="/login" className="navbar-signin-btn" onClick={() => setMenuOpen(false)}>
                Sign In
              </Link>
            )}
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
