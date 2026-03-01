import { useEffect, useState } from 'react';
import axios from 'axios';
import { HomePage } from './pages/home/HomePage'
import './App.css'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { Notfound } from './pages/Notfound'

function App() {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    const fatchAppData = async () => {
      const response = await axios.get('/api/cart-items?expand=product')
      setCart(response.data);
    };

    fatchAppData();
  }, [])

  return (

    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path='checkout' element={<CheckoutPage cart={cart} />} />
      <Route path='orders' element={<OrdersPage cart={cart} />} />
      <Route path='tracking' element={<TrackingPage />} />
      <Route path='*' element={<Notfound />} />
    </Routes>
  )
}

export default App
