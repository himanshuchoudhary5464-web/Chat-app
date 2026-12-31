import React from 'react'
import { useAuth } from '../context/auth.Context'


import {Navigate} from 'react-router'


const ProtectedRoute = ({children}) => {
    const {user,loading}=useAuth()
    if(loading) 
    {
        return <p> loading... ho raha hai</p>
        
    }
    if(!user)
    {
        return <Navigate to="/login" replace></Navigate>
    }
  return children
}

export default ProtectedRoute
