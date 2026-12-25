import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import axios from '../../utils/api';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { UserAvatar } from '../../components/UserAvatar';
import './ProfilePage.css';

export function ProfilePage({ cart }) {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName]           = useState(user?.name ?? '');
  const [saving, setSaving]       = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  const [activeTab, setActiveTab] = useState('account'); // 'account' | 'security'

  const [pwForm, setPwForm]       = useState({ current: '', newPw: '', confirm: '' });
  const [pwSaving, setPwSaving]   = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwError, setPwError]     = useState('');

  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setSaveError('Name cannot be empty.'); return; }
    setSaving(true);
    setSaveError('');
    setSaveSuccess(false);
    try {
      const res = await axios.patch('/api/auth/profile', { name: name.trim() });
      // Update auth context with new name
      const token = localStorage.getItem('token');
      login(token, res.data.user);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setSaveError(err.response?.data?.error || 'Failed to update name.');
    } finally {
      setSaving(false);
    }
  };

  const handlePwChange = (e) => {
    setPwForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setPwError('');
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPw.length < 6) { setPwError('New password must be at least 6 characters.'); return; }
    if (pwForm.newPw !== pwForm.confirm) { setPwError('Passwords do not match.'); return; }
    setPwSaving(true);
    setPwError('');
    setPwSuccess(false);
    try {
      await axios.patch('/api/auth/password', {
        currentPassword: pwForm.current,
        newPassword: pwForm.newPw
      });
      setPwSuccess(true);
      setPwForm({ current: '', newPw: '', confirm: '' });
      setTimeout(() => setPwSuccess(false), 3000);
    } catch (err) {
      setPwError(err.response?.data?.error || 'Failed to update password.');
    } finally {
      setPwSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <title>My Profile — IndoBazar</title>
      <Header cart={cart} />

      <div className="profile-page">

        {/* ── Sidebar ── */}
        <aside className="profile-sidebar">
          <UserAvatar user={user} size="lg" />
          <div className="profile-user-name">{user?.name}</div>
          <div className="profile-user-email">{user?.email}</div>

          <nav className="profile-nav">
            <button
              className={`profile-nav-item ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              👤 Account details
            </button>
            <button
              className={`profile-nav-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              🔒 Password &amp; security
            </button>
            <Link to="/orders" className="profile-nav-item">
              📦 My orders
            </Link>
            <button
              className="profile-nav-item profile-nav-logout"
              onClick={handleLogout}
            >
              ← Sign out
            </button>
          </nav>
        </aside>

        {/* ── Main content ── */}
        <main className="profile-main">

          {/* Account details tab */}
          {activeTab === 'account' && (
            <section className="profile-section">
              <h2 className="profile-section-title">Account details</h2>
              <p className="profile-section-sub">Update your name and view your account info.</p>

              <form className="profile-form" onSubmit={handleSaveName}>
                {saveError   && <div className="profile-alert profile-alert-error">{saveError}</div>}
                {saveSuccess && <div className="profile-alert profile-alert-success">✅ Name updated successfully!</div>}

                <div className="profile-field">
                  <label className="profile-label">Full name</label>
                  <input
                    className="profile-input"
                    type="text"
                    value={name}
                    onChange={e => { setName(e.target.value); setSaveError(''); }}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="profile-field">
                  <label className="profile-label">Email address</label>
                  <input
                    className="profile-input profile-input-readonly"
                    type="email"
                    value={user?.email ?? ''}
                    readOnly
                  />
                  <span className="profile-field-hint">Email cannot be changed.</span>
                </div>

                <div className="profile-field">
                  <label className="profile-label">Sign-in method</label>
                  <div className="profile-signin-method">
                    {user?.googleId
                      ? '🔵 Google Sign-In'
                      : '📧 Email & Password'}
                  </div>
                </div>

                <button
                  type="submit"
                  className="profile-save-btn button-primary"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save changes'}
                </button>
              </form>
            </section>
          )}

          {/* Security tab */}
          {activeTab === 'security' && (
            <section className="profile-section">
              <h2 className="profile-section-title">Password &amp; security</h2>
              <p className="profile-section-sub">Change your password. Leave blank to keep current.</p>

              {user?.googleId ? (
                <div className="profile-google-note">
                  🔵 Your account uses Google Sign-In. Password login is not available.
                </div>
              ) : (
                <form className="profile-form" onSubmit={handleSavePassword}>
                  {pwError   && <div className="profile-alert profile-alert-error">{pwError}</div>}
                  {pwSuccess && <div className="profile-alert profile-alert-success">✅ Password updated successfully!</div>}

                  <div className="profile-field">
                    <label className="profile-label">Current password</label>
                    <input
                      className="profile-input"
                      type="password"
                      name="current"
                      value={pwForm.current}
                      onChange={handlePwChange}
                      placeholder="Enter current password"
                      required
                      autoComplete="current-password"
                    />
                  </div>

                  <div className="profile-field">
                    <label className="profile-label">New password</label>
                    <input
                      className="profile-input"
                      type="password"
                      name="newPw"
                      value={pwForm.newPw}
                      onChange={handlePwChange}
                      placeholder="At least 6 characters"
                      required
                      autoComplete="new-password"
                    />
                  </div>

                  <div className="profile-field">
                    <label className="profile-label">Confirm new password</label>
                    <input
                      className="profile-input"
                      type="password"
                      name="confirm"
                      value={pwForm.confirm}
                      onChange={handlePwChange}
                      placeholder="Repeat new password"
                      required
                      autoComplete="new-password"
                    />
                  </div>

                  <button
                    type="submit"
                    className="profile-save-btn button-primary"
                    disabled={pwSaving}
                  >
                    {pwSaving ? 'Updating...' : 'Update password'}
                  </button>
                </form>
              )}
            </section>
          )}

        </main>
      </div>

      <Footer />
    </>
  );
}
