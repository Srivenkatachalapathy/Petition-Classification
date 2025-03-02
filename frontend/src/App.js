// import logo from './logo.svg';
// import './App.css';
import React from "react";
import FileUpload from "./components/fileupload.jsx";
import Head from "./components/header.jsx";

function App() {
  return (
    <div className="App">
      {/* <h1>Text Categorization System</h1> */}
      <Head/>
      <FileUpload />
    </div>
  );
}

export default App;
