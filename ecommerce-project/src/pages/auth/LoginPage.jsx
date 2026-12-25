import { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router';
import axios from '../../utils/api';   // use the interceptor-aware instance
import { useAuth } from '../../context/AuthContext';
import './AuthPage.css';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  // Where to go after login — defaults to home
  const redirectTo = searchParams.get('redirect') || '/';

  useEffect(() => {
    if (searchParams.get('error') === 'google_failed') {
      setError('Google sign-in failed. Please try again.');
    }
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post('/api/auth/login', form);
      login(response.data.token, response.data.user);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    if (redirectTo !== '/') {
      sessionStorage.setItem('authRedirect', redirectTo);
    }
    const apiUrl = import.meta.env.VITE_API_URL || '';
    window.location.href = `${apiUrl}/api/auth/google`;
  };

  return (
    <>
      <title>IndoBazar — Sign In</title>
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-brand">🛍️ IndoBazar</div>
          <div className="auth-title">Sign In</div>

          {/* Show context message if redirected from cart/checkout */}
          {redirectTo !== '/' && (
            <div className="auth-redirect-notice">
              Please sign in to continue
            </div>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button className="google-btn" onClick={handleGoogleLogin} type="button">
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="google-icon"
            />
            Continue with Google
          </button>

          <div className="auth-divider"><span>or sign in with email</span></div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email" name="email" type="email"
                value={form.email} onChange={handleChange}
                placeholder="you@example.com"
                required autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password" name="password" type="password"
                value={form.password} onChange={handleChange}
                placeholder="Enter your password"
                required autoComplete="current-password"
              />
            </div>

            <button type="submit" className="auth-submit-btn button-primary" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-switch">
            New here?{' '}
            <Link to={`/register?redirect=${encodeURIComponent(redirectTo)}`}>
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
