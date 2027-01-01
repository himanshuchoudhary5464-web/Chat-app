import { parseCookie } from "cookie";
import jwt from "jsonwebtoken"


const SocketAuth=(socket,next)=>{

    
    try{
 
        const cookieHeader=socket.handshake.headers.cookie
        // const cookieHeader=socket.handshake.cookieHeader
        if(!cookieHeader)
        {
          console.error("SocketAuth: no cookies sent")
            return next(new Error("unauthroized user:no  cookies sent"))
        }

        const cookies=parseCookie(cookieHeader)
     
        const token=cookies.token
       

        if(!token)
        {
console.error("SocketAuth: no token in cookies")
            return next(new Error("unauthorized user:no cookie sent"))
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRET)
     

        
        
        socket.userId=decoded.id
        next()
    }
    catch(err)
    {
     console.error("SocketAuth error:", err.message)
        next(new Error("unauthroized: invalid or token not available" ))
        

    }
}
export default SocketAuth