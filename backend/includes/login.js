const express = require("express");
const cors = require("cors");
const pool = require("../config/db.js");
const { off } = require("process");
// require('dotenv').config();

const app = express();
// const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Login route
const login = async (req, res) => {
  const { officer_id, password } = req.body;
  console.log(officer_id, password);
//   if (!officer_id || !password) {
//     return res
//       .status(400)
//       .json({ message: "Officer ID and password are required" });
//   }

  const sql = `SELECT * FROM login WHERE officer_id =? AND password =?;`;
  try {
    const [rows] = await pool.query(sql, [officer_id, password]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid officer ID or password' });
    }

    const user = {
      officer_id: rows[0].officer_id,
      email: rows[0].email
    };

    return res.status(200).json({ message: 'Login successful', user });
  } catch (err) {
    console.error('❌ Error during query:', err);
    return res.status(500).json({ message: 'Database error' });
  }

};

module.exports = login;
