import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FindDoctorSearch.css';

const initSpecialities = [
  'Dentist',
  'Gynecologist/obstetrician',
  'General Physician',
  'Dermatologist',
  'Ear-nose-throat (ent) Specialist',
  'Homeopath',
  'Ayurveda',
];

const FindDoctorSearch = ({ onSelectSpeciality }) => {
  const [doctorResultHidden, setDoctorResultHidden] = useState(true);
  const [searchDoctor, setSearchDoctor] = useState('');
  const [specialities] = useState(initSpecialities);
  const navigate = useNavigate();

  const handleDoctorSelect = (speciality) => {
    setSearchDoctor(speciality);
    setDoctorResultHidden(true);
    if (onSelectSpeciality) {
      onSelectSpeciality(speciality);
    }
    navigate(`/appointments?speciality=${encodeURIComponent(speciality)}`);
  };

  const filteredSpecialities = specialities.filter((spec) =>
    spec.toLowerCase().includes(searchDoctor.toLowerCase())
  );

  return (
    <div className="finddoctor">
      <div className="finddoctor-header">
        <h1>Find a doctor and consult instantly</h1>
        <p>Search by medical specialty to view available verified doctors.</p>
      </div>

      <div className="search-doctor-container">
        <div className="doctor-search-box">
          <input
            type="text"
            className="search-doctor-input-box"
            placeholder="Search doctors, clinics, hospitals, etc."
            onFocus={() => setDoctorResultHidden(false)}
            onBlur={() => setTimeout(() => setDoctorResultHidden(true), 150)}
            value={searchDoctor}
            onChange={(e) => setSearchDoctor(e.target.value)}
            aria-label="Search doctors by specialty"
          />
          <button
            type="button"
            className="btn btn-primary search-btn"
            onClick={() => handleDoctorSelect(searchDoctor)}
          >
            Search
          </button>
        </div>

        <div className="search-doctor-input-results" hidden={doctorResultHidden}>
          {filteredSpecialities.length > 0 ? (
            filteredSpecialities.map((speciality) => (
              <div
                className="search-doctor-result-item"
                key={speciality}
                onMouseDown={() => handleDoctorSelect(speciality)}
              >
                <span className="search-result-icon" aria-hidden="true">🔍</span>
                <span>{speciality}</span>
                <span className="search-result-type">SPECIALITY</span>
              </div>
            ))
          ) : (
            <div className="search-doctor-result-item">No matching specialty found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindDoctorSearch;
