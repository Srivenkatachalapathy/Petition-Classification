const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
app.use(express.json());

// Utility function to generate 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// POST route to send OTP
const send_otp =  async (req, res) => {
    // const { email } = req.body;
    const  mailID  = "msrivenkatachalapathy@gmail.com";
    const otp = generateOTP();
    console.log("mailing");
    // Setup nodemailer transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: "sri352943@gmail.com",
            pass: "toho cdgy pyfv vqkm",
        },
    });

    // Email content
    const mailOptions = {
        from: "sri352943@gmail.com",
        to: mailID,
        subject: 'Your OTP Code',
        text: `Your OTP is: ${otp}`,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: 'OTP sent successfully', otp }); 
    } catch (error) {
        console.error('Error sending OTP:', error);
        res.status(500).json({ error: 'Failed to send OTP' });
    }
}

module.exports = send_otp;
