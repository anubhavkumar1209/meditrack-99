import { useEffect, useState } from "react";

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const allAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
    const userAppointments = allAppointments.filter(
      (appointment) => appointment.email === user.email
    );
    setAppointments(userAppointments);
  }, []);

  // Inline styles
  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#F3F4F6",
    padding: "2rem",
    fontFamily: "Arial, sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#FFFFFF",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "800px",
    margin: "0 auto",
  };

  const titleStyle = {
    fontSize: "1.75rem",
    fontWeight: "bold",
    color: "#1D4ED8",
    marginBottom: "1.5rem",
    textAlign: "center",
  };

  const listItemStyle = {
    backgroundColor: "#EFF6FF",
    padding: "1rem",
    borderRadius: "8px",
    marginBottom: "1rem",
    color: "#1E3A8A",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  };

  const noAppointmentsStyle = {
    textAlign: "center",
    color: "#6B7280",
    fontStyle: "italic",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Hello, {user.name}! Here's your Dashboard</h2>

        {appointments.length > 0 ? (
          <ul>
            {appointments.map((appointment, index) => (
              <li key={index} style={listItemStyle}>
                <strong>Doctor:</strong> {appointment.doctorName} <br />
                <strong>Date:</strong> {appointment.date} <br />
                <strong>Time:</strong> {appointment.time}
              </li>
            ))}
          </ul>
        ) : (
          <p style={noAppointmentsStyle}>You have no appointments scheduled.</p>
        )}
      </div>
    </div>
  );
}
