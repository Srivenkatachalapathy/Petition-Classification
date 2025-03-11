import React, { useState } from 'react'; // Import React and useState for state management
import { Lock, User } from 'lucide-react'; // Import icons from lucide-react
import './Login.css'; // Import CSS file for styling
import Header from '../Header/Header';

// Create a component called Login
const Login = () => {
  // Create a state to store form inputs
  const [formData, setFormData] = useState({
    officer_id: '',  // Officer ID input
    password: ''    // Password input
  });

  // States to track form status
  const [error, setError] = useState(null);      // Stores error messages
  const [isLoading, setIsLoading] = useState(false); // Shows loading state

  // Function to update form inputs when user types
  const handleInputChange = (event) => {
    const inputName = event.target.name;    // Get input name
    const inputValue = event.target.value;  // Get input value
    setFormData({
      ...formData,         // Keep existing data
      [inputName]: inputValue // Update changed field
    });
  };

  // Function to handle form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent page refresh
    
    // Get form values
    const { officer_id, password } = formData;
    
    // Check if both fields are filled
    if (!officer_id || !password) {
      setError('Please enter both Officer ID and Password');
      return;
    }
    
    setIsLoading(true);  // Show loading
    setError(null);     // Clear any previous errors
    
    // Fake delay to simulate login attempt
    setTimeout(() => {
      console.log('Login attempt with:', { officer_id, password });
      setIsLoading(false); // Hide loading
      // In a real app, you would redirect to dashboard here
    }, 1000); // Wait 1 second
  };

  // Everything inside return is what shows on the screen
  return (
   <>
   <Header/>
    <div className="login-page">
      <div className="login-container">
        <div className="login-logo-container">
          <div className="login-logo">
            <Lock className="login-logo-icon" />
          </div>
        </div>
        <h2 className="login-title">Officer Login</h2>
        <p className="login-subtitle">
          Enter your credentials to access the petition management system
        </p>

        <div className="login-card">
          <form className="login-form" onSubmit={handleSubmit}>
            {error && (
              <div className="login-error">
                <p className="login-error-text">{error}</p>
              </div>
            )}
            
            <div className="login-form-group">
              <label htmlFor="officer_id" className="login-label">
                Officer ID
              </label>
              <div className="login-input-container">
                <div className="login-input-icon">
                  <User className="login-icon" />
                </div>
                <input
                  id="officer_id"
                  name="officer_id"
                  type="text"
                  required
                  className="login-input"
                  placeholder="Enter your officer ID"
                  value={formData.officer_id}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="login-form-group">
              <label htmlFor="password" className="login-label">
                Password
              </label>
              <div className="login-input-container">
                <div className="login-input-icon">
                  <Lock className="login-icon" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="login-input"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="login-button-container">
              <button
                type="submit"
                disabled={isLoading}
                className={`login-button ${isLoading ? 'loading' : ''}`}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <div className="login-footer">
            <div className="login-divider">
              <div className="login-divider-line" />
              <div className="login-divider-text">
                <span>Petition Management System</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></>
  );
};

// Export the component so it can be used elsewhere
export default Login;