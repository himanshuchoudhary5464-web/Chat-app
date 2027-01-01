import { Children } from "react";
import { createContext } from "react";
import api from "../api/axios.js";
import { useContext ,useState} from "react"

import { useEffect } from "react";

const AuthContext=createContext(null)

const AuthProvider=({children})=>{

    const [user, setuser] = useState(null)


    const [loading, setloading] = useState(true)

    useEffect(() => {

        const checkAuth= async()=>{
            try{
                const res=await api.get("/auth/me")
                console.log(res.data)
                setuser(res.data.user|| res.data)
            }
            catch(err)
            {

                setuser(null)
            }
            finally{
                setloading(false)
            }
        }
        checkAuth()
    }, [])
    const login=async (email,password)=>{
        
        const responce=await api.post("/auth/login",{email,password})
   
        setuser(responce.data.user)
    }

    const register =async (username,email,password)=>{
     
        try{

            const response = await api.post("auth/register",{username,email,password})
         
            setuser(response.data.user)
            return response
        }catch(err)
        {
            setuser(null)
            throw err
        }
    }

    const logout= async ()=>{
        await api.post("/auth/logout")
        setuser(null)
    }

    return (

        <AuthContext.Provider value={{user,setuser, loading,login,register,logout}}>

            {children}
        </AuthContext.Provider>


    )
}

export default AuthProvider
export const useAuth=()=>{
   return  useContext(AuthContext)
}
