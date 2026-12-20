import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Notification from './Components/Notification/Notification.jsx';
import LandingPage from './Components/Landing_Page/LandingPage.jsx';
import Sign_Up from './Components/Sign_Up/Sign_Up.jsx';
import Login from './Components/Login/Login.jsx';
import BookingConsultation from './Components/BookingConsultation/BookingConsultation.jsx';
import InstantConsultation from './Components/InstantConsultationBooking/InstantConsultation.jsx';
import GiveReviews from './Components/ReviewForm/GiveReviews.jsx';
import ProfileCard from './Components/ProfileCard/ProfileCard.jsx';
import ReportsLayout from './Components/ReportsLayout/ReportsLayout.jsx';

function App() {
  return (
    <BrowserRouter>
      <Notification>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Sign_Up />} />
          <Route path="/login" element={<Login />} />
          <Route path="/appointments" element={<BookingConsultation />} />
          <Route path="/instant-consultation" element={<InstantConsultation />} />
          <Route path="/reviews" element={<GiveReviews />} />
          <Route path="/profile" element={<ProfileCard />} />
          <Route path="/reports" element={<ReportsLayout />} />
        </Routes>
      </Notification>
    </BrowserRouter>
  );
}

export default App;
