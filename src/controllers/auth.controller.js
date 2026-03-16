import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

export async function registerController(req,res) {
    const {username,email,password}=req.body

    const isUserAlreadyExist=await userModel.findOne({
        $or:[
            {username},
            {email},
        ]
    })

    if(isUserAlreadyExist){
        return res.status(409).json({
            message:"Invalid Credential.",
            success:false
        })
    }
    const hash=await bcrypt.hash("password",10)

    const user=await userModel.create({
        username,email,password:hash
    })

    const token=jwt.sign({
        user:user._id
    },process.env.JWT_SECRET,{expiresIn:"2d"})
    res.cookie("token",token)

    res.status(201).json({
        message:"user registered successfully.",
        success:true,
        user:{
            username:user.username,
            email:user.email,
            id:user._id,
        }
    })
}

