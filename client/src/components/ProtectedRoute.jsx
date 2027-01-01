import React from 'react'
import { useAuth } from '../context/auth.Context'


import {Navigate} from 'react-router'


const ProtectedRoute = ({children}) => {
    const {user,loading}=useAuth()
   if (loading) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 border-4 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
      <p className="text-slate-400 text-sm tracking-wide">PingFlow </p>
    </div>
  )
}
    if(!user)
    {
        return <Navigate to="/login" replace></Navigate>
    }
  return children
}

export default ProtectedRoute
