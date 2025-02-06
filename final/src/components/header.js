import React, { useState } from "react";
import axios from "axios";

const Head = () => {
  const [error, setError] = useState("");

  return (
    <div style={{ textAlign: "center", padding: "20px" , backgroundColor: "lightblue"}}>
        <h1>PETITION PROCESSING PORTAL</h1>
    </div>
  )
};

export default Head;
