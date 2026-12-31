import { parseCookie } from "cookie";
import jwt from "jsonwebtoken"


const SocketAuth=(socket,next)=>{

    
    try{
 
        const cookieHeader=socket.handshake.headers.cookie
        // const cookieHeader=socket.handshake.cookieHeader
        if(!cookieHeader)
        {
           
            return next(new Error("unauthroized user:no  cookies sent"))
        }

        const cookies=parseCookie(cookieHeader)
     
        const token=cookies.token
       

        if(!token)
        {

            return next(new Error("unauthorized user:no cookie sent"))
        }

        const decoded=jwt.verify(token,"cecdfa16703148ecad11e731b59fc18a933573714e5bb50e2894d283e87828f206042445")
     

        
        
        socket.userId=decoded.id
        next()
    }
    catch(err)
    {
     
        next(new Error("unauthroized: invalid or token not available" ))
        

    }
}
export default SocketAuth