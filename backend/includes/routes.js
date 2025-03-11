const express=require('express');
const router=express.Router();

const {petition} = require("./petition.js");

// router.post('http://localhost:5000/backend/petition/',petition);
router.post('/petition/',petition);

module.exports= router;