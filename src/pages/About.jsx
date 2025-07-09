import { Link } from 'react-router-dom';

function About() {
    const containerStyle = {
      minHeight: '100vh',
      backgroundColor: '#F9FAFB',
      padding: '2rem',
      fontFamily: 'Arial, sans-serif',
    };
  
    const cardStyle = {
      backgroundColor: '#FFFFFF',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      maxWidth: '800px',
      margin: '0 auto',
      lineHeight: '1.6',
    };
  
    const titleStyle = {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#1D4ED8',
      marginBottom: '1rem',
      textAlign: 'center',
    };
  
    const paragraphStyle = {
      fontSize: '1rem',
      color: '#4B5563',
      marginBottom: '1rem',
    };
  
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h1 style={titleStyle}>About Medic Tracker</h1>
          <p style={paragraphStyle}>
            Medic Tracker is a modern healthcare management platform designed to simplify and enhance the way patients and providers interact. Whether it's booking appointments, managing prescriptions, or viewing your health dashboard, Medic Tracker makes healthcare accessible, secure, and efficient.
          </p>
          <p style={paragraphStyle}>
            Our goal is to provide users with a centralized, user-friendly experience for managing their medical records, prescriptions, and appointments. We believe in empowering individuals through technology and making healthcare more transparent and manageable.
          </p>
          <p style={paragraphStyle}>
            Built with the latest web technologies, Medic Tracker ensures that your data is safe, and your experience is smooth—whether you're a new user or a returning patient.
          </p>
          <p style={paragraphStyle}>
            Thank you for choosing Medic Tracker. Together, we make health management simpler.
          </p>
        </div>
      </div>
    );
  }
  
  export default About;
  