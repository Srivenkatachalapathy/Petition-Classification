import React, { useState } from "react";
import axios from "axios";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Handle file selection
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const userinput = document.getElementById("user");
  const aadharno = document.getElementById("aadhar");
  const emailID = document.getElementById("mail");

  // Handle file upload
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }
    const user = userinput.value;
    const aadhar = aadharno.value;
    const email = emailID.value;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("user", user);
    formData.append("aadhar", aadhar);
    formData.append("email", email);

    try {
      const response = await axios.post("http://127.0.0.1:5000/categorize-file/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(response.data);
      setError("");
    } catch (err) {
      setError("Error uploading file. Please try again.");
      console.error(err);
    }
  };

  return (
    <div>
    {!result && (
      <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Petitioner Name:</h2>
      <input type="field" name="user" id="user"/>
      <h2>Aadhar Number:</h2>
      <input type="number" maxLength={12} name="aadhar" id="aadhar"/>
      <h2>Email ID:</h2>
      <input type="email" name="mail" id="mail"/>
      <h2>Upload your Petition in .txt format</h2>
      <input type="file" name="p_file" id="p_file" accept=".txt" onChange={handleFileChange} /><br/><br/>
      <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
        Upload
      </button>
      </div>
    )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ textAlign: "center", padding: "20px" ,marginTop: "20px" }}>
          <h3>Petition Number: {result.petition_number}</h3>
          <h3>Petitioner Name: {result.user}</h3>
          <h3>Category: {result.category}</h3>
          {/* <ul> */}
            {Object.entries(result.scores).map(([subject, score]) => (
              <p key={subject}>
                {subject}: {score}
              </p>
            ))}
          {/* </ul> */}
        </div>
      )}
  </div>
  );
  

};

export default FileUpload;
