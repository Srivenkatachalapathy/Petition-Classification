const express=require('express');
const router=express.Router();
const multer = require("multer");


const upload = multer({dest: "includes/uploads/"})
const {petition} = require("./petition.js");
const {dashboard , app_rej} = require("./dashboard.js");
const login = require("./login.js");
const send_otp = require("./status.js");

// router.post('http://localhost:5000/backend/petition/',petition);
router.post('/petition/', upload.single("file"),petition);
router.post('/login',login);
router.post('/dashboard', dashboard);
router.post('/app_rej', app_rej);
router.post('/send-otp', send_otp);


module.exports= router;