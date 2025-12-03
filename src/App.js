import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Checkin from './pages/Checkin';
import AdminDashboard from './pages/AdminDashboard';
import { ToastContainer } from 'react-toastify';
import { initialUsers } from './data/mockData';
import Navbar from './pages/Navbar';


export default function App() {
  const [users, setUsers] = useState(initialUsers);

  const handleCheckIn = (id) => {
    setUsers(prev => prev.map(user =>
       user.id === id ? { ...user, checkedIn: true } : user
      )
    );
  };

  const handleUndoCheckIn = (id) => {
    setUsers(prev =>prev.map(user =>
        user.id === id ? { ...user, checkedIn: false } : user
      )
    );
  };

  return (
    <div className="p-2 font-sans">
      <Navbar/>
      <Routes>

        <Route path="/" element={<Checkin users={users} onCheckIn={handleCheckIn} onUndoCheckIn={handleUndoCheckIn} />}/>
        <Route path="/check-in" element={<Checkin users={users} onCheckIn={handleCheckIn} onUndoCheckIn={handleUndoCheckIn} />}/>
        <Route path="/admin-dashboard" element={<AdminDashboard users={users} />} />
      </Routes>

      <ToastContainer />
    </div>
  );
}
