import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Navbar from './component/Navbar';
import About from './pages/About';
import Login from './component/Login';
import Registration from './component/Registration';
import { useState } from 'react';
import Appointments from './component/AppointmentBooking';
import Dashboard from './component/Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route path='/' element={isLoggedIn ? <Home /> : <Navigate to='/login' />} />
        <Route path='/about' element={<About />} />
        <Route path='/registration' element={<Registration />} />
        <Route path='/login' element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path='/appointment' element={isLoggedIn ? <Appointments /> : <Navigate to='/login' />} />
        <Route path='/dashboard' element={isLoggedIn ? <Dashboard /> : <Navigate to='/login' />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
