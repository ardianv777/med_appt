import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => setClick(!click);

  const handleLogout = () => {
    sessionStorage.removeItem('auth-token');
    sessionStorage.removeItem('name');
    sessionStorage.removeItem('email');
    sessionStorage.removeItem('phone');
    sessionStorage.removeItem('role');
    localStorage.removeItem('doctorData');
    setIsLoggedIn(false);
    setUsername('');
    setShowDropdown(false);
    navigate('/');
    window.location.reload();
  };

  useEffect(() => {
    const storedEmail = sessionStorage.getItem('email');
    const storedName = sessionStorage.getItem('name');
    if (storedEmail) {
      setIsLoggedIn(true);
      setUsername(storedName || storedEmail.split('@')[0]);
    }
  }, []);

  return (
    <header className="sh-navbar">
      <nav className="sh-nav-inner" aria-label="Primary navigation">
        <div className="nav__logo">
          <Link to="/" className="logo-link">
            <span>StayHealthy</span>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#2190ff" aria-hidden="true">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          className="nav__icon"
          aria-label="Toggle navigation"
          onClick={handleClick}
        >
          {click ? '✕' : '☰'}
        </button>

        <ul className={click ? 'nav__links active' : 'nav__links'}>
          <li className="link">
            <Link to="/" onClick={() => setClick(false)}>Home</Link>
          </li>
          <li className="link">
            <Link to="/appointments" onClick={() => setClick(false)}>Appointments</Link>
          </li>
          <li className="link">
            <Link to="/instant-consultation" onClick={() => setClick(false)}>Instant Consultation</Link>
          </li>
          <li className="link">
            <Link to="/reviews" onClick={() => setClick(false)}>Reviews</Link>
          </li>

          {isLoggedIn ? (
            <>
              <li className="link profile-dropdown-wrapper">
                <button
                  type="button"
                  className="welcome-user"
                  onClick={() => setShowDropdown((prev) => !prev)}
                >
                  Welcome, {username} ▾
                </button>
                {showDropdown && (
                  <div className="profile-dropdown-menu">
                    <Link to="/profile" onClick={() => setShowDropdown(false)}>Your Profile</Link>
                    <Link to="/reports" onClick={() => setShowDropdown(false)}>Your Reports</Link>
                  </div>
                )}
              </li>
              <li className="link">
                <button type="button" className="btn btn-outline nav-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="link">
                <Link to="/signup" onClick={() => setClick(false)}>
                  <button type="button" className="btn btn-outline nav-btn">Sign Up</button>
                </Link>
              </li>
              <li className="link">
                <Link to="/login" onClick={() => setClick(false)}>
                  <button type="button" className="btn btn-primary nav-btn">Login</button>
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
