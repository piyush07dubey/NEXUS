const User=require("../models/user")
const validateUser=require("../utils/validator")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const register=async(req,res)=>{
    try {
   req.body.password=await bcrypt.hash(password,10);
        validate(req.body)
        const {firstname,lastname,email,password}=req.body;
       const user= await User.create(req.body) 
       const token=jwt.sign({_id:user._id,email:email},process.env.JWT_KEY,{expiresIn:60*60});
       res.cookie('token',token,{maxAge:60*60*1000});
       res.status(201).json({message:"User registered successfully",user})
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}
const login=async(req,res)=>{
    try {
       const {email,password}=req.body; 
       if (!email) {
        throw new Error("Invalid Credentials");
if(!password){
    throw new Error("invalid Credentials");
}
const user=await User.findOne({email});
match=bcrypt.compare(password,user.password);
if(!match){
    throw new Error("Invalid Credentials");
}
       const token=jwt.sign({_id:user._id,email:email},process.env.JWT_KEY,{expiresIn:60*60});
       res.cookie('token',token,{maxAge:60*60*1000});
       res.status(200).json({message:"User logged in successfully",user})
       }
    } 
    catch (error) {
        res.status(401).send("Error"+error);
    }
}
