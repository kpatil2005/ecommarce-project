import axios from '../../utils/api';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import './TrackingPage.css';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import dayjs from 'dayjs';

export function TrackingPage({ cart }) {
  const { orderId, productId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTrackingData = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(`/api/orders/${orderId}?expand=products`);
        setOrder(response.data);
      } catch (err) {
        setError('Could not load tracking information.');
      } finally {
        setLoading(false);
      }
    };
    fetchTrackingData();
  }, [orderId]);

  if (loading) {
    return (
      <>
        <Header cart={cart} />
        <div className="tracking-page">
          <div className="tracking-loading">Loading tracking info...</div>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !order) {
    return (
      <>
        <Header cart={cart} />
        <div className="tracking-page">
          <div className="tracking-error">{error || 'Order not found.'}</div>
          <Link to="/orders" className="link-primary">Back to Orders</Link>
        </div>
        <Footer />
      </>
    );
  }

  // Find the specific product by productId — fixed bug where it always showed product[0]
  const orderProduct = order.products.find(p => p.product?.id === productId)
    || order.products[0];

  if (!orderProduct || !orderProduct.product) {
    return (
      <>
        <Header cart={cart} />
        <div className="tracking-page">
          <div className="tracking-error">Product not found in this order.</div>
          <Link to="/orders" className="link-primary">Back to Orders</Link>
        </div>
      </>
    );
  }

  const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
  let deliveryPercent = Math.min((timePassedMs / totalDeliveryTimeMs) * 100, 100);

  const isPreparing = deliveryPercent < 33;
  const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
  const isDelivered = deliveryPercent >= 100;

  return (
    <>
      <title>IndoBazar - Track Package</title>
      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {isDelivered ? 'Delivered on ' : 'Arriving on '}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
          </div>

          <div className="product-info">{orderProduct.product.name}</div>
          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img
            className="product-image"
            src={orderProduct.product.image}
            alt={orderProduct.product.name}
          />

          <div className="progress-labels-container">
            <div className={`progress-label ${isPreparing ? 'current-status' : ''}`}>
              Preparing
            </div>
            <div className={`progress-label ${isShipped ? 'current-status' : ''}`}>
              Shipped
            </div>
            <div className={`progress-label ${isDelivered ? 'current-status' : ''}`}>
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${deliveryPercent}%` }}></div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
