import './OrdersPage.css';
import axios from '../../utils/api';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { OrderGrid } from './OrdersGrid';

export function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('/api/orders?expand=products');
        setOrders(response.data);
      } catch (err) {
        setError('Failed to load orders. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <>
      <title>IndoBazar — Your Orders</title>
      <link rel="icon" type="image/png" href="/orders-favicon.png" />
      <Header cart={cart} />

      <div className="orders-page">
        <h1 className="page-title">Your Orders</h1>

        {loading && (
          <div className="orders-loading">
            <div className="orders-skeleton">
              {[1,2].map(i => (
                <div key={i} className="order-skeleton-card">
                  <div className="skeleton order-sk-header" />
                  <div className="order-sk-body">
                    <div className="skeleton order-sk-img" />
                    <div className="order-sk-lines">
                      <div className="skeleton order-sk-line" />
                      <div className="skeleton order-sk-line order-sk-short" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="orders-error">
            <div>😕 {error}</div>
            <button className="orders-retry-btn button-primary" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="orders-empty">
            <div className="orders-empty-icon">📦</div>
            <h2>No orders yet</h2>
            <p>Looks like you haven't placed any orders. Start shopping!</p>
            <Link to="/" className="orders-shop-btn button-primary">Browse products</Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <OrderGrid orders={orders} loadCart={loadCart} />
        )}
      </div>

      <Footer />
    </>
  );
}
