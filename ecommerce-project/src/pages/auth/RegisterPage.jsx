import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router';
import axios from '../../utils/api';   // use the interceptor-aware instance
import { useAuth } from '../../context/AuthContext';
import './AuthPage.css';

export function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  const [form, setForm]       = useState({ name: '', email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const redirectTo = searchParams.get('redirect') || '/';

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post('/api/auth/register', form);
      login(response.data.token, response.data.user);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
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
      <title>IndoBazar — Create Account</title>
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-brand">🛍️ IndoBazar</div>
          <div className="auth-title">Create Account</div>

          {redirectTo !== '/' && (
            <div className="auth-redirect-notice">
              Create an account to continue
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

          <div className="auth-divider"><span>or register with email</span></div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name" name="name" type="text"
                value={form.name} onChange={handleChange}
                placeholder="Your name" required autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email" name="email" type="email"
                value={form.email} onChange={handleChange}
                placeholder="you@example.com" required autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password" name="password" type="password"
                value={form.password} onChange={handleChange}
                placeholder="At least 6 characters"
                required autoComplete="new-password"
              />
            </div>

            <button type="submit" className="auth-submit-btn button-primary" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?{' '}
            <Link to={`/login?redirect=${encodeURIComponent(redirectTo)}`}>
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
