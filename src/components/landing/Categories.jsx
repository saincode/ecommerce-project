import { Link } from 'react-router';
import './Categories.css';

// Aligned with CategoryBar.jsx keywords
const CATEGORIES = [
  { id: 1, icon: '👕', label: 'Clothing', keyword: 'apparel', color: '#2e7d32' },
  { id: 2, icon: '👟', label: 'Footwear', keyword: 'footwear', color: '#1565c0' },
  { id: 3, icon: '🍳', label: 'Kitchen', keyword: 'kitchen', color: '#e65100' },
  { id: 4, icon: '🔌', label: 'Appliances', keyword: 'appliances', color: '#00838f' },
  { id: 5, icon: '🏠', label: 'Home & Living', keyword: 'home', color: '#6d4c41' },
  { id: 6, icon: '⚽', label: 'Sports & Fitness', keyword: 'sports', color: '#d84315' },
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
            <Link to={`/shop?search=${encodeURIComponent(cat.keyword)}`} key={cat.id} className="category-card">
              <div
                className="category-icon-wrap"
                style={{ background: `${cat.color}12`, border: `1.5px solid ${cat.color}30` }}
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
