import React, { useState } from 'react';
import AppointmentFormIC from '../AppointmentFormIC/AppointmentFormIC.jsx';
import '../../DoctorCard/DoctorCard.css';

const DoctorCardIC = ({ name, speciality, experience, ratings }) => {
  const [showModal, setShowModal] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const handleCancel = (appointmentId) => {
    setAppointments((prev) => prev.filter((item) => item.id !== appointmentId));
  };

  const handleFormSubmit = (appointmentData) => {
    const newAppointment = {
      id: Date.now(),
      ...appointmentData,
    };
    setAppointments((prev) => [...prev, newAppointment]);
    setShowModal(false);
  };

  return (
    <div className="doctor-card-container">
      <div className="doctor-card-details-container">
        <div className="doctor-card-profile-image-container" aria-hidden="true">
          <svg width="72" height="72" viewBox="0 0 24 24" fill="#0ea5a4">
            <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z" />
          </svg>
        </div>
        <div className="doctor-card-details">
          <div className="doctor-card-detail-name">{name}</div>
          <div className="doctor-card-detail-speciality">{speciality}</div>
          <div className="doctor-card-detail-experience">{experience} years experience</div>
          <div className="doctor-card-detail-consultationfees">Ratings: {ratings}</div>
        </div>
      </div>

      {appointments.length > 0 ? (
        <button
          type="button"
          className="btn btn-danger btn-block"
          onClick={() => handleCancel(appointments[0].id)}
        >
          Cancel Consultation
        </button>
      ) : (
        <button type="button" className="btn btn-primary btn-block" onClick={() => setShowModal(true)}>
          Instant Consultation
        </button>
      )}

      {showModal && (
        <div className="modalbg" role="dialog" aria-modal="true">
          <div className="doctorbg">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowModal(false)}
              aria-label="Close instant consultation form"
            >
              ×
            </button>
            <AppointmentFormIC
              doctorName={name}
              doctorSpeciality={speciality}
              onSubmit={handleFormSubmit}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCardIC;
