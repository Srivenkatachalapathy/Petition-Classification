const express=require('express');
const router=express.Router();
const multer = require("multer");

const upload = multer({dest: "includes/uploads/"})
const {petition} = require("./petition.js");

// router.post('http://localhost:5000/backend/petition/',petition);
router.post('/petition/', upload.single("file"),petition);

module.exports= router;