import React, { useState } from 'react';
import AppointmentForm from '../AppointmentForm/AppointmentForm.jsx';
import './DoctorCard.css';

const DoctorCard = ({ name, speciality, experience, ratings }) => {
  const [showModal, setShowModal] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const handleBooking = () => {
    setShowModal(true);
  };

  const handleCancel = (appointmentId) => {
    const updatedAppointments = appointments.filter(
      (appointment) => appointment.id !== appointmentId
    );
    setAppointments(updatedAppointments);
    localStorage.removeItem('doctorData');
    localStorage.removeItem(name);
    window.dispatchEvent(new Event('storage'));
  };

  const handleFormSubmit = (appointmentData) => {
    const newAppointment = {
      id: Date.now(),
      ...appointmentData,
    };
    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    localStorage.setItem('doctorData', JSON.stringify({ name, speciality }));
    localStorage.setItem(name, JSON.stringify(newAppointment));
    setShowModal(false);
  };

  return (
    <div className="doctor-card-container">
      <div className="doctor-card-details-container">
        <div className="doctor-card-profile-image-container" aria-hidden="true">
          <svg width="72" height="72" viewBox="0 0 24 24" fill="#2190ff">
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

      <div className="doctor-card-options-container">
        {appointments.length > 0 ? (
          <button
            type="button"
            className="btn btn-danger btn-block"
            onClick={() => handleCancel(appointments[0].id)}
          >
            Cancel Appointment
          </button>
        ) : (
          <button type="button" className="btn btn-primary btn-block" onClick={handleBooking}>
            Book Appointment
          </button>
        )}
      </div>

      {showModal && (
        <div className="modalbg" role="dialog" aria-modal="true">
          <div className="doctorbg">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowModal(false)}
              aria-label="Close booking form"
            >
              ×
            </button>
            {appointments.length > 0 ? (
              <div className="bookedInfo">
                <h3>Appointment Booked!</h3>
                {appointments.map((appointment) => (
                  <div key={appointment.id}>
                    <p><strong>Name:</strong> {appointment.name}</p>
                    <p><strong>Phone Number:</strong> {appointment.phoneNumber}</p>
                    <p><strong>Date:</strong> {appointment.date}</p>
                    <p><strong>Time Slot:</strong> {appointment.time}</p>
                    <button
                      type="button"
                      className="btn btn-danger btn-block"
                      onClick={() => handleCancel(appointment.id)}
                    >
                      Cancel Appointment
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <AppointmentForm
                doctorName={name}
                doctorSpeciality={speciality}
                onSubmit={handleFormSubmit}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCard;
