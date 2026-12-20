import React, { useState } from 'react';
import './AppointmentForm.css';

const AppointmentForm = ({ doctorName, doctorSpeciality, onSubmit }) => {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, phoneNumber, date, time });
    setName('');
    setPhoneNumber('');
    setDate('');
    setTime('');
  };

  return (
    <form onSubmit={handleFormSubmit} className="appointment-form">
      <h3>Book Appointment with {doctorName}</h3>
      <p className="appt-spec">{doctorSpeciality}</p>

      <div className="form-group">
        <label htmlFor="appt-name">Name:</label>
        <input
          type="text"
          id="appt-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter patient name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appt-phone">Phone Number:</label>
        <input
          type="tel"
          id="appt-phone"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Enter phone number"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appt-date">Date of Appointment:</label>
        <input
          type="date"
          id="appt-date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appt-time">Book Time Slot:</label>
        <select
          id="appt-time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        >
          <option value="">Select a time slot</option>
          <option value="09:00 AM">09:00 AM</option>
          <option value="11:00 AM">11:00 AM</option>
          <option value="02:00 PM">02:00 PM</option>
          <option value="04:30 PM">04:30 PM</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary btn-block">
        Book Now
      </button>
    </form>
  );
};

export default AppointmentForm;
