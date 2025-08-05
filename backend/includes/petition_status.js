const express = require("express");
const cors = require("cors");
const pool = require("../config/db.js");
const app = express();
app.use(cors());
app.use(express.json());

const pet_stat =  async (req, res) => {
    try{

        const petition_number = req.body.petition_number;
        
        const sql = `SELECT p.petitioners_name, p.aadhar, p.email, a.petition_status, a.reason, a.timestamp as officer_time, p.timestamp as upload_time FROM PETITION p LEFT JOIN ALLOTMENT a ON p.petition_number=a.petition_number WHERE a.petition_number=?;`;
        const [rows] = await pool.query(sql, petition_number);
        res.json(rows);
    } catch (err){
        console.error("database error:", err);
        res.status(500).json({message: "Database errrrr"});
    }

}

module.exports = pet_stat;
