import { Link } from 'react-router';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      {/* Decorative background circles */}
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>

      <div className="hero-content">
        <span className="hero-badge">✨ New Arrivals Every Week</span>

        <h1 className="hero-headline">
          Shop Smarter,<br />
          <span className="hero-highlight">Live Better</span>
        </h1>

        <p className="hero-subtitle">
          Discover thousands of products at unbeatable prices.
          Fast delivery. Hassle-free returns. Shop with confidence.
        </p>

        <div className="hero-actions">
          {/* "Shop Now" navigates to the product grid */}
          <Link to="/shop" className="hero-btn-primary">
            Shop Now →
          </Link>
          <Link to="/orders" className="hero-btn-secondary">
            Track Order
          </Link>
        </div>

        {/* Quick stats */}
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-number">10K+</span>
            <span className="hero-stat-label">Products</span>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <span className="hero-stat-number">50K+</span>
            <span className="hero-stat-label">Customers</span>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <span className="hero-stat-number">4.9★</span>
            <span className="hero-stat-label">Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
