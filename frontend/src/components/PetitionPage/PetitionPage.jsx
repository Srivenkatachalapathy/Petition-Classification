import React, { useState } from 'react'; // Importing React and useState for managing form data
import { FileText, Upload } from 'lucide-react'; // Importing icons from lucide-react
import './PetitionPage.css'; // Importing your CSS file
import Header from '../Header/Header';
import axios from 'axios';

// Define the PetitionPage component
const PetitionPage = () => {
  // useState to store all form data in one object
  const [formData, setFormData] = useState({
    petitioners_name: 'HARISH', // Petitioner's name
    aadhar: '123456789012',           // Aadhar number
    emailid: 'harish@gmail.com',          // Email address
    phone: '9874561230',            // Phone number
    address: 'Karaikudi',          // Full address
    taluk: 'Karaikudi',            // Taluk
    city: 'Karaikudi',             // City
    district: 'Sivagangai',         // District
    pincode: '630205',          // Pincode
    file:''
  });
  const [isChecked,setChecked]=useState(false);
  // Function to handle text input changes
  const handleInputChange = (event) => {
    const inputName = event.target.name; // Get the input's name (e.g., "emailid")
    const inputValue = event.target.value; // Get the input's value
    // Update formData with new value, keeping other fields unchanged
    setFormData({ ...formData, [inputName]: inputValue });
  };

  // Function to handle file upload
  const handleFileChange = (event) => {
    const file = event.target.files[0]; // Get the first uploaded file
    if (file) {
      // Update formData with the selected file
      setFormData({ ...formData, file: file });
    }
  };

  // Function to handle checkbox change
  const handleCheckboxChange = (event) => {
    setChecked(!isChecked);
  };

  // Function to handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault(); 
    const formDataObj = new FormData();
    for (let key in formData) {
        formDataObj.append(key, formData[key]);
    }
    console.log("sri_Test");
    // try{
    //   axios.post("http://localhost:5000/backend/petition",{"name":"value"}).then((res)=>{
    //     console.log(res.data);
    //   })

    // }catch(error){
    //   console.log(error);
    // }

    try {
      console.log(formData);
        const response = await axios.post("http://localhost:5000/backend/petition/", formData, {

            headers: { "Content-Type": "multipart/form-data" }
            // headers: { "Content-Type": "application/json" }
        })
        .catch(err=> console.log(err));
        alert("Petition submitted successfully:\nPetition number:" + response.data.petition_number +"\nDepartment:" + response.data.Department );
        // +"\nPriority value:" + response.data.PriorityScore);
        // alert("Petition submitted successfully: " + response.data.Department);
        // alert("Petition submitted successfully: " + response.data.PriorityScore);
    } catch (error) {
        console.error("Error submitting petition:", error);
    }

    
  };

  // The UI (what users see)
  return (
   <>
   <Header/>
    <div className="petition-page">
      <div className="petition-container">
        <div className="petition-card">
          {/* Header with icon and title */}
          <div className="petition-header">
            <div className="petition-header-content">
              <FileText className="petition-icon" />
              <h1 className="petition-title">Petition Form</h1>
            </div>
          </div>

          {/* Form starts here */}
          <form onSubmit={handleSubmit} className="petition-form">
            <div className="petition-form-grid">
              {/* Petitioner's Name */}
              <div className="form-group">
                <label htmlFor="petitioners_name">Petitioner's Name*</label>
                <input
                  type="text"
                  name="petitioners_name"
                  id="petitioners_name"
                  required
                  className="form-input"
                  value={formData.petitioners_name}
                  onChange={handleInputChange}
                />
              </div>

              {/* Aadhar Number */}
              <div className="form-group">
                <label htmlFor="aadhar">Aadhar Number*</label>
                <input
                  type="text"
                  name="aadhar"
                  id="aadhar"
                  required
                  className="form-input"
                  value={formData.aadhar}
                  onChange={handleInputChange}
                />
              </div>

              {/* Email ID */}
              <div className="form-group">
                <label htmlFor="emailid">Email ID*</label>
                <input
                  type="email"
                  name="emailid"
                  id="emailid"
                  required
                  className="form-input"
                  value={formData.emailid}
                  onChange={handleInputChange}
                />
              </div>

              {/* Phone Number */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number*</label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  className="form-input"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              {/* Address */}
              <div className="form-group full-width">
                <label htmlFor="address">Address*</label>
                <textarea
                  name="address"
                  id="address"
                  rows={3}
                  required
                  className="form-textarea"
                  value={formData.address}
                  onChange={handleInputChange}
                />
              </div>

              {/* Taluk */}
              <div className="form-group">
                <label htmlFor="taluk">Taluk*</label>
                <input
                  type="text"
                  name="taluk"
                  id="taluk"
                  required
                  className="form-input"
                  value={formData.taluk}
                  onChange={handleInputChange}
                />
              </div>

              {/* City */}
              <div className="form-group">
                <label htmlFor="city">City*</label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  required
                  className="form-input"
                  value={formData.city}
                  onChange={handleInputChange}
                />
              </div>

              {/* District */}
              <div className="form-group">
                <label htmlFor="district">District*</label>
                <input
                  type="text"
                  name="district"
                  id="district"
                  required
                  className="form-input"
                  value={formData.district}
                  onChange={handleInputChange}
                />
              </div>

              {/* Pincode */}
              <div className="form-group">
                <label htmlFor="pincode">Pincode*</label>
                <input
                  type="text"
                  name="pincode"
                  id="pincode"
                  required
                  className="form-input"
                  value={formData.pincode}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* File Upload Section */}
            <div className="file-upload-container">
              <label className="file-upload-label">Supporting Documents*</label>
              <div className="file-upload-area">
                <div className="file-upload-content">
                  <Upload className="upload-icon" />
                  <div className="file-upload-text">
                    <label htmlFor="file-upload" className="file-upload-button">
                      <span>Upload a file</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        onChange={handleFileChange}
                      
                      />
                    </label>
                    <p className="file-upload-or">or drag and drop</p>
                  </div>
                  <p className="file-upload-info">PDF, PNG, JPG up to 10MB</p>
                  {formData.file && (
                    <p className="file-selected">Selected: {formData.file.name}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="terms-container">
              <div className="checkbox-container">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  className="checkbox-input"
                  checked={isChecked}
                  onChange={handleCheckboxChange}
                  required
                />
              </div>
              <div className="terms-text">
                <label htmlFor="terms" className="terms-label">
                  I confirm that all the information provided is accurate and complete
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="form-actions">
              <button
                type="submit"
                disabled={!isChecked}
                onClick={handleSubmit}
                className={`submit-button ${!isChecked ? 'disabled' : ''}`}
              >
                Submit Petition
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
   </>
  );
};

// Export the component so it can be used elsewhere
export default PetitionPage;