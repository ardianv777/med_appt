import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar.jsx';
import './Notification.css';

const Notification = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [doctorData, setDoctorData] = useState(null);
  const [appointmentData, setAppointmentData] = useState(null);

  useEffect(() => {
    const storedUsername = sessionStorage.getItem('email');
    const storedName = sessionStorage.getItem('name');
    const storedDoctorData = JSON.parse(localStorage.getItem('doctorData') || 'null');
    const storedAppointmentData = storedDoctorData
      ? JSON.parse(localStorage.getItem(storedDoctorData.name) || 'null')
      : null;

    if (storedUsername) {
      setIsLoggedIn(true);
      setUsername(storedName || storedUsername);
    }
    if (storedDoctorData) {
      setDoctorData(storedDoctorData);
    }
    if (storedAppointmentData) {
      setAppointmentData(storedAppointmentData);
    }
  }, []);

  return (
    <div>
      <Navbar />
      {children}
      {isLoggedIn && appointmentData && (
        <div className="notification-container" role="status" aria-live="polite">
          <div className="appointment-card">
            <h3 className="appointment-card__title">Appointment Details</h3>
            <p className="appointment-card__message">
              <strong>User:</strong> {username}
            </p>
            <p className="appointment-card__message">
              <strong>Doctor:</strong> {doctorData?.name}
            </p>
            <p className="appointment-card__message">
              <strong>Specialty:</strong> {doctorData?.speciality}
            </p>
            <p className="appointment-card__message">
              <strong>Patient Name:</strong> {appointmentData?.name}
            </p>
            <p className="appointment-card__message">
              <strong>Phone:</strong> {appointmentData?.phoneNumber}
            </p>
            {appointmentData?.date && (
              <p className="appointment-card__message">
                <strong>Date:</strong> {appointmentData.date}
              </p>
            )}
            {appointmentData?.time && (
              <p className="appointment-card__message">
                <strong>Time Slot:</strong> {appointmentData.time}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;
