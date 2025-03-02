import React, { useState } from "react";
import axios from "axios";
// const fs = require("fs");

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "" ,aadharno:""});

  // Handle file selection
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };
  const handleChange=()=>{
    setFormData(...formData);
  }
  // const userinput = document.getElementById("user");
  // const aadharno = document.getElementById("aadhar");
  // const emailID = document.getElementById("mail");

  // Handle file upload
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }
    // fs.readFile(file, "utf8", (err, data) => {
    //   if (err) {
    //       console.error("Error reading file:", err);
    //       return;
    //   }
    //   console.log("File Content:\n", data);
    // });
    const fileData = new FormData();
    fileData.append("file", file);

    const {cst,score}= await axios.post("http://localhost:5000/categorize-file/",
      fileData,{headers: { "Content-Type": "multipart/form-data" },}
    );
    // const user = userinput.value;
    // const aadhar = aadharno.value;
    // const email = emailID.value;
   
    // formData.append("user", user);
    // formData.append("aadhar", aadhar);
    // formData.append("email", email);
    axios.post("http://127.0.0.1:5000/user-registration",formData).then((res)=>{
      if(res.status=="success"){
        console.log("success");
        console.log(res.status.message);
      }
    });
    // try {
    //   const response = await axios.post("http://127.0.0.1:5000/categorize-file/", formData, {
    //     headers: { "Content-Type": "multipart/form-data" },
    //   });

    //   setResult(response.data);
    //   setError("");
    // } catch (err) {
    //   setError("Error uploading file. Please try again.");
    //   console.error(err);
    // }
  };

  return (
    <div>
    {!result && (
      <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Petitioner Name:</h2>
      <input type="field" value={formData.name} onChange={handleChange} name="user" id="user"/>
      <h2>Aadhar Number:</h2>
      <input type="number" value={formData.aadharno} onChange={handleChange} maxLength={12} name="aadhar" id="aadhar"/>
      <h2>Email ID:</h2>
      <input type="email"value={formData.email} onChange={handleChange} name="mail" id="mail"/>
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
