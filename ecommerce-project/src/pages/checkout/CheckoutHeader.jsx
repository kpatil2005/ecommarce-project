import './CheckoutHeader.css';
import { Link } from 'react-router';

export function CheckoutHeader({ cart }) {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="checkout-header">
      <div className="checkout-header-inner">
        <Link to="/" className="checkout-logo">🛍️ IndoBazar</Link>

        <div className="checkout-header-middle">
          Checkout
          <span className="checkout-header-items">
            &nbsp;·&nbsp;
            <Link to="/" className="checkout-items-link">{totalQuantity} item{totalQuantity !== 1 ? 's' : ''}</Link>
          </span>
        </div>

        <div className="checkout-header-right">
          🔒 <span>Secure checkout</span>
        </div>
      </div>
    </div>
  );
}
