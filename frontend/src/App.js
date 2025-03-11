import React from "react";
import { Routes, Route,Link } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import PetitionPage from './components/PetitionPage/PetitionPage';
import Login from './components/Login/Login';
import Status from './components/Status/Status';
import Dashboard from './components/Dashboard/Dashboard';

function App() {
  return (
    <div className="App">
      <Routes>
          <Route path="/" element={<PetitionPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/status" element={<Status />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    </div>
  );
}

export default App;
