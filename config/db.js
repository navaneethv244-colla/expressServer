const mongoose=require('mongoose')

const connectString=process.env.connectionString

mongoose.connect(connectString).then
(()=>{
    console.log("mongodb connection established");
    
}).catch(err=>{
    console.log("mongodb error",err);
})