const express=require('express');
const app=express();
const cors=require('cors');
const path = require('path');
const port=5000;

const corsOption={
    origin:'*',
    Credential:true
}



const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors(corsOption));


const appRoutes=require("./includes/routes.js");
app.use('/backend',appRoutes);
// app.use((req,res, next)=>{
//     console.log(`Incoming request: ${req.method} ${req.url}`);
//     next();
// })

app.use('/uploads', express.static(path.join(__dirname,'includes', 'uploads')));

app.listen(port,()=>{
    console.log("Backend is running in the port: "+ port);
});
