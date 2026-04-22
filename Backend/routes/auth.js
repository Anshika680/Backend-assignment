const jwt=require('jsonwebtoken');
const bcrypt=require('bcryptjs');
const User=require('../models/Usermodel.js');
const express=require('express');
const router=express.Router();


router.post('/register', async(req , res)=>{
    try{
        const {name,email,password}=req.body;

        const existingUser=await User.findOne({
            email
        })
        if (existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        await User.create({
            name,
            email,
            password:await bcrypt.hash(password,10)
        })
        res.status(201).json({message:"User registered successfully"});
    }catch(error){
        res.status(500).json({message:"Internal server error"});
    }
})


router.post('/login', async(req,res)=>{
    const {email,password}=req.body;
    try{
        const user=await User.findOne({email});
        if (!user){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if (!isPasswordValid){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const token=jwt.sign({id:user._id, role:user.role},process.env.JWT_SECRET,{expiresIn:'1h'});
        res.json({token});
    }catch(error){
        res.status(500).json({message:"Internal server error"});
    }
})
module.exports=router;



