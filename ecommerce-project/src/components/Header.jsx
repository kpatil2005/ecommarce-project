import { NavLink, useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserAvatar } from './UserAvatar';
import './Header.css';

export function Header({ cart = [] }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const searchProducts = () => {
    if (search.trim()) navigate(`/?search=${encodeURIComponent(search)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') searchProducts();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="site-header">

      {/* ── Top bar ── */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-left">
            <span>📍 India</span>
            <span className="top-bar-sep">|</span>
            <span>📞 1800-123-4567</span>
          </div>
          <div className="top-bar-right">
            {user ? (
              <>
                <span>Hi, {user.name.split(' ')[0]}</span>
                <span className="top-bar-sep">|</span>
                <button className="top-bar-btn" onClick={handleLogout}>Sign Out</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="top-bar-link">Sign In</NavLink>
                <span className="top-bar-sep">|</span>
                <NavLink to="/register" className="top-bar-link">Register</NavLink>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Main header: logo + search + cart ── */}
      <div className="main-header">
        <div className="main-header-inner">

          {/* Logo */}
          <NavLink to="/" className="header-logo-link">
            <span className="header-logo">🛍️ IndoBazar</span>
          </NavLink>

          {/* Search */}
          <div className="header-search">
            <input
              className="header-search-input"
              type="text"
              placeholder="Search products, brands and more..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Search products"
            />
            <button
              className="header-search-btn"
              onClick={searchProducts}
              aria-label="Search"
            >
              🔍
            </button>
          </div>

          {/* Cart */}
          <NavLink to="/checkout" className="header-cart">
            <div className="header-cart-icon-wrap">
              <img src="images/icons/cart-icon.png" alt="cart" className="header-cart-icon" />
              {totalQuantity > 0 && (
                <span className="header-cart-badge">{totalQuantity}</span>
              )}
            </div>
            <div className="header-cart-label">
              <span className="header-cart-text">Cart</span>
              <span className="header-cart-count">
                {totalQuantity} item{totalQuantity !== 1 ? 's' : ''}
              </span>
            </div>
          </NavLink>

          {/* Account */}
          <NavLink to="/profile" className="header-account">
            <UserAvatar user={user} size="sm" />
            <div className="header-account-label">
              <span className="header-account-text">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
              <span className="header-account-sub">
                {user ? 'My Profile' : 'Sign in'}
              </span>
            </div>
          </NavLink>

        </div>
      </div>

      {/* ── Nav bar ── */}
      <nav className="nav-bar">
        <div className="nav-bar-inner">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
            All Products
          </NavLink>
          <NavLink to="/?search=clothing" className="nav-link">Clothing</NavLink>
          <NavLink to="/?search=kitchen" className="nav-link">Kitchen</NavLink>
          <NavLink to="/?search=shoes" className="nav-link">Footwear</NavLink>
          <NavLink to="/?search=appliances" className="nav-link">Appliances</NavLink>
          <NavLink to="/?search=accessories" className="nav-link">Accessories</NavLink>
          <NavLink to="/?search=sports" className="nav-link nav-link-highlight">🔥 Best Sellers</NavLink>
          <NavLink to="/orders" className="nav-link">My Orders</NavLink>
        </div>
      </nav>

    </header>
  );
}
