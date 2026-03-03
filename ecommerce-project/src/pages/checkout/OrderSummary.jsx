import React from 'react'
import { DeliveryOptions } from './DeliveryOptions';
import { CartItemDetails } from './CartItemDetails';
import { DeliveryDate } from '../orders/DeliveryDate';

export function OrderSummary({ cart = [], deliveryOptions = [] , loadCart  }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.length > 0 && cart.map((cartItem) => {
                const selectedDeliveryOption = deliveryOptions
                    .find((deliveryOption) => {
                        return deliveryOption.id === cartItem.deliveryOptionId;
                    })
                return (
                    <div key={cartItem.productId} className="cart-item-container">

                        <DeliveryDate selectedDeliveryOption={selectedDeliveryOption} />
                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItem.product.image} />

                            <CartItemDetails cartItem={cartItem} loadCart={loadCart} />
                            <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />

                        </div>
                    </div>
                );
            })}

        </div>
    );
}


