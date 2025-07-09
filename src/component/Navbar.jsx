import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, setIsLoggedIn }) {

  function handleLogout() {
    setIsLoggedIn(false);
  }

  // Inline styles
  const navStyle = {
    backgroundColor: 'white',
    padding: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    flexWrap: 'wrap',
  };

  const linkContainerStyle = {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  };

  const linkStyle = {
    marginRight: '10px',
    textDecoration: 'none',
    color: '#2563EB',
    fontWeight: '500',
    fontSize: '1rem',
  };

  const buttonStyle = {
    backgroundColor: '#DC2626',
    color: 'white',
    border: 'none',
    padding: '0.4rem 0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
  };

  const authLinkStyle = {
    ...linkStyle,
    color: '#10B981' // green for login/register links
  };

  return (
    <nav style={navStyle}>
      <div style={linkContainerStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/appointment" style={linkStyle}>Book Appointment</Link>
        <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        <Link to="/prescription" style={linkStyle}>Prescription</Link>
      </div>

      <div style={linkContainerStyle}>
        {isLoggedIn ? (
          <button onClick={handleLogout} style={buttonStyle}>Log Out</button>
        ) : (
          <>
            <Link to="/registration" style={authLinkStyle}>Register</Link>
            <Link to="/login" style={authLinkStyle}>Login</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
