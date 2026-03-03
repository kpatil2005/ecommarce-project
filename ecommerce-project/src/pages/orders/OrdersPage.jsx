import './OrdersPage.css';
import axios from 'axios';
import { useEffect, useState, Fragment } from 'react';
import { Header } from '../../components/Header';

import { OrderGrid } from './OrdersGrid';


export function OrdersPage({ cart , loadCart , search  }) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
       const  fatchOrderData = async()=>{
        const response = await axios.get('/api/orders?expand=products')           
                setOrders(response.data);  
       }
         fatchOrderData();       
    }, []);



    return (
        <>



            <link rel="icon" type="image/svg+xml" href="/orders-favicon.png" />

            <Header cart={cart} search={search}  />

            <title>Orders</title>

            <div className="header">
                <div className="left-section">
                    <a href="/" className="header-link">
                        <img className="logo"
                            src="images/logo-white.png" />
                        <img className="mobile-logo"
                            src="images/mobile-logo-white.png" />
                    </a>
                </div>




                <div className="middle-section">
                    <input className="search-bar" type="text" placeholder="Search" />

                    <button className="search-button">
                        <img className="search-icon" src="images/icons/search-icon.png" />
                    </button>
                </div>




                <div className="right-section">
                    <a className="orders-link header-link" href="/orders">

                        <span className="orders-text">Orders</span>
                    </a>

                    <a className="cart-link header-link" href="/checkout">
                        <img className="cart-icon" src="images/icons/cart-icon.png" />
                        <div className="cart-quantity">3</div>
                        <div className="cart-text">Cart</div>
                    </a>
                </div>
            </div>

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrderGrid orders={orders} loadCart={loadCart}/>
            </div>

        </>
    );
}