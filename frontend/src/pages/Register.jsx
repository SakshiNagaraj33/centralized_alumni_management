import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Register</h2>
          <p className="muted">Create an account as Student, Alumni, or Admin (for demo/testing).</p>
          <form onSubmit={onSubmit}>
            <div style={{ marginTop: 10 }}>
              <label>Name</label>
              <input value={form.name} onChange={set('name')} />
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Email</label>
              <input value={form.email} onChange={set('email')} />
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Password</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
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
              <p className="muted" style={{ marginTop: 4, fontSize: 12 }}>
                Password must be at least 6 characters (backend validation).
              </p>
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Role</label>
              <select value={form.role} onChange={set('role')}>
                <option value="student">Student</option>
                <option value="alumni">Alumni</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
            <div style={{ marginTop: 14 }} className="row">
              <button className="btn" disabled={loading}>
                {loading ? 'Creating...' : 'Create account'}
              </button>
              <Link className="btn secondary" to="/login" style={{ textAlign: 'center' }}>
                Back to Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


