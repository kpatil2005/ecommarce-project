import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">

      {/* ── Thank you banner ── */}
      <div className="footer-thankyou">
        <span className="footer-thankyou-text">Thank You</span>
      </div>

      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🛍️ IndoBazar</span>
          <p className="footer-tagline">India's trusted online store</p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <div className="footer-col-title">Shop</div>
            <a href="/">All Products</a>
            <a href="/">New Arrivals</a>
            <a href="/">Best Sellers</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Help</div>
            <a href="/">Track Order</a>
            <a href="/">Returns</a>
            <a href="/">Contact Us</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Policies</div>
            <a href="/">Privacy Policy</a>
            <a href="/">Terms of Use</a>
            <a href="/">Shipping Policy</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 IndoBazar. All rights reserved.</span>
        <div className="footer-trust">
          <span>🔒 Secure payments</span>
          <span>🚚 Free delivery over ₹999</span>
          <span>↩️ Easy returns</span>
        </div>
      </div>
    </footer>
  );
}
