import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router';
import axios from './utils/api';
import { useAuth } from './context/AuthContext';
import { ChatBox } from "./components/ChatBox";
import { HomePage }           from './pages/home/HomePage';
import { CheckoutPage }       from './pages/checkout/CheckoutPage';
import { OrdersPage }         from './pages/orders/OrdersPage';
import { TrackingPage }       from './pages/orders/TrackingPage';
import { Notfound }           from './pages/notfound/Notfound';
import { LoginPage }          from './pages/auth/LoginPage';
import { RegisterPage }       from './pages/auth/RegisterPage';
import { GoogleCallback }     from './pages/auth/GoogleCallback';
import { ProductDetailPage }  from './pages/product/ProductDetailPage';
import { ProfilePage }        from './pages/profile/ProfilePage';

/**
 * ProtectedRoute — if not logged in, redirects to /login
 * and passes current path as ?redirect=... so user returns
 * to the right place after signing in.
 */
function ProtectedRoute({ children }) {
  const { user, authLoading } = useAuth();
  const location = useLocation();

  // Show nothing while we're checking the stored token (avoids white flash)
  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontFamily: 'sans-serif', color: '#5B606E', fontSize: '16px'
      }}>
        Loading...
      </div>
    );
  }

  if (!user) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  return children;
}

function App() {
  const { user, authLoading } = useAuth();
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    if (!user) { setCart([]); return; }
    try {
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    } catch (err) {
      console.error('Failed to load cart:', err);
    }
  };

  useEffect(() => {
    if (!authLoading) loadCart();
  }, [user, authLoading]);

  return (
    <>
      <Routes>
        {/* ── Public auth routes ───────────────────────── */}
        <Route path="/login"          element={<LoginPage />} />
        <Route path="/register"       element={<RegisterPage />} />
        <Route path="/auth/callback"  element={<GoogleCallback />} />

        {/* ── Publicly browsable ──────────────────────── */}
        <Route index element={
          <HomePage cart={cart} loadCart={loadCart} />
        } />
        <Route path="product/:productId" element={
          <ProductDetailPage cart={cart} loadCart={loadCart} />
        } />

        {/* ── Requires login ──────────────────────────── */}
        <Route path="checkout" element={
          <ProtectedRoute>
            <CheckoutPage cart={cart} loadCart={loadCart} />
          </ProtectedRoute>
        } />
        <Route path="orders" element={
          <ProtectedRoute>
            <OrdersPage cart={cart} loadCart={loadCart} />
          </ProtectedRoute>
        } />
        <Route path="tracking/:orderId/:productId" element={
          <ProtectedRoute>
            <TrackingPage cart={cart} />
          </ProtectedRoute>
        } />
        <Route path="profile" element={
          <ProtectedRoute>
            <ProfilePage cart={cart} />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Notfound cart={cart} />} />
      </Routes>
      <ChatBox />
    </>
  );
}

export default App;
