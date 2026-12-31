import e from "express";
import mongoose from "mongoose";

const userSchema=mongoose.Schema({
    
    username:{type:String,required:true,trim:true,unique:true,lowercase:true},
    email:{type:String,unique:true,required:true,lowercase:true},

    password:{type:String,minlen:[6, "Username must be at least 3 characters"]},
      avatar: {
  type: String,
  default: '',
},
    
})

const userModel=mongoose.model('user',userSchema)

export default userModel