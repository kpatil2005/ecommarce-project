import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import axios from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { formatMoney } from '../../utils/money';
import './ProductDetailPage.css';

export function ProductDetailPage({ cart, loadCart }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  const [quantity, setQuantity] = useState(1);
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState('');
  const [added, setAdded]       = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`/api/products/${productId}`);
        setProduct(res.data);
      } catch {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const requireAuth = () => {
    // Save where user is now so they come back after login
    const redirect = encodeURIComponent(`/product/${productId}`);
    navigate(`/login?redirect=${redirect}`);
  };

  const addToCart = async () => {
    if (!user) { requireAuth(); return; }

    setAddLoading(true);
    setAddError('');
    try {
      await axios.post('/api/cart-items', { productId: product.id, quantity });
      await loadCart();
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } catch (err) {
      setAddError(err.response?.data?.error || 'Failed to add to cart.');
    } finally {
      setAddLoading(false);
    }
  };

  const buyNow = async () => {
    if (!user) { requireAuth(); return; }
    setAddLoading(true);
    setAddError('');
    try {
      await axios.post('/api/cart-items', { productId: product.id, quantity });
      await loadCart();
      navigate('/checkout');
    } catch (err) {
      setAddError(err.response?.data?.error || 'Failed to add to cart.');
      setAddLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Header cart={cart} />
        <div className="pd-page">
          <div className="pd-skeleton">
            <div className="skeleton pd-skeleton-img" />
            <div className="pd-skeleton-info">
              <div className="skeleton pd-skeleton-title" />
              <div className="skeleton pd-skeleton-line" />
              <div className="skeleton pd-skeleton-line pd-skeleton-short" />
              <div className="skeleton pd-skeleton-btn" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header cart={cart} />
        <div className="pd-page">
          <div className="pd-error">
            <div className="pd-error-icon">😕</div>
            <h2>Product not found</h2>
            <p>This product doesn't exist or has been removed.</p>
            <Link to="/" className="pd-back-btn">Browse all products</Link>
          </div>
        </div>
      </>
    );
  }

  const ratingStars = product.rating?.stars ?? 0;
  const ratingCount = product.rating?.count ?? 0;

  return (
    <>
      <title>{product.name} — IndoBazar</title>
      <Header cart={cart} />

      <div className="pd-page">

        <nav className="pd-breadcrumb">
          <Link to="/">Home</Link>
          <span className="pd-breadcrumb-sep">›</span>
          <Link to={`/?search=${product.keywords?.[0] ?? ''}`}>
            {product.keywords?.[0] ?? 'Products'}
          </Link>
          <span className="pd-breadcrumb-sep">›</span>
          <span className="pd-breadcrumb-current">{product.name}</span>
        </nav>

        <div className="pd-grid">

          <div className="pd-image-section">
            <div className="pd-main-image-wrap">
              <img src={product.image} alt={product.name} className="pd-main-image" />
            </div>
          </div>

          <div className="pd-info-section">
            <div className="pd-category-tag">
              {product.keywords?.[0]?.toUpperCase() ?? 'PRODUCT'}
            </div>

            <h1 className="pd-name">{product.name}</h1>

            <div className="pd-rating-row">
              <img className="pd-stars"
                src={`images/ratings/rating-${ratingStars * 10}.png`}
                alt={`${ratingStars} stars`} />
              <span className="pd-rating-count">({ratingCount} reviews)</span>
            </div>

            <div className="pd-price-row">
              <span className="pd-price">{formatMoney(product.priceCents)}</span>
              <span className="pd-price-note">Inclusive of all taxes</span>
            </div>

            <div className="pd-delivery-info">
              <span>🚚</span>
              <span>Free delivery on orders above ₹999</span>
            </div>

            <div className="pd-divider" />

            <div className="pd-quantity-row">
              <label className="pd-qty-label">Quantity</label>
              <div className="pd-qty-selector">
                <button className="pd-qty-btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1} aria-label="Decrease">−</button>
                <span className="pd-qty-value">{quantity}</span>
                <button className="pd-qty-btn"
                  onClick={() => setQuantity(q => Math.min(10, q + 1))}
                  disabled={quantity >= 10} aria-label="Increase">+</button>
              </div>
            </div>

            {addError && <div className="pd-add-error">{addError}</div>}
            {added    && <div className="pd-added-msg">✅ Added to cart successfully!</div>}

            {/* Sign-in nudge shown to guests */}
            {!user && (
              <div className="pd-signin-nudge">
                <span>🔒</span>
                <span>
                  <Link to={`/login?redirect=${encodeURIComponent(`/product/${productId}`)}`}
                    className="pd-signin-link">Sign in</Link>
                  {' '}to add to cart or place an order
                </span>
              </div>
            )}

            <div className="pd-actions">
              <button className="pd-add-btn button-primary"
                onClick={addToCart} disabled={addLoading}>
                {addLoading ? 'Adding...' : '🛒 Add to Cart'}
              </button>
              <button className="pd-buy-btn button-secondary"
                onClick={buyNow} disabled={addLoading}>
                Buy Now
              </button>
            </div>

            <div className="pd-divider" />

            <div className="pd-details-section">
              <h3 className="pd-details-title">Product Details</h3>
              <div className="pd-details-grid">
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Category</span>
                  <span className="pd-detail-value">{product.keywords?.join(', ') ?? '—'}</span>
                </div>
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Rating</span>
                  <span className="pd-detail-value">{ratingStars} / 5 ({ratingCount} reviews)</span>
                </div>
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Availability</span>
                  <span className="pd-detail-value pd-in-stock">✓ In Stock</span>
                </div>
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Returns</span>
                  <span className="pd-detail-value">7-day easy returns</span>
                </div>
                <div className="pd-detail-row">
                  <span className="pd-detail-label">Warranty</span>
                  <span className="pd-detail-value">1 year brand warranty</span>
                </div>
              </div>
            </div>

            <div className="pd-trust-badges">
              <div className="pd-badge">🔒 Secure Payment</div>
              <div className="pd-badge">🚚 Fast Delivery</div>
              <div className="pd-badge">↩️ Easy Returns</div>
            </div>
          </div>
        </div>

        <div className="pd-back-row">
          <button className="pd-back-link" onClick={() => navigate(-1)}>← Back</button>
        </div>

      </div>
      <Footer />
    </>
  );
}
