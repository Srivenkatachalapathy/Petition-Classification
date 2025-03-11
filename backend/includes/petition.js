const conn = require("../config/db.js");

const fetchLastId= async() => {
    const fet = `SELECT COUNT(petition_number) AS count FROM petition;`;

    try {
        conn.query(fet, (err, result) => {
            if (err) {
                console.log(err);
                return -1;
            }
            const lastId = result[0]['count'];
            console.log(lastId);
            // return lastId+1;
            const year = new Date().getFullYear();
            const newPetitionNumber = `${year}PET${String(lastId+1).padStart(3, "0")}`;
            return newPetitionNumber;
            });
    } catch (error) {
        console.log("error in fetching last number: "+error);
    }
}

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

const petition=async (req,res)=>{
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
        file} = req.body;
    // validateBody(req.body);
    // const lastId=await fetchLastId();
    const newPetitionNumber=await fetchLastId();
    // const year = new Date().getFullYear();
    // const newPetitionNumber = `${year}PET${String(lastId).padStart(3, "0")}`;
    console.log(newPetitionNumber);
    // const newPetitionNumber = 30;
    if(newPetitionNumber){
    try {
        const sql =`INSERT INTO petition(petition_number,petitioners_name,aadhar,email,phone,address,taluk,city,district,pincode) VALUES (?,?,?,?,?,?,?,?,?,?);`;
        const [result] = conn.query(sql, [newPetitionNumber, petitioners_name, aadhar, emailid, phone, address, taluk, city, district, pincode]);
    
        res.status(201).json({ message: "Petition added successfully", petition_number: newPetitionNumber });
    } catch (error) {
        console.log("Error in inserting the data: "+error);
        res.status(500).json({ error: "Error in inserting the data" });
    }
}
}

module.exports={petition};