import './CategoryBar.css';

// Categories derived from the product keywords in products.json
export const CATEGORIES = [
  { label: 'All',        keyword: '',           icon: '🛍️' },
  { label: 'Clothing',   keyword: 'apparel',    icon: '👕' },
  { label: 'Footwear',   keyword: 'footwear',   icon: '👟' },
  { label: 'Kitchen',    keyword: 'kitchen',    icon: '🍳' },
  { label: 'Appliances', keyword: 'appliances', icon: '🔌' },
  { label: 'Home',       keyword: 'home',       icon: '🏠' },
  { label: 'Bathroom',   keyword: 'bathroom',   icon: '🛁' },
  { label: 'Accessories',keyword: 'accessories',icon: '💎' },
  { label: 'Sports',     keyword: 'sports',     icon: '⚽' },
];

export function CategoryBar({ searchQuery, setSearchQuery }) {
  const handleCategoryClick = (keyword) => {
    // Toggle off if already active; otherwise set the keyword
    setSearchQuery(searchQuery === keyword ? '' : keyword);
  };

  return (
    <nav className="category-bar">
      <ul className="category-list">
        {CATEGORIES.map(({ label, keyword, icon }) => {
          const isActive = keyword === ''
            ? searchQuery === ''
            : searchQuery === keyword;

          return (
            <li key={label}>
              <button
                className={`category-pill${isActive ? ' active' : ''}`}
                onClick={() => handleCategoryClick(keyword)}
              >
                <span className="category-icon">{icon}</span>
                <span className="category-label">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
