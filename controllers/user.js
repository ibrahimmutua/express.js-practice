var User = require("../models/user.js");
var createUser=async(req,res)=>{
    var newUser=new User(req.body)
    try{
        var savedUser=await newUser.save()
        res.status(201).json(savedUser)
    }
    catch(err){
        res.json({error:err})
    }
}
module.exports={createUser}