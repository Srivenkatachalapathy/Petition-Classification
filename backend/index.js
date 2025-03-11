const express=require('express');
const app=express();
const cors=require('cors');

const port=5000;

const corsOption={
    origin:'*',
    Credential:true
}



const bodyParser = require('body-parser');
app.use(bodyParser.json);
app.use(cors(corsOption));
const appRoutes=require("./includes/routes");
app.use('/',appRoutes);



app.listen(port,()=>{
    console.log("Backend is running in the port: "+ port);
});
