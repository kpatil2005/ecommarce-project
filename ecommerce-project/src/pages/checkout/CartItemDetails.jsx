import { useState } from 'react';
import { formatMoney } from '../../utils/money';
import axios from '../../utils/api';

export function CartItemDetails({ cartItem, loadCart }) {
  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);
  const [error, setError] = useState('');

  const deleteCartItem = async () => {
    setError('');
    try {
      await axios.delete(`/api/cart-items/${cartItem.productId}`);
      await loadCart();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete item.');
    }
  };

  const updateQuantity = async () => {
    if (isUpdatingQuantity) {
      setError('');
      try {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
          quantity: Number(quantity)
        });
        await loadCart();
        setIsUpdatingQuantity(false);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to update quantity.');
      }
    } else {
      setIsUpdatingQuantity(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') updateQuantity();
    else if (e.key === 'Escape') {
      setQuantity(cartItem.quantity);
      setIsUpdatingQuantity(false);
    }
  };

  return (
    <div className="cart-item-details">
      <div className="product-name">{cartItem.product.name}</div>
      <div className="product-price">{formatMoney(cartItem.product.priceCents)}</div>

      {error && (
        <div style={{ color: 'rgb(185,28,28)', fontSize: '13px', marginBottom: '4px' }}>
          {error}
        </div>
      )}

      <div className="product-quantity">
        <span>
          Quantity:{' '}
          {isUpdatingQuantity ? (
            <input
              className="quantity"
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
          ) : (
            <span className="quantity-label"> {cartItem.quantity}</span>
          )}
          <span className="update-quantity-link link-primary" onClick={updateQuantity}>
            {isUpdatingQuantity ? 'Save' : 'Update'}
          </span>
          <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
            Delete
          </span>
        </span>
      </div>
    </div>
  );
}
