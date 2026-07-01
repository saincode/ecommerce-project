import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import axios from 'axios';
import { formatMoney } from '../../utils/money';
import './FeaturedProducts.css';

export function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        // Show only the first 4 products as "featured"
        setProducts(response.data.slice(0, 4));
      } catch (err) {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="featured">
      <div className="featured-container">
        <div className="section-header">
          <span className="section-tag">Handpicked For You</span>
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Top-rated items our customers love</p>
        </div>

        {/* Loading state — skeleton cards */}
        {loading && (
          <div className="featured-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="product-card skeleton"></div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="featured-error">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Products grid */}
        {!loading && !error && (
          <div className="featured-grid">
            {products.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="product-card">
                <div className="product-img-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                  />
                </div>
                <div className="product-info">
                  <p className="product-name">{product.name}</p>
                  <div className="product-footer">
                    <span className="product-price">
                      {formatMoney(product.priceCents)}
                    </span>
                    <span className="product-rating">
                      ★ {product.rating.stars}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* See all link */}
        {!loading && !error && (
          <div className="featured-cta">
            <Link to="/shop" className="featured-see-all">
              View All Products →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
