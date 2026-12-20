# Medical Appointment Booking (StayHealthy)

**Medical Appointment Booking (StayHealthy)** is a responsive non-profit healthcare web platform built with **React.js**, **Vite**, **HTML5**, **CSS3**, and an **Express.js** authentication API. As part of StayHealthy's *Go Digital* initiative, it helps patients in remote and underserved areas connect with doctors anytime and from anywhere.

## Features
- **Landing Page & Navigation Bar** (`Home`, `Appointments`, `Instant Consultation`, `Reviews`, `Sign Up`, `Login`, `Profile`, `Reports`, and `Logout`)
- **User Registration & Authentication** (`Sign_Up.jsx` & `Login.jsx` integrated with `/api/auth/register` and `/api/auth/login`)
- **Doctor Search & Appointment Booking** (`FindDoctorSearch.jsx`, `AppointmentForm.jsx` with Name/Phone/Date/Time, `DoctorCard.jsx` with cancel appointment logic)
- **Instant Consultation Booking** (`AppointmentFormIC.jsx` with Name & Phone Number fields only)
- **App-Wide Appointment Notification** (`Notification.jsx` integrated inside `App.jsx`)
- **Doctor Reviews & Feedback** (`GiveReviews.jsx` with star rating selector and post-submission button disabling)
- **User Profile Card & Reports** (`ProfileCard.jsx` with inline edit form & downloadable `patient_report.pdf`)
- **SEO Optimization** (`index.html` with meta description, keywords, author, Open Graph tags, and semantic headings)

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/ardianv777/stayhealthy-capstone.git
cd stayhealthy-capstone
```

### 2. Install & run the back-end authentication server (port `8181`)
```bash
cd server
npm install
node index.js
```

### 3. Install & run the React front end (port `5173`)
```bash
cd ..
npm install
npm run dev
```

### 4. Build for production
```bash
npm run build
```
Production assets are generated in the `dist/` directory and served cleanly by Express at `http://localhost:8181/`.

## Screenshots
All required project screenshots (`navbar_design.png`, `signup_form_design.png`, `login_form_design.png`, `launch.png`) are located in the [`screenshots/`](./screenshots) folder.
