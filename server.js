var express=require('express')
var mongoose=require('mongoose')

var app=express()
app.use(express.json())
require('dotenv').config()
var user=require('./routes/user.js')

app.use('/user',user)

const PORT = process.env.PORT || 3000;


var connectDB=async()=>{
    try{
       mongoose.connect(process.env.DB_CONNECTION)
       console.log("connected to mongoDB")
    }
    catch(err){
        console.error(err.message)
        process.exit(1)
    }
  
}
app.listen(PORT,()=>{
    connectDB()
    console.log("successfully running on port " +PORT)
})
