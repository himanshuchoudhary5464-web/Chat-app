import React from 'react'
import { useAuth } from '../context/auth.Context';
import { FileAxis3D, MessageSquare } from 'lucide-react'
import { Navigate ,useNavigate,Link } from 'react-router';
import { useState,useEffect } from 'react';


const Register = () => {
const { register } = useAuth();
  // const navigate = useNavigate();
// 

  const [username, setusername] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false)

  const navigate=useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setPassword(true)
    try {
    const response = await register(username,email, password);

      setusername(response.data.user.username);
   
      
      navigate("/chats")
    } catch (err) {
      
      setError(err.response?.data?.message || "Register failed | USERNAME OR EMAIL ALREADY EXISTS");
    }
    finally{
      
      setSubmitting(false)
    }
  };
   if(user)
    {
      return <Navigate to="/chats" replace ></Navigate>
    }

  return (
   <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-7 sm:p-8 shadow-2xl">
     
     
     
     
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950">
            <MessageSquare className="w-4 h-4" />
          </div>
          <span className="font-bold text-white">
            Ping<span className="text-emerald-400">Flow</span>
          </span>
        </Link>

        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-slate-400">Start chatting in seconds.</p>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setusername(e.target.value)
                setError("")
              }
              }
              
              placeholder="himanshu"
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-semibold text-sm transition cursor-pointer"
          >
            {submitting ? <>
      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      <span>Creating account...</span>
    </>: 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-400 hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
export default Register
