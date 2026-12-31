import React from 'react'
import { Link } from 'react-router'
import { MessageSquare, Zap, ShieldCheck, Radio, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/auth.Context'
import { useRef } from 'react'



const LandingPage = () => {
    const { user } = useAuth()

    const featuresRef=useRef()

    const scroolTofeature=()=>{
       featuresRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
    return (
        <div className='bg-amber-100 text-3xl font-bold text-gray-500'>
            welcome to ladnign page
            <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" >
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20">
                            <MessageSquare className="w-5 h-5" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-white">
                            Ping<span className="text-emerald-400">Flow</span>
                        </span>
                    </Link>


                    <nav className="flex items-center gap-3 sm:gap-5">
                        <button type="button"
              onClick={scroolTofeature}
              className="hidden sm:inline-block text-sm text-slate-400 hover:text-white transition cursor-pointer">features</button>

                      {user ? (
              <Link
                to="/chats"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition"
              >
                Open Chat
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition shadow-lg shadow-emerald-500/20"
                >
                  Get Started
                </Link>
              </>
            )}
 
                    </nav>

                </div>
            </header>

            {/* hero */}

            <main>
                <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center mb">

              
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        Real-Time messaging
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-500 leading-tight">
                       Fast, private chats built for{' '}
                       <span className="text-emerald-400">real time</span>
                    </h1>
                  
                    <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
Instant 1-on-1 messaging, live typing indicators, multi-tab online presence,
              and persistent chat history — powered by Socket.io and HTTP-only JWT security.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold transition shadow-lg shadow-emerald-500/20" to={user? '/chats':'register'}>{user? "Go to chats":"Get started"}
                        <ArrowRight className='w-4 h-4'></ArrowRight>
                        </Link>
                        {!user && (
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-500 text-black-200 font-medium transition"
                >
                  I have an account
                </Link>
              )}
                    </div>
                </div>


                {/* demo cards*/}

                <div className='card-contianer border w-[70%] border-slate-800 rounded-2xl  bg-slate-900/70 p-4 shadow-2xl'>
                      <div className='flex items-center justify-between pb-3 border-b border-slate-800'>
                        <div className='flex items-center gap-3'>
                            <div className="relative w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center" >
                                R
                                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-900"></span>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-white">rahul</p>
                                <p className='text-sm text-emerald-400'>online</p>
                            </div>
                        <span className='text-5xl text-emerald-400' >Live preview</span>
                        </div>
                    </div >
                    {/* chats */}
                    {/* sned */}
                    <div className=" space-y-3 text-sm">
                        <div className="flex justify-start mt-2.5"> 
                            <div className="bg-slate-800 text-slate-200 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[80%]">
                                <p>aur bhai kaise hai</p>
                                <span className="block text-[10px] text-slate-400 text-right mt-1">10:32</span>
                            </div>
                        </div>
                 
                    {/* repaly */}
                    <div className="flex justify-end">
                        <div className="bg-emerald-600 text-white px-3.5 py-2 rounded-2xl rounded-tr-sm max-w-[80%]">
                            <p>badiya hu bhai</p>
                            <span className="block text-[10px] text-emerald-100/80 text-right mt-1">10:33</span>
                        </div>
                    </div>

                    <div className='flex justify-start '>
                        <div className="bg-slate-800/70 text-slate-400 italic px-3.5 py-1.5 rounded-full text-xs">
                            rahul is typing...
                        </div>
                    </div>
                       </div>

                </div>

                 </section>

                {/* feature sec */}
                 <section ref={featuresRef} className='border-t border-slate-800/80 bg-green-400 py-16 sm:py-20'>


                    <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
              Under the Hood
            </h2>
            <p className="mt-2 text-gray-400-100 text-center text-sm sm:text-base">
              Built cleanly from scratch without clutter.
            </p>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/60">
                <Zap className="w-6 h-6 text-emerald-400 mb-4" />
                <h3 className="font-semibold text-white">Instant 1-on-1 Rooms</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Messages save to MongoDB and push directly to personal user rooms across open tabs.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/60">
                <Radio className="w-6 h-6 text-emerald-400 mb-4" />
                <h3 className="font-semibold text-white">Live Presence & Typing</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Accurate multi-tab online tracking and real-time typing status without polling.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/60">
                <ShieldCheck className="w-6 h-6 text-emerald-400 mb-4" />
                <h3 className="font-semibold text-white">Cookie-Verified Sockets</h3>
                <p className="mt-2 text-sm text-slate-400">
                  HTTP-only JWT cookies verified directly on WebSocket handshake before joining rooms.
                </p>
              </div>
            </div>
          </div>
        </section>
        <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 flex justify-around items-center">
        <div className='flex'>Contact:<span><b>himanshuchoudhary5464@gmail.com</b></span></div>
       <div>
        
         PingFlow — Built with MERN & Socket.io
        <p>made with ❤️ and ☕</p>
        </div>
        <p>love you guys</p>

      </footer>



               
          


                
                 
                 </main>

        </div>
    )
}

export default LandingPage
