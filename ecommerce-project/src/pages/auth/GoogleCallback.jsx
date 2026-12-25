import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import axios from '../../utils/api';

export function GoogleCallback() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) { navigate('/login?error=google_failed'); return; }

    axios.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        login(token, res.data.user);
        // Go back to where the user was before Google auth
        const redirectTo = sessionStorage.getItem('authRedirect') || '/';
        sessionStorage.removeItem('authRedirect');
        navigate(redirectTo, { replace: true });
      })
      .catch(() => navigate('/login?error=google_failed'));
  }, []);

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: 'sans-serif', color: '#5B606E', fontSize: '16px',
      gap: '12px', flexDirection: 'column'
    }}>
      <div style={{ fontSize: '32px' }}>🛍️</div>
      Signing you in with Google...
    </div>
  );
}
