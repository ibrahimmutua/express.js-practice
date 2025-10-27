var express=require('express')
var router = express.Router();
var User = require("../models/user.js");
const {createUser}=require("../controllers/user.js")

// router.get('/',(req,res,next)=>{
//     req.headers['content-type']='application/json'
//     console.log('Middlewere received')
//     next()
// })


router.post('/',createUser)

router.get('/',(req,res)=>{
    res.send("Hello world its me")
})

router.get('/:id/:city',(req,res)=>{
    res.send("I "+req.params.id+ " live " +req.params.city)
})

router.use(/.*/, (req, res) => {
    res.send('Not found');
});



module.exports=router