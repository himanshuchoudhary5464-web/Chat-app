import { createContext } from "react";
import { useAuth}  from './auth.Context.jsx'
import { socket } from "../socket.js";
import { useContext ,useState,useEffect} from "react";



const SocketContext=createContext(null)

const SocketProvider=({children})=>{
    const {user}=useAuth()
    
    const [onlineuser, setonlineuser] = useState([])

    useEffect(() => {
    
        if(!user)
            {
                if(socket.connected) socket.disconnect()
                setonlineuser([])
                return 
            }
            const handleOnlineUser=(ids)=> {
              
                setonlineuser(ids)
            }
            socket.on("online_users",handleOnlineUser)
            if(!socket.connected)
                {
                    socket.connect()
                }
                return()=>{
                    socket.off("online_users",handleOnlineUser)
                }
            }, [user])
            
            
            return (
<SocketContext.Provider value={{socket,onlineuser,}}>
    {children}
</SocketContext.Provider>
    
)
        }

 export default SocketProvider

 export const useSocket=()=> useContext(SocketContext)