import mongoose, { model } from "mongoose";

const messageSchema=new mongoose.Schema({

    SenderID:{type:mongoose.Schema.Types.ObjectId,require:true,ref:"user"},
    ReceiverID:{type:mongoose.Schema.Types.ObjectId,require:true,ref:"user"},

    text:{type:String,require:true,trim:true},
    isRead: {
  type: Boolean,
  default: false,

    },
  
},{timestamps:true})

messageSchema.index({SenderID:1,ReceiverID:1,createdAt:1})

const messageModel=mongoose.model("message",messageSchema)


export default messageModel