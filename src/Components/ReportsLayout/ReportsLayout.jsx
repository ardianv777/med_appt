import React from 'react';
import './ReportsLayout.css';

const REPORT_DATA = [
  {
    id: 1,
    doctorName: 'Dr. Jiao Yang',
    speciality: 'Dentist',
    reportUrl: '/patient_report.pdf',
  },
  {
    id: 2,
    doctorName: 'Dr. Samantha Brooks',
    speciality: 'General Physician',
    reportUrl: '/patient_report.pdf',
  },
];

const ReportsLayout = () => {
  return (
    <div className="page-container reports-wrapper">
      <h1>Reports</h1>
      <table className="reports-table">
        <thead>
          <tr>
            <th>Serial Number</th>
            <th>Doctor Name</th>
            <th>Doctor Speciality</th>
            <th>View Report</th>
            <th>Download Report</th>
          </tr>
        </thead>
        <tbody>
          {REPORT_DATA.map((row, idx) => (
            <tr key={row.id}>
              <td>{idx + 1}</td>
              <td>{row.doctorName}</td>
              <td>{row.speciality}</td>
              <td>
                <a href={row.reportUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  View Report
                </a>
              </td>
              <td>
                <a href={row.reportUrl} download="patient_report.pdf" className="btn btn-primary">
                  Download Report
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsLayout;
