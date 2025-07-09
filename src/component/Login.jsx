import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userList = JSON.parse(localStorage.getItem('users')) || [];
    const matchedUser = userList.find(
      (user) =>
        user.email === formData.email && user.password === formData.password
    );

    if (matchedUser) {
      localStorage.setItem('user', JSON.stringify(matchedUser));
      setIsLoggedIn(true);
      alert(`Welcome back, ${formData.email}`);
      navigate('/');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  };

  // Styles
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    padding: '1rem',
  };

  const cardStyle = {
    backgroundColor: '#FFFFFF',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    borderRadius: '1rem',
    width: '100%',
    maxWidth: '400px',
    padding: '2rem',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '1.5rem',
  };

  const titleStyle = {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    color: '#1D4ED8',
  };

  const subtitleStyle = {
    fontSize: '0.875rem',
    color: '#6B7280',
    marginTop: '0.5rem',
  };

  const labelStyle = {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#374151',
    display: 'block',
    marginBottom: '0.25rem',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.5rem 1rem',
    border: '1px solid #D1D5DB',
    borderRadius: '0.375rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  const inputFocusStyle = {
    borderColor: '#93C5FD',
    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.3)',
  };

  const buttonStyle = {
    width: '100%',
    backgroundColor: '#2563EB',
    color: '#FFFFFF',
    fontWeight: '600',
    padding: '0.5rem',
    borderRadius: '0.375rem',
    border: 'none',
    cursor: 'pointer',
    marginTop: '1rem',
  };

  const buttonHoverStyle = {
    backgroundColor: '#1D4ED8',
  };

  const footerTextStyle = {
    textAlign: 'center',
    fontSize: '0.75rem',
    color: '#9CA3AF',
    marginTop: '1.5rem',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>Medic Tracker</h1>
          <p style={subtitleStyle}>Please login to continue</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="email" style={labelStyle}>Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              placeholder="you@example.com"
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password" style={labelStyle}>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) => Object.assign(e.target.style, buttonHoverStyle)}
            onMouseOut={(e) => Object.assign(e.target.style, buttonStyle)}
          >
            Log In
          </button>
        </form>

        <p style={footerTextStyle}>
          © {new Date().getFullYear()} Medic Tracker. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Login;
