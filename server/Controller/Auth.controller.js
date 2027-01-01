import userModel from "../models/user.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

import "dotenv/config"

async function createUser(req,res) {

    const {username,email,password}=req.body
    const userExist= await userModel.findOne({

      $or:[ { email:email.trim().toLowerCase()},
       { username:username.trim().toLowerCase()}]
    })
    
    if(userExist)
    {
        return res.status(409).send({
            msg:"User already exists || acess denied"
        })
    }
    try{

        const hash= await bcrypt.hash(password,10)

        const newUser= await userModel.create({
            username,email,password:hash
        })
      
        
        const token=jwt.sign({
            id:newUser._id
        },"cecdfa16703148ecad11e731b59fc18a933573714e5bb50e2894d283e87828f206042445")
        
        const isProduction = process.env.NODE_ENV === "production";
       

        res.cookie("token",token,{
            httpOnly:true,
            secure:isProduction,
            sameSite:isProduction?"none":"lax",
            maxAge:7*24*60*60*1000

        })
        
       
        res.status(202).send({
            msg:"user created sucessfully",
             user:{
            username:newUser.username,
            email:newUser.email,
            id: newUser._id,
        }
        })
        
        
        
    }
    catch(err)
    {
 
      return res.status(500).send(
        {
            msg:err
        }
      )
    }

}
async function loginuser(req,res) {

    const {email ,password}=req.body



    const user= await userModel.findOne({
        email
    })
    if(!user){
        return res.status(401).send({
            msg:"unauthorized user || acess denied"
        }) 
    }



    const validatePassword= await bcrypt.compare(password,user.password)
    if(!validatePassword)
    {
        if(!validatePassword)
        {
            return res.status(401).send({
                msg:"username or password is wrong! please try again"
            })
        }
    }
    
    const token=jwt.sign({
        id:user._id
    },"cecdfa16703148ecad11e731b59fc18a933573714e5bb50e2894d283e87828f206042445")
    
       const isProduction = process.env.NODE_ENV === "production";

   res.cookie("token",token,{
            httpOnly:true,
            secure:isProduction,
            sameSite:isProduction?"none":"lax",
            maxAge:7*24*60*60*1000

        })
    res.status(200).send({
        msg:"login sucessfully",
        user:{
            username:user.username,
            email:user.email,
            avatar: user.avatar || '',
            id: user._id,
        }
    })
}

async function authMe(req,res,next) {
   
  
  
    const userid=req.user.userId
    
    try{

        const newuser=await userModel.findById(userid).select('-password')
       
        if(!newuser)
        {
           return  res.status(404).send({
                msg:"unauthorised user"
            })
        }
        res.status(200).send({
            user:{
                username:newuser.username,
                email:newuser.email,
                id:newuser._id,
                avatar:newuser.avatar || ''
            }
        })
    }
    catch(err)
    {
        
       next(err)

    }
    
}

async function logOut(req,res){
    const token=req.cookies.tokes
    const isProduction = process.env.NODE_ENV === "production";
   res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
    res.status(200).send({
        msg:"logout sucessfully"
    }) 
}
export default{ createUser,loginuser,authMe,logOut}