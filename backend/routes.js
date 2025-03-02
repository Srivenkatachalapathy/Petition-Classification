const express=require('express');
const router=express.Router();

const {userRegistration} = require("./includes/user_registration.js");


router.post('http://localhost:5000/user-registration/',userRegistration);

module.exports= router;