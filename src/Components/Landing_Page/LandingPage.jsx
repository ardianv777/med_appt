import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-pill">StayHealthy &bull; Go Digital Healthcare Initiative</span>
        <h1>
          Your Health <br />
          <span className="text-gradient">Our Responsibility</span>
        </h1>
        <h4>
          Connect with licensed doctors anytime and from anywhere. StayHealthy brings accessible
          medical appointments, instant online consultations, prescriptions, and patient reviews
          to remote and underserved communities.
        </h4>
        <div className="hero-actions">
          <Link to="/appointments" className="btn btn-primary hero-btn">
            Get Started
          </Link>
          <Link to="/instant-consultation" className="btn btn-outline hero-btn">
            Instant Consultation
          </Link>
        </div>

        <div className="hero-highlights">
          <div className="highlight-card">
            <strong>24/7 Access</strong>
            <span>Book online appointments from any device</span>
          </div>
          <div className="highlight-card">
            <strong>Verified Doctors</strong>
            <span>Trusted specialists across 6+ fields</span>
          </div>
          <div className="highlight-card">
            <strong>Digital Reports</strong>
            <span>Prescriptions and visit summaries saved securely</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
