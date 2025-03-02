const express=require('express');
const app=express();
const cors=require('cors');
const port=5000;
const appRoutes=require("./routes");

const corsOption={
    origin:'*',
    Credential:true
}



app.use(express.json);
app.use(cors(corsOption));
app.use('/',appRoutes);



app.listen(port,()=>{
    console.log("Backend is running in the port: "+ port);
})
