import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import '../styles/admin.css';
import '../styles/admissions.css';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter your staff username and password.');
      return;
    }
    sessionStorage.setItem('alkahf_admin_auth', 'true');
    navigate('/admin/dashboard');
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'rgba(18, 61, 53, 0.1)',
              color: 'var(--color-forest)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '0.75rem'
            }}
          >
            <Lock size={22} />
          </div>
          <h2>Staff Portal</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)' }}>
            Al-Kahf Academy Administration
          </p>
        </div>

        {error && (
          <div className="form-error" style={{ marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="admin-user">Username</label>
            <input
              id="admin-user"
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter staff username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-pass">Password</label>
            <input
              id="admin-pass"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Access Dashboard
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.88rem' }}>
          <Link to="/" style={{ color: 'var(--color-forest)', fontWeight: 500 }}>
            ← Back to Al-Kahf Academy Website
          </Link>
        </div>
      </div>
    </div>
  );
}
