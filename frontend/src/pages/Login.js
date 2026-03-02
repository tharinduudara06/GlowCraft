import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      // TODO: Replace with your backend API call
      // const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      // if (res.status === 401 || res.status === 404) { setError('accountNotFound'); return; }
      
      // Simulate API check - when user not found, show register prompt
      const mockRegisteredEmails = ['demo@glowcraft.com']; // Remove when using real backend
      if (!mockRegisteredEmails.includes(email.toLowerCase())) {
        setError('accountNotFound');
        return;
      }
      
      navigate('/');
    } catch (err) {
      setError('accountNotFound');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <Link to="/" className="login-logo">GlowCraft</Link>
        <div className="login-card">
          <h1>Welcome Back</h1>
          <p className="login-subtitle">Sign in to manage your appointments</p>
          
          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="login-error">
                {error === 'accountNotFound' ? (
                  <>Account not found. Don't have an account? <Link to="/register">Register here</Link></>
                ) : (
                  error
                )}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="login-btn">SIGN IN</button>
          </form>

          <p className="login-footer">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
