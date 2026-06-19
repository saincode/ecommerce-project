import { Link } from 'react-router';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">
            <img src="/images/logo-white.png" alt="Logo" className="footer-logo" />
            <p className="footer-tagline">
              Your one-stop shop for everything you need, delivered fast.
            </p>
          </div>

          {/* Navigation links */}
          <div className="footer-nav">
            <h4 className="footer-nav-title">Shop</h4>
            <ul className="footer-nav-list">
              <li><Link to="/shop" className="footer-link">All Products</Link></li>
              <li><Link to="/shop" className="footer-link">New Arrivals</Link></li>
              <li><Link to="/shop" className="footer-link">Best Sellers</Link></li>
            </ul>
          </div>

          <div className="footer-nav">
            <h4 className="footer-nav-title">Account</h4>
            <ul className="footer-nav-list">
              <li><Link to="/checkout" className="footer-link">My Cart</Link></li>
              <li><Link to="/orders" className="footer-link">My Orders</Link></li>
            </ul>
          </div>

          <div className="footer-nav">
            <h4 className="footer-nav-title">Support</h4>
            <ul className="footer-nav-list">
              <li><span className="footer-link">Help Center</span></li>
              <li><span className="footer-link">Returns</span></li>
              <li><span className="footer-link">Contact Us</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copy">© {year} MyShop. All rights reserved.</p>
          <div className="footer-badges">
            <span className="footer-badge">🔒 Secure</span>
            <span className="footer-badge">🚚 Fast Shipping</span>
            <span className="footer-badge">↩️ Easy Returns</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
