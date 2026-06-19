import { Link } from 'react-router';
import './Categories.css';

// Static category data — easy to extend later
const CATEGORIES = [
  { id: 1, icon: '👟', label: 'Sports & Outdoors', color: '#0ea5e9' },
  { id: 2, icon: '👕', label: 'Clothing', color: '#8b5cf6' },
  { id: 3, icon: '🏠', label: 'Home & Kitchen', color: '#f59e0b' },
  { id: 4, icon: '💻', label: 'Electronics', color: '#14b8a6' },
  { id: 5, icon: '📚', label: 'Books', color: '#f43f5e' },
  { id: 6, icon: '🎮', label: 'Toys & Games', color: '#22c55e' },
];

export function Categories() {
  return (
    <section className="categories">
      <div className="categories-container">
        <div className="section-header">
          <span className="section-tag">Browse By</span>
          <h2 className="section-title">Shop Categories</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            // All categories link to /shop for now
            <Link to="/shop" key={cat.id} className="category-card">
              <div
                className="category-icon-wrap"
                style={{ background: `${cat.color}18`, border: `1.5px solid ${cat.color}40` }}
              >
                <span className="category-icon">{cat.icon}</span>
              </div>
              <span className="category-label">{cat.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
