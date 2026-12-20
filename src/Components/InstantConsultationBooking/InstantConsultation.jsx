import React, { useState } from 'react';
import FindDoctorSearch from '../FindDoctorSearch/FindDoctorSearch.jsx';
import DoctorCardIC from './DoctorCardIC/DoctorCardIC.jsx';

const IC_DOCTORS = [
  { name: 'Dr. Jiao Yang', speciality: 'Dentist', experience: 9, ratings: '⭐⭐⭐⭐⭐' },
  { name: 'Dr. Samantha Brooks', speciality: 'General Physician', experience: 12, ratings: '⭐⭐⭐⭐⭐' },
  { name: 'Dr. Rajesh Patel', speciality: 'Dermatologist', experience: 15, ratings: '⭐⭐⭐⭐' },
];

const InstantConsultation = () => {
  const [selectedSpeciality, setSelectedSpeciality] = useState('');
  const doctors = selectedSpeciality
    ? IC_DOCTORS.filter((d) =>
        d.speciality.toLowerCase().includes(selectedSpeciality.toLowerCase())
      )
    : IC_DOCTORS;

  return (
    <div className="page-container">
      <FindDoctorSearch onSelectSpeciality={setSelectedSpeciality} />
      <h2 style={{ marginBottom: '1rem' }}>Instant Video &amp; Phone Consultation</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {doctors.map((doctor) => (
          <DoctorCardIC key={doctor.name} {...doctor} />
        ))}
      </div>
    </div>
  );
};

export default InstantConsultation;
