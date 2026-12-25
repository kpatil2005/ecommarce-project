import { useState } from 'react';
import { formatMoney } from '../../utils/money';
import { useNavigate } from 'react-router';
import axios from '../../utils/api';

export function PaymentSummary({ paymentSummary, loadCart }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const createOrder = async () => {
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/orders');
      await loadCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="payment-summary">
      <div className="payment-summary-title">Payment Summary</div>

      {error && (
        <div style={{
          color: 'rgb(185,28,28)',
          fontSize: '14px',
          marginBottom: '12px',
          padding: '8px',
          background: 'rgb(254,242,242)',
          borderRadius: '4px'
        }}>
          {error}
        </div>
      )}

      {paymentSummary && (
        <>
          <div className="payment-summary-row">
            <div>Items ({paymentSummary.totalItems}):</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.productCostCents)}
            </div>
          </div>

          <div className="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.shippingCostCents)}
            </div>
          </div>

          <div className="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.totalCostBeforeTaxCents)}
            </div>
          </div>

          <div className="payment-summary-row">
            <div>Estimated GST (18%):</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.taxCents)}
            </div>
          </div>

          <div className="payment-summary-row total-row">
            <div>Order total:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.totalCostCents)}
            </div>
          </div>

          <button
            className="place-order-button button-primary"
            onClick={createOrder}
            disabled={loading || paymentSummary.totalItems === 0}
          >
            {loading ? 'Placing order...' : 'Place your order'}
          </button>
        </>
      )}
    </div>
  );
}
