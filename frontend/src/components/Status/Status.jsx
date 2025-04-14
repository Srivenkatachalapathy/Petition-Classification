import React, { useState } from 'react'; // Import React and useState for managing state
import { useNavigate } from 'react-router-dom';
import { Search, Mail, Shield } from 'lucide-react'; // Import icons from lucide-react
import './Status.css'; // Import CSS file for styling
import Header from '../Header/Header';
import axios from 'axios';

// Create a component called Status
const Status = () => {
    const navigate = useNavigate();
  
  // Create a state to store form inputs
  const [formData, setFormData] = useState({
    petition_number: '2025PET003', // Petition number input
    aadhar: '123456789012',         // Aadhar number input
    emailid: 'msrivenkatachalapathy@gmail.com',       // Email input
    otp: ''           // OTP input
  });

  // States to track form progress
  const [otpSent, setOtpSent] = useState(false);           // Tracks if OTP was sent
  const [verifying, setVerifying] = useState(false); // Shows loading state
  const [error, setError] = useState(null);    // Stores error messages
  const [step, setStep] = useState('details'); // Switches between details and otp forms

  // Function to update form inputs when user types
  const handleInputChange = (event) => {
    const inputName = event.target.name;    // Get input name
    const inputValue = event.target.value;  // Get input value
    setFormData({
      ...formData,         // Keep existing data
      [inputName]: inputValue // Update changed field
    });
  };

  const handleSendOTP = async (event) => {
    // event.preventDefault(); // Prevent page refresh
  
    // Get form values
    const { petition_number, aadhar, emailid } = formData;
  
    // Check if all fields are filled
    if (!petition_number || !aadhar || !emailid) {
      setError('Please fill all required fields');
      return;
    }
  
    setVerifying(true);  // Show loading
    setError(null);      // Clear any previous errors
  
    try {
      const response = await axios.post('http://localhost:5000/backend/send-otp', {mailID: emailid })
  
      // const data = await response.json();
  
      if (response.status==200) {
        console.log('OTP sent successfully:', response.otp); // remove in production
        setOtpSent(true);
        setStep('otp');
      } else {
        throw new Error(response.error || 'Failed to send OTP');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to send OTP. Please try again.');
    } finally {
      setVerifying(false); // Hide loading
    }
  };
  

  // Function to verify OTP
  const handleVerifyOTP = (event) => {
    event.preventDefault(); // Prevent page refresh
    
    const { otp } = formData;
    
    // Check if OTP is valid
    if (!otp || otp.length < 6) {
      setError('Please enter a valid OTP');
      return;
    }
    
    setVerifying(true); // Show loading
    setError(null);    // Clear errors
    
    navigate('/petition-status',{ state: {petition_number: formData.petition_number, aadhar: formData.aadhar, emailid: formData.emailid}});
    // , { state: { user: data.user } });
  };

  // Everything inside return is what shows on the screen
  return (
   <>
   <Header/>
    <div className="status-page">
      <div className="status-container">
        <div className="status-logo-container">
          <div className="status-logo">
            <Search className="status-logo-icon" />
          </div>
        </div>
        <h2 className="status-title">Check Petition Status</h2>
        <p className="status-subtitle">
          Enter your details to check the current status of your petition
        </p>

        <div className="status-card">
          {error && (
            <div className="status-error">
              <p className="status-error-text">{error}</p>
            </div>
          )}
          
          {step === 'details' ? (
            <form className="status-form" onSubmit={handleSendOTP}>
              <div className="status-form-group">
                <label htmlFor="petition_number" className="status-label">
                  Petition Number
                </label>
                <input
                  id="petition_number"
                  name="petition_number"
                  type="text"
                  required
                  className="status-input"
                  value={formData.petition_number}
                  onChange={handleInputChange}
                />
              </div>

              <div className="status-form-group">
                <label htmlFor="aadhar" className="status-label">
                  Aadhar Number
                </label>
                <input
                  id="aadhar"
                  name="aadhar"
                  type="text"
                  required
                  className="status-input"
                  value={formData.aadhar}
                  onChange={handleInputChange}
                />
              </div>

              <div className="status-form-group">
                <label htmlFor="emailid" className="status-label">
                  Email ID
                </label>
                <div className="status-input-container">
                  <div className="status-input-icon">
                    <Mail className="status-icon" />
                  </div>
                  <input
                    id="emailid"
                    name="emailid"
                    type="email"
                    required
                    className="status-input-with-icon"
                    placeholder="you@example.com"
                    value={formData.emailid}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="status-button-container">
                <button
                  type="submit"
                  disabled={verifying}
                  className={`status-button ${verifying ? 'loading' : ''}`}
                  onClick={() => handleSendOTP()}
                >
                  {verifying ? 'Sending OTP...' : 'Send OTP'}
                </button>
              </div>
            </form>
          ) : (
            <form className="status-form" onSubmit={handleVerifyOTP}>
              <div className="status-form-group">
                <label htmlFor="otp" className="status-label">
                  Enter OTP sent to {formData.emailid}
                </label>
                <div className="status-input-container">
                  <div className="status-input-icon">
                    <Shield className="status-icon" />
                  </div>
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    className="status-input-with-icon"
                    placeholder="Enter 6-digit OTP"
                    value={formData.otp}
                    onChange={handleInputChange}
                  />
                </div>
                <p className="status-help-text">
                  We've sent a one-time password to your email address
                </p>
              </div>

              <div className="status-actions">
                <button
                  type="button"
                  className="status-text-button"
                  onClick={() => setStep('details')}
                >
                  Back to details
                </button>
                
                <button
                  type="button"
                  className="status-text-button"
                  onClick={() => {
                    setVerifying(true);
                    setTimeout(() => {
                      setVerifying(false);
                    }, 1000);
                  }}
                >
                  Resend OTP
                </button>
              </div>

              <div className="status-button-container">
                <button
                  type="submit"
                  disabled={verifying}
                  className={`status-button ${verifying ? 'loading' : ''}`}
                >
                  {verifying ? 'Verifying...' : 'Verify OTP & Check Status'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
   </>
  );
};

// Export the component so it can be used elsewhere
export default Status;