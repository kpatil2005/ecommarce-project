import { useEffect, useState } from 'react';
import axios from '../../utils/api';
import './HomePage.css';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ProductGrid } from './ProductGrid';
import { useSearchParams, Link } from 'react-router';

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const url = search
          ? `/api/products?search=${encodeURIComponent(search)}`
          : '/api/products';
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (err) {
        setError('Failed to load products. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search]);

  return (
    <>
      <title>IndoBazar - Shop Indian</title>
      <link rel="icon" type="image/png" href="/home-favicon.png" />
      <Header cart={cart} />

      <div className="home-page">

        {/* ── Hero Banner ── */}
        {!search && (
          <div className="hero-banner">
            <div className="hero-content">
              <div className="hero-tag">India's Favourite Online Store</div>
              <h1 className="hero-title">Your One-Stop<br />Indian Market</h1>
              <p className="hero-sub">
                Shop the best Indian brands — clothing, kitchen,<br />
                footwear, appliances and more. Delivered fast.
              </p>
              <div className="hero-actions">
                <Link to="/?search=clothing" className="hero-btn-primary">Shop Clothing</Link>
                <Link to="/?search=kitchen" className="hero-btn-secondary">Shop Kitchen</Link>
              </div>
            </div>
            <div className="hero-image-wrap">
              <img
                src="images/products/non-stick-cooking-set-4-pieces.jpg"
                alt="Featured products"
                className="hero-img hero-img-1"
              />
              <img
                src="images/products/men-cozy-fleece-hoodie-light-teal.jpg"
                alt="Featured clothing"
                className="hero-img hero-img-2"
              />
              <img
                src="images/products/electric-steel-hot-water-kettle-white.jpg"
                alt="Featured appliance"
                className="hero-img hero-img-3"
              />
            </div>
          </div>
        )}

        {/* ── Trust strip ── */}
        {!search && (
          <div className="trust-strip">
            <div className="trust-strip-inner">
              <div className="trust-item">
                <span className="trust-icon">🎧</span>
                <div>
                  <div className="trust-title">24/7 Support</div>
                  <div className="trust-sub">Customer service always available</div>
                </div>
              </div>
              <div className="trust-item">
                <span className="trust-icon">🔒</span>
                <div>
                  <div className="trust-title">Secure Payments</div>
                  <div className="trust-sub">UPI, Cards, Net Banking &amp; COD</div>
                </div>
              </div>
              <div className="trust-item">
                <span className="trust-icon">🚚</span>
                <div>
                  <div className="trust-title">Free Delivery</div>
                  <div className="trust-sub">Free on orders above ₹999</div>
                </div>
              </div>
              <div className="trust-item">
                <span className="trust-icon">↩️</span>
                <div>
                  <div className="trust-title">Easy Returns</div>
                  <div className="trust-sub">Hassle-free return policy</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Category pills ── */}
        {!search && (
          <div className="category-section">
            <div className="category-inner">
              {[
                { label: '👗 Clothing', q: 'clothing' },
                { label: '👟 Footwear', q: 'shoes' },
                { label: '🍳 Cookware', q: 'cookware' },
                { label: '⚡ Appliances', q: 'appliances' },
                { label: '💄 Accessories', q: 'accessories' },
                { label: '🏏 Sports', q: 'sports' },
                { label: '🛁 Bathroom', q: 'bathroom' },
                { label: '🛋 Home', q: 'home' },
              ].map(({ label, q }) => (
                <Link key={q} to={`/?search=${q}`} className="category-pill">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Products section ── */}
        <div className="products-section">
          <div className="products-section-header">
            <h2 className="section-title">
              {search ? `Results for "${search}"` : 'Featured Products'}
            </h2>
            {!search && <span className="section-count">{products.length} products</span>}
          </div>

          {loading && (
            <div className="products-skeleton-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="product-skeleton">
                  <div className="skeleton skeleton-img" />
                  <div className="skeleton skeleton-line" />
                  <div className="skeleton skeleton-line skeleton-line-short" />
                  <div className="skeleton skeleton-btn" />
                </div>
              ))}
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          {!loading && !error && products.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <div className="empty-title">No products found for "{search}"</div>
              <div className="empty-sub">Try a different keyword or browse categories below</div>
              <Link to="/" className="empty-cta">Browse all products</Link>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <ProductGrid products={products} loadCart={loadCart} />
          )}
        </div>

      </div>

      <Footer />
    </>
  );
}
