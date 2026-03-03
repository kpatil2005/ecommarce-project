import './checkoutheader.css';
import { CheckoutHeader } from './CheckoutHeader';
import './CheckoutPage.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { OrderSummary } from '../orders/OrderSummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({ cart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        const fatchCheckOutData = async () => {
            let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data);

            response = await axios.get('/api/payment-summary').then((response) => {
                setPaymentSummary(response.data);
            });
        };



        fatchCheckOutData();
 
    }, []);

    return (
        <>
            <link rel="icon" type="image/svg+xml" href="/cart-favicon.png" />
            <title>Checkout</title>
            <CheckoutHeader cart={cart} />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">

                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />


                    <PaymentSummary paymentSummary={paymentSummary} />

                </div>
            </div>
        </>
    );
}