import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { Header } from '../../components/Header';
import { CategoryBar } from '../../components/CategoryBar';
import { formatMoney } from '../../utils/money';
import './ProductDetailPage.css';

/* ── helpers ──────────────────────────────────────────────── */

// Map a product's first keyword to a human-readable category label
const KEYWORD_TO_LABEL = {
  apparel:     'Clothing',
  footwear:    'Footwear',
  shoes:       'Footwear',
  kitchen:     'Kitchen',
  appliances:  'Appliances',
  home:        'Home',
  bedroom:     'Home',
  bathroom:    'Bathroom',
  accessories: 'Accessories',
  sports:      'Sports',
};

function getCategoryLabel(keywords) {
  if (!keywords || keywords.length === 0) return 'General';
  for (const kw of keywords) {
    const label = KEYWORD_TO_LABEL[kw.toLowerCase()];
    if (label) return label;
  }
  return keywords[0];
}

// Render star icons based on rating (supports .5 stars)
function StarRating({ stars, count }) {
  const fullStars  = Math.floor(stars);
  const halfStar   = stars % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="pdp-stars-row">
      <span className="pdp-stars">
        {'★'.repeat(fullStars)}
        {halfStar ? '½' : ''}
        {'☆'.repeat(emptyStars)}
      </span>
      <span className="pdp-review-count">({count.toLocaleString()} Reviews)</span>
    </div>
  );
}

/* ── main component ───────────────────────────────────────── */

export function ProductDetailPage({ cart, loadCart }) {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product,  setProduct]  = useState(null);
  const [related,  setRelated]  = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading,  setLoading]  = useState(true);
  const [addedMsg, setAddedMsg] = useState(false);

  // Fetch product whenever the productId in the URL changes
  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    setAddedMsg(false);

    axios.get(`/api/products/${productId}`)
      .then(res => {
        setProduct(res.data);
        // Fetch related: search by first keyword
        const keyword = res.data.keywords?.[0];
        if (keyword) {
          axios.get('/api/products', { params: { search: keyword } })
            .then(r => {
              setRelated(r.data.filter(p => p.id !== productId).slice(0, 6));
            });
        }
      })
      .catch(() => navigate('/shop'))
      .finally(() => setLoading(false));
  }, [productId]);

  /* handlers */
  const handleAddToCart = async () => {
    await axios.post('/api/cart-items', { productId: product.id, quantity });
    await loadCart();
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2500);
  };

  const handleBuyNow = async () => {
    await axios.post('/api/cart-items', { productId: product.id, quantity });
    await loadCart();
    navigate('/checkout');
  };

  /* loading skeleton */
  if (loading) {
    return (
      <>
        <Header cart={cart} />
        <CategoryBar searchQuery="" setSearchQuery={() => {}} />
        <div className="pdp-loading">
          <div className="pdp-skeleton-img" />
          <div className="pdp-skeleton-info">
            <div className="pdp-skeleton-line long" />
            <div className="pdp-skeleton-line medium" />
            <div className="pdp-skeleton-line short" />
          </div>
        </div>
      </>
    );
  }

  if (!product) return null;

  const categoryLabel = getCategoryLabel(product.keywords);
  const inStock = true; // backend has no stock field; always show In Stock

  return (
    <>
      <Header cart={cart} />
      <CategoryBar searchQuery="" setSearchQuery={(kw) => navigate(`/shop?category=${kw}`)} />

      <div className="pdp-page">
        {/* ── breadcrumb ──────────────────────────────── */}
        <nav className="pdp-breadcrumb">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to="/shop">Shop</Link>
          <span> / </span>
          <span className="pdp-breadcrumb-current">{product.name}</span>
        </nav>

        {/* ── 2-column main section ────────────────────── */}
        <div className="pdp-main">

          {/* LEFT — image */}
          <div className="pdp-image-section">
            <div className="pdp-image-wrapper">
              <img
                className="pdp-main-image"
                src={product.image}
                alt={product.name}
              />
            </div>
          </div>

          {/* RIGHT — info */}
          <div className="pdp-info-section">

            {/* category badge */}
            <span className="pdp-category-badge">{categoryLabel}</span>

            {/* name */}
            <h1 className="pdp-product-name">{product.name}</h1>

            {/* rating */}
            <StarRating stars={product.rating.stars} count={product.rating.count} />

            {/* price */}
            <div className="pdp-price">{formatMoney(product.priceCents)}</div>

            {/* description — generated from name + keywords */}
            <p className="pdp-description">
              Premium quality {product.name.toLowerCase()}. Carefully crafted for
              everyday use with exceptional comfort and durability.
              Keywords: {product.keywords.join(', ')}.
            </p>

            {/* stock */}
            <div className={`pdp-stock ${inStock ? 'in-stock' : 'out-of-stock'}`}>
              <span className="pdp-stock-dot" />
              {inStock ? 'In Stock' : 'Out of Stock'}
            </div>

            <hr className="pdp-divider" />

            {/* quantity selector */}
            <div className="pdp-qty-section">
              <span className="pdp-qty-label">Quantity</span>
              <div className="pdp-qty-controls">
                <button
                  className="pdp-qty-btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >−</button>
                <span className="pdp-qty-value">{quantity}</span>
                <button
                  className="pdp-qty-btn"
                  onClick={() => setQuantity(q => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                >+</button>
              </div>
            </div>

            {/* action buttons */}
            <div className="pdp-actions">
              <button
                className="pdp-btn-cart"
                onClick={handleAddToCart}
                disabled={!inStock}
              >
                {addedMsg ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
              <button
                className="pdp-btn-buy"
                onClick={handleBuyNow}
                disabled={!inStock}
              >
                Buy Now
              </button>
            </div>

            {/* tags / keywords */}
            <div className="pdp-tags">
              <span className="pdp-tags-label">Tags:</span>
              {product.keywords.map(kw => (
                <span key={kw} className="pdp-tag">{kw}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── related products ─────────────────────────── */}
        {related.length > 0 && (
          <section className="pdp-related">
            <h2 className="pdp-related-title">You may also like</h2>
            <div className="pdp-related-grid">
              {related.map(p => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="pdp-related-card"
                >
                  <div className="pdp-related-img-wrap">
                    <img src={p.image} alt={p.name} className="pdp-related-img" />
                  </div>
                  <div className="pdp-related-info">
                    <p className="pdp-related-name">{p.name}</p>
                    <p className="pdp-related-price">{formatMoney(p.priceCents)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
