require('dotenv').config()

const express=require('express')
const cors=require('cors')
const petRoute = require('./routes/petRoute')
require('./config/db')

const server=express()

server.use(cors())
server.use(express.json())
server.use(petRoute)

server.get('/',(req,res)=>{
      res.send("welcome to")
})

server.get('/b',(req,res)=>{
      res.send("welcome to b")
})
server.listen(4000,()=>{
    console.log("running");
    
})



