import React, { useState } from 'react';

const doctors = ['Dr. A', 'Dr. B', 'Dr. C'];

export default function AppointmentBooking() {
  const [doctorData, setDoctorData] = useState({ doctorName: '', date: '', time: '' });

  const handleChange = (e) => {
    setDoctorData({ ...doctorData, [e.target.name]: e.target.value });
  };

  const user = JSON.parse(localStorage.getItem('user'));

  const handleSubmit = e => {
    e.preventDefault();
    const appointmentList = JSON.parse(localStorage.getItem('appointments')) || [];
    const appointmentWithUser = { ...doctorData, email: user.email };
    appointmentList.push(appointmentWithUser);
    localStorage.setItem('appointments', JSON.stringify(appointmentList));
    alert('Appointment booked with ${doctorData.doctorName}');
  };

  const pageStyle = {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8f9fa',
    minHeight: '90vh',
    padding: '60px 20px'
  };

  const formStyle = {
    maxWidth: '400px',
    margin: '0 auto',
    padding: '30px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  };

  const labelStyle = {
    display: 'block',
    fontWeight: 'bold',
    marginBottom: '8px',
    fontSize: '15px'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '20px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '16px'
  };

  const selectStyle = { ...inputStyle };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <label style={labelStyle}>Doctor:</label>
        <select
          name="doctorName"
          value={doctorData.doctorName}
          onChange={handleChange}
          required
          style={selectStyle}
        >
          <option value="">Select Doctor</option>
          {doctors.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <label style={labelStyle}>Date:</label>
        <input
          type="date"
          name="date"
          value={doctorData.date}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label style={labelStyle}>Time:</label>
        <input
          type="time"
          name="time"
          value={doctorData.time}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>Book Appointment</button>
      </form>
    </div>
  );
}