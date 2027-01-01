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
console.log("io tak to aa gai req")
let online_user=0;
const onlineusers=new Map()
io.use(SocketAuth)

io.on("connection",(socket)=>{
    // console.log(socket)
    const userid=socket.userId

    console.log(`valid user connected userid:${userid} and socketID:${socket.id}`)
    socket.join(userid)

    if(!onlineusers.has(userid))
    {
        onlineusers.set(userid,new Set())
    }
    onlineusers.get(userid).add(socket.id)
    const userarray=Array.from(onlineusers.keys())
    console.log("online user array:",userarray)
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
            console.log("msg bej raaahu:",newmessage)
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
    console.log("online user:",online_user)
   
    io.emit("online_count",{online_user})
    console.log("user connected:",socket.id)
   
    socket.emit("welcome_bro",{
        text:"suwagat hai tumhara hamare app me",
         senderId:socket.id,
    })
   
    // socket.on("send_message",(data)=>{
    //     console.log(`message from ${socket.id}`,data.text)
        

    //     io.emit("message_received",{
    //         id:Date.now()+Math.random(),
    //         senderId:socket.id,
    //         text:data.text,
    //         time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),
    //         Greeting:"namaste ji"
    //     })
        

    // })
    socket.on("typing",({receiverId})=>{
        console.log("typing chala from server:",receiverId)
        io.to(receiverId).emit("user_typing",({senderid:userid}))
       
    })
    
    socket.on("stop_typing",({receiverId})=>{
        io.to(receiverId).emit("stop_typing",({senderId:userid}))
    })
    
    socket.on("disconnect",()=>{
        console.log("onlineuser:",onlineusers)
        const socketUser=onlineusers.get(userid)
        console.log("socketUser:",socketUser)
        console.log("socket.id:",socket.id)
        
        if(socketUser)
        {
            socketUser.delete(socket.id);
            console.log("socketUser after delete:",socketUser)
            
            if(socketUser.size===0)
                {
                    onlineusers.delete(userid)
                }
            }
            console.log("socketUser after delete size:",socketUser)
        console.log("user disconnectd ho gya hai:",socket.id)
        online_user--
      io.emit("online_users", Array.from(onlineusers.keys()));
    })
})
console.log(online_user)


server.listen(PORT,()=>{
    console.log("server listsening on port:",PORT)
})
