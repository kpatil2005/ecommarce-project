import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader';
import axios from '../../utils/api';
import { useState, useEffect } from 'react';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCheckoutData = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
        setDeliveryOptions(response.data);
      } catch (err) {
        setError('Failed to load checkout data. Please refresh.');
      } finally {
        setLoading(false);
      }
    };
    fetchCheckoutData();
  }, []);

  useEffect(() => {
    const fetchPaymentSummary = async () => {
      try {
        const response = await axios.get('/api/payment-summary');
        setPaymentSummary(response.data);
      } catch (err) {
        // Payment summary failing silently is acceptable — it shows $0
        console.error('Payment summary error:', err);
      }
    };
    fetchPaymentSummary();
  }, [cart]);

  return (
    <>
      <title>IndoBazar - Checkout</title>
      <link rel="icon" type="image/png" href="/cart-favicon.png" />
      <CheckoutHeader cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        {loading && <div className="loading-message">Loading checkout...</div>}
        {error && <div className="error-message">{error}</div>}

        {!loading && !error && (
          <div className="checkout-grid">
            <OrderSummary
              cart={cart}
              deliveryOptions={deliveryOptions}
              loadCart={loadCart}
            />
            <PaymentSummary
              paymentSummary={paymentSummary}
              loadCart={loadCart}
            />
          </div>
        )}
      </div>
    </>
  );
}
