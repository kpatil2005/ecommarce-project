import { formatMoney } from '../../utils/money';
import axios from '../../utils/api';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';

export function Product({ product, loadCart }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const [quantity, setQuantity]   = useState(1);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const addToCart = async (e) => {
    e.stopPropagation();

    // Not logged in → go to login, then come back here
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent('/')}`);
      return;
    }

    setLoading(true);
    setError('');
    try {
      await axios.post('/api/cart-items', { productId: product.id, quantity });
      await loadCart();
      setShowAddedMessage(true);
      setTimeout(() => setShowAddedMessage(false), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add to cart.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-container">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-container">
          <img className="product-image" src={product.image} alt={product.name} />
        </div>
      </Link>

      <Link to={`/product/${product.id}`} className="product-name-link">
        <div className="product-name limit-text-to-2-lines">{product.name}</div>
      </Link>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`}
          alt={`${product.rating.stars} stars`}
        />
        <div className="product-rating-count">({product.rating.count})</div>
      </div>

      <div className="product-price">{formatMoney(product.priceCents)}</div>

      <div className="product-quantity-container">
        <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="product-spacer" />

      {error && <div className="error-inline">{error}</div>}

      <div className="added-to-cart" style={{ opacity: showAddedMessage ? 1 : 0 }}>
        <img src="/images/icons/checkmark.png" alt="" />
        Added to cart
      </div>

      <button
        className="add-to-cart-button button-primary"
        onClick={addToCart}
        disabled={loading}
      >
        {loading ? 'Adding...' : 'Add to Cart'}
      </button>
    </div>
  );
}
