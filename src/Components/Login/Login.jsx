import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';
import './Login.css';

const Login = () => {
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem('auth-token')) {
      navigate('/');
    }
  }, [navigate]);

  const login = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const json = await res.json();
    if (json.authtoken) {
      sessionStorage.setItem('auth-token', json.authtoken);
      sessionStorage.setItem('email', email);
      if (json.name) sessionStorage.setItem('name', json.name);
      if (json.phone) sessionStorage.setItem('phone', json.phone);
      if (json.role) sessionStorage.setItem('role', json.role);
      navigate('/');
      window.location.reload();
    } else if (json.errors) {
      setErrorMsg(json.errors.map((err) => err.msg).join(', '));
    } else {
      setErrorMsg(json.error || 'Invalid email or password.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>
        <p className="login-subtitle">
          Are you a new member? <Link to="/signup" className="login-link">Sign Up Here</Link>
        </p>

        <form onSubmit={login}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name="password"
              id="password"
              className="form-control"
              placeholder="Enter your password"
              required
            />
          </div>

          {errorMsg && <div className="err">{errorMsg}</div>}

          <div className="btn-group">
            <button type="submit" className="btn btn-primary">Login</button>
            <button
              type="reset"
              className="btn btn-danger"
              onClick={() => {
                setEmail('');
                setPassword('');
                setErrorMsg('');
              }}
            >
              Reset
            </button>
          </div>
          <p className="forgot-text">Forgot Password?</p>
        </form>
      </div>
    </div>
  );
};

export default Login;
