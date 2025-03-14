// const conn = require("../config/db.js");
const pool = require("../config/db.js");
const fs = require('fs').promises; // Using promises for async renaming
const path = require('path');

const fetchLastId = async () => {
    const fet = `SELECT COUNT(petition_number) AS count FROM petition;`;

    try {
        // Use 'await' to get the result properly
        const [rows] = await pool.query(fet);
        const lastId = rows[0]['count'];
        console.log("Last ID:", lastId);

        // Format new petition number
        const year = new Date().getFullYear();
        const newPetitionNumber = `${year}PET${String(lastId + 1).padStart(3, "0")}`;

        return newPetitionNumber; // Return the value properly
    } catch (error) {
        console.error("Error in fetching last number:", error);
        return null; // Return null in case of error
    }
};

const validateBody=(body)=>{
    const requiredFields= {petitioners_name,
        emailid,   
        phone,          
        address,        
        taluk,         
        city,        
        district,      
        pincode,        
        file};
    for (const field of requiredFields) {
        if (!body[field]) { // Check if the field is empty or falsy
            throw new Error(`${field} is required`); // Throw an error if the field is empty
        }
    }
}
// const upload = multer({dest: "uploads/"})
const petition=async (req,res)=>{
    const newPetitionNumber=await fetchLastId();
    console.log("Body:", req.body);
    const {petitioners_name,
        emailid, 
        aadhar,  
        phone,          
        address,        
        taluk,         
        city,        
        district,      
        pincode,        
        // file
    } = req.body;
    const file = req.file;
    // validateBody(req.body);
    // const lastId=await fetchLastId();
    // const newPetitionNumber=await fetchLastId();
    const year = new Date().getFullYear();
    // const newPetitionNumber = `${year}PET${String(lastId).padStart(3, "0")}`;
    console.log(newPetitionNumber);
    console.log(file);

    // const newPetitionNumber = 30;
    try {
        // const newPetitionNumber = await fetchLastId(); // Ensure fetchLastId() is async

        if (!newPetitionNumber) {
            return res.status(500).json({ error: "Failed to generate petition number" });
        }
        const oldPath = path.join(__dirname,'uploads', req.file.filename);
        // const oldPath = path.join(__dirname, req.file.destination, req.file.filename);

        const fileExtension = path.extname(req.file.originalname);
        const newFilename = `${newPetitionNumber}${fileExtension}`;
        const newPath = path.join(__dirname, 'uploads', newFilename);
        console.log(oldPath);

        try {
            await fs.stat(oldPath); // Ensure the file exists
            await fs.rename(oldPath, newPath);
            console.log(`File renamed to ${newFilename}`);
        } catch (error) {
            console.error(`Error renaming file: ${error.message}`);
        }

        const sql = `
            INSERT INTO petition (
                petition_number, petitioners_name, aadhar, email, phone,
                address, taluk, city, district, pincode
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        `;

        // ✅ Use 'await' with pool.query()
        const [result] = await pool.query(sql, [
            newPetitionNumber, petitioners_name, aadhar, emailid, phone,
            address, taluk, city, district, pincode
        ]);

        res.status(201).json({ message: "Petition added successfully", petition_number: newPetitionNumber });

    } catch (error) {
        console.error("Error in inserting the data:", error);
        res.status(500).json({ error: "Error in inserting the data" });
    }
};


module.exports={petition};