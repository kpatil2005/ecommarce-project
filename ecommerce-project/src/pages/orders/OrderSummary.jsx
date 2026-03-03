import React from 'react'
import { DeliveryOptions } from './DeliveryOptions';
import { CartItemDetails } from '../checkout/CartItemDetails';
import { DeliveryDate } from './DeliveryDate';

export function OrderSummary({ cart = [], deliveryOptions = [] }) {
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

                            <CartItemDetails cartItem={cartItem} />
                            <DeliveryOptions cartItem={cartItem} deliveryOption={deliveryOptions} />

                        </div>
                    </div>
                );
            })}

        </div>
    );
}


