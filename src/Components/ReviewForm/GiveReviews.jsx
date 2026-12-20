import React, { useState } from 'react';
import './GiveReviews.css';

const INITIAL_DOCTORS = [
  { id: 1, name: 'Dr. John Doe', speciality: 'Cardiology' },
  { id: 2, name: 'Dr. Jane Smith', speciality: 'Dermatology' },
  { id: 3, name: 'Dr. Jiao Yang', speciality: 'Dentist' },
];

const GiveReviews = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showWarning, setShowWarning] = useState(false);
  const [reviews, setReviews] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    review: '',
    rating: 0,
  });

  const handleOpenForm = (doctor) => {
    setSelectedDoctor(doctor);
    setShowWarning(false);
    setFormData({ name: '', review: '', rating: 0 });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRating = (ratingValue) => {
    setFormData({ ...formData, rating: ratingValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.review || formData.rating === 0) {
      setShowWarning(true);
      return;
    }
    setReviews((prev) => ({
      ...prev,
      [selectedDoctor.id]: { ...formData },
    }));
    setSelectedDoctor(null);
    setShowWarning(false);
    setFormData({ name: '', review: '', rating: 0 });
  };

  return (
    <div className="page-container reviews-wrapper">
      <h1>Reviews</h1>
      <table className="reviews-table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Doctor Name</th>
            <th>Doctor Speciality</th>
            <th>Provide Feedback</th>
            <th>Review Given</th>
          </tr>
        </thead>
        <tbody>
          {INITIAL_DOCTORS.map((doc, idx) => {
            const submitted = reviews[doc.id];
            return (
              <tr key={doc.id}>
                <td>{idx + 1}</td>
                <td>{doc.name}</td>
                <td>{doc.speciality}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={Boolean(submitted)}
                    onClick={() => handleOpenForm(doc)}
                  >
                    {submitted ? 'Review Submitted' : 'Click Here'}
                  </button>
                </td>
                <td>
                  {submitted ? (
                    <div className="submitted-review-cell">
                      <strong>{submitted.name}</strong> ({submitted.rating}/5 ★)
                      <p>{submitted.review}</p>
                    </div>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {selectedDoctor && (
        <div className="review-modal-backdrop" role="dialog" aria-modal="true">
          <form className="review-form-card" onSubmit={handleSubmit}>
            <h2>Give Your Review for {selectedDoctor.name}</h2>
            {showWarning && (
              <p className="warning">Please fill out all fields and select a rating.</p>
            )}

            <div className="form-group">
              <label htmlFor="review-name">Name:</label>
              <input
                type="text"
                id="review-name"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="review-text">Review:</label>
              <textarea
                id="review-text"
                name="review"
                className="form-control"
                rows={4}
                value={formData.review}
                onChange={handleChange}
                placeholder="Share your consultation experience..."
                required
              />
            </div>

            <div className="form-group">
              <label>Rating:</label>
              <div className="star-rating" role="group" aria-label="Select rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={star <= formData.rating ? 'star active' : 'star'}
                    onClick={() => handleRating(star)}
                    aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="review-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedDoctor(null)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default GiveReviews;
