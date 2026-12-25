import { formatMoney } from '../../utils/money';
import dayjs from 'dayjs';
import axios from '../../utils/api';

export function DeliveryOptions({ cartItem = {}, deliveryOptions = [], loadCart }) {
  const updateDeliveryOption = async (deliveryOptionId) => {
    try {
      await axios.put(`/api/cart-items/${cartItem.productId}`, { deliveryOptionId });
      await loadCart();
    } catch (err) {
      console.error('Failed to update delivery option:', err);
    }
  };

  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>

      {deliveryOptions.map((deliveryOption) => {
        const priceString = deliveryOption.priceCents > 0
          ? `${formatMoney(deliveryOption.priceCents)} - Shipping`
          : 'FREE Delivery';

        return (
          <div
            key={deliveryOption.id}
            className="delivery-option"
            onClick={() => updateDeliveryOption(deliveryOption.id)}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
