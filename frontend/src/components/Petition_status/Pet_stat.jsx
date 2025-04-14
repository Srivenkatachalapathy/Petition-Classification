import React, { useState, useEffect } from "react";
import { FileText } from 'lucide-react';
import { useLocation } from "react-router-dom";
import Header from "../Header/Header";
import axios from 'axios';

const Petition_status = () => {
  const location = useLocation();
  const petition_number = location.state.petition_number;
  const aadhar = location.state.aadhar;
  const email = location.state.emailid;

  const [steps, setSteps] = useState([
    { title: 'Petition Uploaded', time: '', status: 'done' },
    { title: 'Petition Received by Officer', time: '', status: 'done' },
    { title: 'Under Scrutiny', time: '', status: '' },
    { title: 'Approved/Rejected', time: '', status: '' },
    // { title: 'Rejected', time: '', status: '' },
  ]);
  const [petitioner_name,setPetitioner_name] = useState('');
  const [petitionStatusReady, setPetitionStatusReady] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const fetchData = async () => {
    try {
      const response = await axios.post("http://localhost:5000/backend/petition_status", {
        petition_number: petition_number,
        aadhar: aadhar,
        email: email
      });
      console.log(response.data[0]);
      const petitionStatus = response.data[0].petition_status;
      const upload_time = response.data[0].upload_time;
      const officer_time = response.data[0].officer_time;
      setPetitioner_name(response.data[0].petitioners_name);
      // petitioner_name = response.data[0].petitioners_name;
      
      const updatedSteps = [...steps]; // Clone steps

      updatedSteps[0].time = formatDate(upload_time);
      updatedSteps[1].time = formatDate(officer_time);

      if (petitionStatus === 'P') {
        updatedSteps[2].status = 'active'; // Under Scrutiny
        updatedSteps[2].time = 'Now';
      } else if (petitionStatus === 'A') {
        updatedSteps[2].time = '';
        updatedSteps[2].status = 'done';
        updatedSteps[3].status = 'active';
        updatedSteps[3].title = 'Approved';
        updatedSteps[3].time = 'Your petition will be resolved soon';
      } else if (petitionStatus === 'R') {
        updatedSteps[2].time = '';
        updatedSteps[2].status = 'done';
        updatedSteps[3].status = 'active';
        updatedSteps[3].title = 'Rejected';
        updatedSteps[3].time = response.data[0].reason;
      }

      setSteps(updatedSteps); // Update state to trigger re-render
      setPetitionStatusReady(true); // Mark as ready
     

    } catch (err) {
      console.error("❌ Error fetching data:", err);
    }
  };

  return (
    <>
      <Header />
      <div className="petition-page">
        <div className="petition-container">
          <div className="petition-card">

            {/* Header with icon and title */}
            <div className="petition-header">
              <div className="petition-header-content">
                <FileText className="petition-icon" />
                <h1 className="petition-title">Petition Status</h1>
              </div>
            </div>

            {/* Form */}
            <form className="petition-form">
              <div className="petition-form-grid">
                <div className="form-group">
                  <label>Petitioner's Name</label>
                  <input type="text" value={petitioner_name} readOnly className="form-input" />
                </div>
                <div className="form-group">
                  <label>Aadhar Number</label>
                  <input type="text" value={aadhar} readOnly className="form-input" />
                </div>
                <div className="form-group">
                  <label>Email ID</label>
                  <input type="email" value={email} readOnly className="form-input" />
                </div>
                <div className="form-group">
                  <label>Petition Number</label>
                  <input type="text" value={petition_number} readOnly className="form-input" />
                </div>
              </div>
            </form>

            {/* Only render status tracker when petitionStatus is ready */}
            {petitionStatusReady && (
              <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px' }}>
                {steps.map((step, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'flex-start', position: 'relative' }}>
                    {/* Dot */}
                    <div style={{
                      height: 15,
                      width: 15,
                      borderRadius: '50%',
                      backgroundColor:
                        step.status === 'done' ? 'green' :
                        step.status === 'active' ? 'dodgerblue' :
                        'gray',
                      marginRight: 20,
                      marginTop: 5,
                      position: 'relative',
                      zIndex: 1
                    }}></div>

                    {/* Line */}
                    {index < steps.length - 1 && (
                      <div style={{
                        position: 'absolute',
                        top: 25,
                        left: 7,
                        height: '100%',
                        width: 2,
                        backgroundColor: '#ccc',
                        zIndex: 0
                      }}></div>
                    )}

                    {/* Content */}
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{step.title}</div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>{step.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default Petition_status;
