const express=require("express")
const app =express()
const cors=require("cors")

app.use(cors())
app.use(express.json())
const path = require('path');
// Serve images from uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const routes=require('./route/route')
app.use('/',routes)

const mongoose=require("mongoose")
mongoose.connect("mongodb://localhost:27017/ChatApp")
.then(console.log("connected to mongodb"))
.catch(err=>console.log(err))


const PORT=8000
app.listen(PORT,()=>
{
    console.log(`running on local port ${PORT}`)
})