const express = require("express");
const cors = require("cors");
const pool = require("../config/db.js");
const app = express();
app.use(cors());
app.use(express.json());

const dashboard =  async (req, res) => {
    try {
        const officer_id  = req.body.officer_id; // If filtering by officer_id is needed
        // console.log("hi",officer_id);
        const sql = `SELECT a.petition_number AS id, p.petitioners_name AS petitioner, CASE  WHEN a.petition_status ='P' THEN 'pending' WHEN a.petition_status ='A' THEN 'approved' WHEN a.petition_status ='R' THEN 'rejected' END AS status, DATE_FORMAT(a.timestamp, '%Y-%m-%d') AS date FROM allotment a JOIN petition p ON a.petition_number = p.petition_number   ${officer_id ? "WHERE a.officer_id = ?" : ""} ORDER BY a.priority DESC, a.timestamp;`;

        const [rows] = await pool.query(sql, officer_id ? [officer_id] : []);
        res.json(rows);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ message: 'Database error' });
    }
}

const app_rej = (req, res) => {
    console.log(req.body);
    try {
        const {petition_id, app_rej, reason} = req.body;
        if(app_rej == 'approved'){
            console.log("approving");
            const sql = `UPDATE allotment SET petition_status='A', reason=? WHERE petition_number=? AND petition_status='P';`;
            const result =  pool.query(sql, [reason, petition_id]);
        }else if(app_rej == 'rejected'){
            console.log("rejecting");
            const sql = `UPDATE allotment SET petition_status='R', reason=? WHERE petition_number=? AND petition_status='P';`;
            const result =  pool.query(sql, [reason, petition_id]);
        }
        res.status(200).json({message: 'App_rej executed successfully'});
    }catch(err){

    }
}


module.exports = {dashboard, app_rej};