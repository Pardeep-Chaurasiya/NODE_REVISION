import {signinSchema, signupSchema} from "../middelwares/validator.js" 
import User from "../models/userModel.js";
import { doHash, verifyHash } from "../utils/hashing.js";
import jwt from "jsonwebtoken";

export const signup = async (req,res)=>{
   const {email,password} = req.body;
   try {
    const {error,value} = signupSchema.validate({email,password})

    if(error){
        return res.status(401).json({success:false,message:error.details[0].message})
    }

    const existingUser = await User.findOne({email})

    if(existingUser)
        return res.status(409).json({success:false,message:"User already exists!"})

    const hashedPassword = await doHash(password,10)

    const newUser = new User({
        email,
        password:hashedPassword
    })

    const result = await newUser.save()
    result.password=undefined

    res.status(201).json({success:true, message:"User Created",result})
   } catch (error) {
    console.log(error)
   }
}

export const signin = async (req,res)=>{
   const {email,password} = req.body;
   try {
    const {error,value} = signinSchema.validate({email,password})

    if(error){
        return res.status(401).json({success:false,message:error.details[0].message})
    }

    const existingUser = await User.findOne({email})

    if(!existingUser)
        return res.status(404).json({success:false,message:"User not exists!"})

    const comparePassword =await verifyHash(password,existingUser.password)

    if(!comparePassword)
        return res.status(404).json({success:false,message:"Invalid Credentails"})

    const token = jwt.sign({
        userId : existingUser._id,
        email: existingUser.email,
        verified : existingUser.verified
    }, process.env.TOKEN_SECRET,{expiresIn:'8h'})

    res.cookie('Authorization','Bearer'+ token,{expires:new Date(Date.now()+8*3600000),
        httpOnly:process.env.NODE_ENV==='production', secure:process.env.NODE_ENV==='production'})
        .json({success:true, message:"Login Successful",token})
   } catch (error) {
    console.log(error)
   }
}

export const signout = async (req,res)=>{
    return res.clearCookie('Authorization')
    .status(200)
    .json({success:true,message:"Logout Successfully"})
}