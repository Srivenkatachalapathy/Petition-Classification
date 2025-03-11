import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import './Header.css';
import PetitionPage from '../PetitionPage/PetitionPage';
import Login from '../Login/Login';
import Status from '../Status/Status';
import Dashboard from '../Dashboard/Dashboard';

function Header() {
  return (
    <div>
      <nav className="app-nav">
        <div className="app-nav-container">
          <div className="app-nav-content">
            <div className="app-logo">
              <FileText className="app-logo-icon" />
              <span className="app-logo-text">Petition Management System</span>
            </div>
            <div className="app-nav-links">
              <Link to="/" className="app-nav-link">Home</Link>
              <Link to="/status" className="app-nav-link">Check Status</Link>
              <Link to="/login" className="app-nav-button">Login</Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;