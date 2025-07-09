import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Registration() {

  let navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

  };

  const handleSubmit = e => {
    e.preventDefault();
    let userList = JSON.parse(localStorage.getItem('users')) || [];
    let existingUser = userList.find(user => user.email === formData.email);
    if(existingUser){
      alert("User is already registered with this email ID");
    }
    let updatedList = [...userList, formData];
    localStorage.setItem('users',JSON.stringify(updatedList));

    alert('Form submitted:', formData);
    // Add your form submission logic here
    navigate('/login');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label><br />
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </div>
      <div>
        <label>Email:</label><br />
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
      </div>
      <div>
        <label>Password:</label><br />
        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
      </div>
      <button style = {{marginTop:"10px"}} type="submit">Register</button>
    </form>
  );
}

export default Registration;
