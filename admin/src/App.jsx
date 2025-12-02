import React from 'react';
import {  Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Admin from './Pages/Admin/Admin';
import Login from './Components/Login/Login'; // import the Login component
import ProtectedRoute from './Components/Protected/Protected';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Login />} />
      </Routes>
    </div>
  );
};

export default App;

