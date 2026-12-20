import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FindDoctorSearch from '../FindDoctorSearch/FindDoctorSearch.jsx';
import DoctorCard from '../DoctorCard/DoctorCard.jsx';

const DOCTORS = [
  { name: 'Dr. Jiao Yang', speciality: 'Dentist', experience: 9, ratings: '⭐⭐⭐⭐⭐' },
  { name: 'Dr. Denis Raj', speciality: 'Dentist', experience: 24, ratings: '⭐⭐⭐⭐' },
  { name: 'Dr. Samantha Brooks', speciality: 'General Physician', experience: 12, ratings: '⭐⭐⭐⭐⭐' },
  { name: 'Dr. Rajesh Patel', speciality: 'Dermatologist', experience: 15, ratings: '⭐⭐⭐⭐' },
  { name: 'Dr. Lin Mei', speciality: 'Gynecologist/obstetrician', experience: 11, ratings: '⭐⭐⭐⭐⭐' },
  { name: 'Dr. David Miller', speciality: 'Ear-nose-throat (ent) Specialist', experience: 8, ratings: '⭐⭐⭐⭐' },
];

const BookingConsultation = () => {
  const [searchParams] = useSearchParams();
  const [selectedSpeciality, setSelectedSpeciality] = useState(
    searchParams.get('speciality') || ''
  );

  useEffect(() => {
    setSelectedSpeciality(searchParams.get('speciality') || '');
  }, [searchParams]);

  const filteredDoctors = selectedSpeciality
    ? DOCTORS.filter((d) =>
        d.speciality.toLowerCase().includes(selectedSpeciality.toLowerCase())
      )
    : DOCTORS;

  return (
    <div className="page-container">
      <FindDoctorSearch onSelectSpeciality={setSelectedSpeciality} />
      <h2 style={{ marginBottom: '1rem' }}>
        {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} available
        {selectedSpeciality ? ` in ${selectedSpeciality}` : ''}
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.name} {...doctor} />
        ))}
      </div>
    </div>
  );
};

export default BookingConsultation;
