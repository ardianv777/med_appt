import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';
import './ProfileCard.css';

const ProfileCard = () => {
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Patient',
  });
  const [updatedDetails, setUpdatedDetails] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [editMode, setEditMode] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const authtoken = sessionStorage.getItem('auth-token');
    if (!authtoken) {
      navigate('/login');
      return;
    }

    const fetchUserProfile = async () => {
      try {
        const email = sessionStorage.getItem('email');
        const response = await fetch(`${API_URL}/api/auth/user`, {
          headers: {
            Authorization: `Bearer ${authtoken}`,
            Email: email,
          },
        });
        if (response.ok) {
          const user = await response.json();
          setUserDetails(user);
          setUpdatedDetails(user);
        } else {
          const fallback = {
            name: sessionStorage.getItem('name') || '',
            email: email || '',
            phone: sessionStorage.getItem('phone') || '',
            role: sessionStorage.getItem('role') || 'Patient',
          };
          setUserDetails(fallback);
          setUpdatedDetails(fallback);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    fetchUserProfile();
  }, [navigate]);

  const handleEdit = () => {
    setEditMode(true);
    setStatusMsg('');
  };

  const handleInputChange = (e) => {
    setUpdatedDetails({
      ...updatedDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const authtoken = sessionStorage.getItem('auth-token');
      const email = sessionStorage.getItem('email');
      const response = await fetch(`${API_URL}/api/auth/user`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${authtoken}`,
          'Content-Type': 'application/json',
          Email: email,
        },
        body: JSON.stringify(updatedDetails),
      });

      if (response.ok) {
        sessionStorage.setItem('name', updatedDetails.name);
        sessionStorage.setItem('phone', updatedDetails.phone);
        setUserDetails({ ...userDetails, ...updatedDetails });
        setEditMode(false);
        setStatusMsg('Profile Updated Successfully!');
      } else {
        setStatusMsg('Failed to update profile.');
      }
    } catch (error) {
      console.error(error);
      setStatusMsg('Network error updating profile.');
    }
  };

  return (
    <div className="page-container profile-container">
      <div className="profile-card">
        {editMode ? (
          <form onSubmit={handleSubmit} className="profile-edit-form">
            <h2>Edit Profile</h2>

            <div className="form-group">
              <label htmlFor="profile-email">Email</label>
              <input
                type="email"
                id="profile-email"
                name="email"
                className="form-control"
                value={updatedDetails.email}
                disabled
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-name">Name</label>
              <input
                type="text"
                id="profile-name"
                name="name"
                className="form-control"
                value={updatedDetails.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-phone">Phone</label>
              <input
                type="tel"
                id="profile-phone"
                name="phone"
                className="form-control"
                value={updatedDetails.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="profile-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-details">
            <h1>Welcome, {userDetails.name || 'User'}</h1>
            <p><strong>Role:</strong> {userDetails.role}</p>
            <p><strong>Email:</strong> {userDetails.email}</p>
            <p><strong>Phone:</strong> {userDetails.phone}</p>
            {statusMsg && <div className="profile-status">{statusMsg}</div>}
            <button type="button" className="btn btn-primary" onClick={handleEdit}>
              Edit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
