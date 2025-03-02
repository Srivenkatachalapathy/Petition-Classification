const db=require("../config/db");
const userRegistration=(req,res)=>{
    const{name,email,aadharno}=req.body;
    if(!name || !email ||!aadharno){
        return res.status(400).json({message:"Please fill all fields"});
    }
    const sql=`INSERT INTO user_reg (aadhar,user_name, email) VALUES (%s,%s,%s)", (aadhar,user,email)`;
    db.query(sql, [name, email,aadharno], (err, result) => {
        if (err) {
            console.error("Error inserting data:", err);
            return res.status(500).json({ message: "Database error" });
        }
        res.status(201).json({ message: "Data inserted successfully", id: result.insertId });
    });
}
module.exports={userRegistration};