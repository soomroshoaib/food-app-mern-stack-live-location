import User from "../models/user.model.js";
import bcrypt from 'bcryptjs'
import gentoken from "../utils/token.js";

export const signUp = async(req, res)=>{
    try {
        const {fullName, email, password, mobile, role} = req.body;
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message:"User already exist"})
        }
        if(password.length<6){
            return res.status(400).json({message:"password must be atlest 6 characters"})
        }
        if(mobile.length<10){
            return res.status(400).json({message:"mobile no must be atlest 10 digits"})
        }

        const hashPassword = await bcrypt.hash(password, 10);
        user= await User.create({
            fullName, 
            email,
            role,
            mobile,
            password:hashPassword
        })
        // call token 
        const token = await gentoken(user._id);
        res.cookie("token",token,{
            secure:false,
            sameSite:"strick",
            maxAge:7*24*60*60*1000,
            httpOnly:true
        })
        return res.status(201).json(user)
    } catch (error) {
        // console.log("error signup")
        return res.status(500).json(`sign up error ${error}`)
    }

}

export const signIn = async(req, res)=>{
    try {
        const { email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"User does not exist"})
        }
      
    //   passwordmatch condition
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message : "incorrect Password "})
        }
        // call token 
        const token = await gentoken(user._id);
        res.cookie("token",token,{
            secure:false,
            sameSite:"strick",
            maxAge:7*24*60*60*1000,
            httpOnly:true
        })
        return res.status(200).json(user)
    } catch (error) {
        // console.log("error signup")
        return res.status(500).json(`sign in error ${error}`)
    }

}

export const Logout = async (req,res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({message: "Logout successfully "})
    } catch (error) {
        return res.status(500).json(`SignOut  error ${error}`)
    }
}