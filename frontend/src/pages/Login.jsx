import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <div className="cardHeader">
            <div>
              <h2>Welcome back</h2>
              <p className="muted">Sign in to manage alumni engagement, events, and contributions.</p>
            </div>
            <span className="badge">JWT Auth • MongoDB</span>
          </div>
          <form onSubmit={onSubmit}>
            <div style={{ marginTop: 10 }}>
              <label>Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Password</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="btn secondary"
                  style={{ padding: '4px 8px', fontSize: 12 }}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
            <div style={{ marginTop: 14 }} className="row">
              <button className="btn" disabled={loading}>
                {loading ? 'Signing in...' : 'Login'}
              </button>
              <Link className="btn secondary" to="/register" style={{ textAlign: 'center' }}>
                Register
              </Link>
            </div>
            <div className="divider" />
            <p className="muted" style={{ margin: 0 }}>
              Alumni note: advanced features unlock at <b>3 contribution units</b>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}


