import express from "express"
import http from "http"
import { Server } from "socket.io"
import cors from "cors"
import SocketAuth from "./middleware/socket.middleware.js"
import cookieParser from "cookie-parser"
import connectDb from "./config/db.js"
import authRoute from "./routes/auth.route.js"
import userRoute from './routes/user.route.js'
import messageRoute from './routes/message.route.js'
import messageModel from "./models/message.model.js"
import { errorHandler } from "./middleware/error.middleware.js"
import "dotenv/config"



connectDb()
const app=express()
app.use(cors({ origin: process.env.CLIENT_URL,credentials:true,}
))
app.use(express.json())

app.use(cookieParser())
logco
app.set('trust proxy', 1)
const PORT = process.env.PORT || 5000



app.get("/api/gethealth",(req,res)=>{
    res.send({
        msg:"all ok "
    })
})
app.use("/api/auth", authRoute.router);
app.use("/api/", userRoute);
app.use("/api/", messageRoute);



app.use((req, res) => {
  res.status(404).json({
    success: " not sucess hai  bhai" ,
    message: `Route ${req.originalUrl} not found hai bhai`,
  })
})


app.use(errorHandler)

const server=http.createServer(app)

const io =new Server(server,{
    cors:{
       origin: process.env.CLIENT_URL,
        credentials: true,
    }
})

let online_user=0;
const onlineusers=new Map()
io.use(SocketAuth)

io.on("connection",(socket)=>{
   
    const userid=socket.userId

   
    socket.join(userid)

    if(!onlineusers.has(userid))
    {
        onlineusers.set(userid,new Set())
    }
    onlineusers.get(userid).add(socket.id)
    const userarray=Array.from(onlineusers.keys())
   
    io.emit("online_users",userarray)
    // one to one private chat

    socket.on("send_message",async({receiverId,text})=>{
        try{
            if(!receiverId || !text?.trim())
            {
                return
            }

            const newmessage= await messageModel.create({
                SenderID:userid,
                ReceiverID:receiverId,
                text:text
                
            })
           
            io.to(receiverId).to(userid).emit("receiver_message",{newmessage})
        }
        catch(err)
        {
            console.log("room err:",err)
            socket.emit("message_error",{msg:"message not send"})
        }
    })

    socket.on('mark_read', async ({ senderId }) => {
  try {
    await messageModel.updateMany(
      { SenderID: senderId, ReceiverID: userid, isRead: false },
      { $set: { isRead: true } }
    )
  } catch (err) {
    console.error('mark_read error:', err)
  }
})

    online_user++

    io.emit("online_count",{online_user})
.
   
    socket.emit("welcome_bro",{
        text:"suwagat hai tumhara hamare app me",
         senderId:socket.id,
    })
   
  
    socket.on("typing",({receiverId})=>{
      
        io.to(receiverId).emit("user_typing",({senderid:userid}))
       
    })
    
    socket.on("stop_typing",({receiverId})=>{
        io.to(receiverId).emit("stop_typing",({senderId:userid}))
    })
    
    socket.on("disconnect",()=>{
      
        const socketUser=onlineusers.get(userid)
     
        if(socketUser)
        {
            socketUser.delete(socket.id);
           
            
            if(socketUser.size===0)
                {
                    onlineusers.delete(userid)
                }
            }
     
        online_user--
      io.emit("online_users", Array.from(onlineusers.keys()));
    })
})



server.listen(PORT,()=>{
    console.log("server listsening on port:",PORT)
})
