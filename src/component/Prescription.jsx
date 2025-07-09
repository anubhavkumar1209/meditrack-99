import React, { useEffect, useState } from "react";

function Prescription() {
    const [user, setUser] = useState(null);
    const [prescriptions, setPrescriptions] = useState([]);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const storedPrescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];

        if (storedUser) {
            setUser(storedUser);
            const userPrescriptions = storedPrescriptions.filter(p => p.email === storedUser.email);
            setPrescriptions(userPrescriptions);
        }
    }, []);

    if (!user) {
        return <p>Please login to view prescriptions.</p>;
    }

    return (
        <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial" }}>
            <h2>Prescriptions for {user.name}</h2>
            {prescriptions.length === 0 ? (
                <p>No prescriptions found.</p>
            ) : (
                <ul>
                    {prescriptions.map((p, index) => (
                        <li key={index} style={{ background: "#f0f0f0", marginBottom: "10px", padding: "10px", borderRadius: "6px" }}>
                            <strong>Doctor:</strong> {p.doctor}<br />
                            <strong>Date:</strong> {p.date}<br />
                            <strong>Prescription:</strong> {p.text}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Prescription;
