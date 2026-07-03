import { Link } from 'react-router';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid-container">
        
        {/* Left: Content column */}
        <div className="hero-content-left">
          <span className="hero-badge">✨ Your Premium Storefront</span>

          <h1 className="hero-headline">
            Shop Smarter,<br />
            <span className="hero-highlight">Live Better</span>
          </h1>

          <p className="hero-subtitle">
            Discover thousands of handpicked products at unbeatable prices.
            Fast delivery. Secure checkout. Hassle-free returns.
          </p>

          <div className="hero-actions">
            <Link to="/signup" className="hero-btn-primary">
              Get Started →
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

        {/* Right: Modern Product Showcase Card Stack */}
        <div className="hero-showcase-right">
          <div className="showcase-background-blob"></div>
          
          <div className="showcase-card card-primary">
            <div className="card-badge">Best Seller</div>
            <div className="card-image-wrap">
              <img 
                src="images/products/knit-athletic-sneakers-gray.jpg" 
                alt="Gray Knit Sneakers" 
                className="card-image"
              />
            </div>
            <div className="card-details">
              <span className="card-category">Footwear</span>
              <h3 className="card-title">Knit Athletic Sneakers</h3>
              <div className="card-footer">
                <span className="card-price">$14.90</span>
                <span className="card-stars">★★★★★</span>
              </div>
            </div>
          </div>

          <div className="showcase-card card-secondary">
            <div className="card-image-wrap">
              <img 
                src="images/products/countertop-push-blender-black.jpg" 
                alt="Countertop Push Blender" 
                className="card-image"
              />
            </div>
            <div className="card-details">
              <span className="card-category">Appliances</span>
              <h3 className="card-title">Countertop Blender</h3>
              <div className="card-footer">
                <span className="card-price">$37.99</span>
                <span className="card-stars">★★★★☆</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
