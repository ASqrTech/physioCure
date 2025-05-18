import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Helmet } from "react-helmet";
import { AuthProvider } from './context/AuthContext';

// Screens
import Landing from "./screens/Landing.jsx";
import Login from "./components/Sections/Login.jsx";
import Register from "./components/Sections/Register.jsx";
import ConsultationBooking from "./components/Sections/ConsultationBooking.jsx";
import MyAppointments from "./components/Sections/myAppointments.jsx"; // Correct
import MyProfile from "./components/Sections/MyProfile.jsx";
import PhysioDashboard from "./components/Sections/Physio/PhysioDashboard";
import PhysioAppointments from "./components/Sections/Physio/PhysioAppointments.jsx";
import MyPatients from "./components/Sections/Physio/myPatients.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/book-appointment" element={<ConsultationBooking />} />
          <Route path="/appointments" element={<MyAppointments/>} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/physio/dashboard" element={<PhysioDashboard />} />
          <Route path="/physio/appointments" element={<PhysioAppointments/>} />
          <Route path="/physio/patients" element={<MyPatients/>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
