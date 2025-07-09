import { Link } from 'react-router-dom';

function Home() {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Guest' };

  // Styles
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#F3F4F6',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
  };

  const cardStyle = {
    backgroundColor: '#FFFFFF',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
  };

  const welcomeStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1D4ED8',
    marginBottom: '1rem',
  };

  const subTextStyle = {
    color: '#4B5563',
    marginBottom: '1.5rem',
    fontSize: '1rem',
  };

  const linkGridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1rem',
  };

  const linkCardStyle = {
    backgroundColor: '#EFF6FF',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    color: '#1E40AF',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'background-color 0.3s',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={welcomeStyle}>Welcome, {user.name}!</h1>
        <p style={subTextStyle}>We're glad you're here. What would you like to do today?</p>

        <div style={linkGridStyle}>
          <Link to="/appointment" style={linkCardStyle}>Book Appointment</Link>
          <Link to="/dashboard" style={linkCardStyle}>View Dashboard</Link>
          <Link to="/prescription" style={linkCardStyle}>Check Prescriptions</Link>
          <Link to="/about" style={linkCardStyle}>About Us</Link>
          <Link to="/registration" style={linkCardStyle}>Register New User</Link>
          <Link to="/login" style={linkCardStyle}>Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
