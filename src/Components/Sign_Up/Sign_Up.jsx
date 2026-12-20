import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';
import './Sign_Up.css';

const Sign_Up = () => {
  const [role, setRole] = useState('Patient');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showerr, setShowerr] = useState('');
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    setShowerr('');

    if (!/^\d{10}$/.test(phone)) {
      setShowerr('Phone number must be exactly 10 digits.');
      return;
    }

    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role,
        name,
        email,
        password,
        phone,
      }),
    });

    const json = await response.json();

    if (json.authtoken) {
      sessionStorage.setItem('auth-token', json.authtoken);
      sessionStorage.setItem('role', role);
      sessionStorage.setItem('name', name);
      sessionStorage.setItem('phone', phone);
      sessionStorage.setItem('email', email);
      navigate('/');
      window.location.reload();
    } else if (json.errors) {
      setShowerr(json.errors.map((err) => err.msg).join(', '));
    } else {
      setShowerr(json.error || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="signup-card">
        <div className="signup-text">
          <h1>Sign Up</h1>
        </div>
        <p className="auth-subtitle">
          Already a member? <Link to="/login" className="auth-link">Login</Link>
        </p>

        <form method="POST" onSubmit={register} className="signup-form">
          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              name="role"
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="Patient">Patient</option>
              <option value="Doctor">Doctor</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-control"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              name="phone"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-control"
              placeholder="Enter 10-digit phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              placeholder="Create a strong password"
              minLength={6}
              required
            />
          </div>

          {showerr && <div className="err">{showerr}</div>}

          <div className="btn-group">
            <button type="submit" className="btn btn-primary">Submit</button>
            <button
              type="reset"
              className="btn btn-danger"
              onClick={() => {
                setRole('Patient');
                setName('');
                setEmail('');
                setPhone('');
                setPassword('');
                setShowerr('');
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Sign_Up;
