import React, { useRef, useState } from 'react'
import { useAuth } from '../context/auth.Context'
import { useSocket } from '../context/Socket.context'
import { ArrowLeft, Send } from 'lucide-react'
import { useEffect } from 'react'
import api from '../api/axios'

const ChatWindow = ({selectedUser,onBack}) => {
  const {user}=useAuth()
  const {socket,onlineuser}=useSocket()



  const [message, setmessage] = useState([])

  const [text, settext] = useState('')
  const [isTyping, setisTyping]=useState(false)
  const typingtimeoutref=useRef(null)
  const bottomRef = useRef(null)
  const isSelectedOnline=onlineuser?.includes(selectedUser?._id)
  const myId = user?.id || user?._id

  useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
}, [message, isTyping])

  useEffect(() => {

    setisTyping(false)
    const getselectedUser=async function () {
    try{

        
        const response=await api.get(`/message/${selectedUser._id}`)
      
        setmessage(response.data.allmessage)
      }

      catch(err)
      {
        console.log(err)
      }
    }
    getselectedUser()
    
    
    
    const handleReeive=({newmessage})=>{
   
      const belongsHere =
      newmessage.SenderID === selectedUser._id ||
      newmessage.ReceiverID === selectedUser._id;

      if(belongsHere)
        {
          setmessage((prev)=>{
            return [...prev,newmessage]
          })
        }
      }
      
   
      
      const handleTyping=({senderid})=>{
        

        
        if(senderid===selectedUser._id)
          {
          
            setisTyping(true)
          }
        }
        const handleStopTyping=({senderId})=>{
          
          
          if(senderId===selectedUser._id)
            {
              setisTyping(false)
            }
          }
          
          
          socket.on("receiver_message",handleReeive)
          socket.on("user_typing",handleTyping)
          socket.on("stop_typing",handleStopTyping)
          
          
          
          
          return()=>{
            socket.off("receiver_message",handleReeive)
            socket.off("user_typing",handleTyping)
            
            socket.off("stop_typing",handleStopTyping)
            clearTimeout(typingtimeoutref.current)
          }
        }, [selectedUser._id,socket])
      
      const handleChange=(e)=>{
        settext(e.target.value)
        
        socket.emit("typing",{receiverId:selectedUser._id})
       
        
        clearTimeout(typingtimeoutref.current)
        
        typingtimeoutref.current=setTimeout(() => {
          socket.emit("stop_typing",{receiverId:selectedUser._id})
        }, 1500);
      }
      
      const handleSend=(e)=>{
        e.preventDefault()
        if(!text.trim())
      
        {
          return 
        }
      
        socket.emit("send_message",{
          receiverId:selectedUser._id,
          text:text.trim()
        })

        socket.emit("stop_typing",{
          receiverId:selectedUser._id
        })
        settext('')
    }
    const formatTime = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}
  return (

    <div className="flex flex-col h-full">

      <div className="h-16 px-4 shrink-0 border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-sm flex items-center gap-3">
        <button type="button"
          onClick={onBack}
          className="md:hidden p-1.5 -ml-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition" >
          <ArrowLeft className="w-5 h-5"></ArrowLeft>
        </button>

        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold flex items-center justify-center">
            {selectedUser.username?.charAt(0).toUpperCase()}
          </div>
          {isSelectedOnline&&(<span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900">round dot</span>)}
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white truncate">
            {selectedUser.username}
          </h3>
          <p className="text-xs"> {isTyping?(<span className="text-emerald-400 font-medium animate-pulse">typing...</span>):isSelectedOnline?(<span className="text-emerald-400">online</span>):(<span className="text-slate-500">offline</span>)}</p>
        </div>


</div>
        {/* message area  */}
       <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-3 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-size-[20px_20px]">
        {message.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <p className="text-xs text-slate-400 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-full">
              Say hi to {selectedUser.username} to start the conversation
            </p>
          </div>
        ) : (
          message.map((m) => {
            const isMe = m.SenderID === myId
            return (
              <div
                key={m._id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[78%] sm:max-w-[65%] px-3.5 py-2 rounded-2xl shadow-sm ${
                    isMe
                      ? 'bg-emerald-600 text-white rounded-tr-sm'
                      : 'bg-slate-800/95 text-slate-100 border border-slate-700/60 rounded-tl-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed wrap-break-word whitespace-pre-wrap">
                    {m.text}
                  </p>
                  <span
                    className={`block text-[10px] mt-1 text-right ${
                      isMe ? 'text-emerald-100/80' : 'text-slate-400'
                    }`}
                  >
                    {formatTime(m.createdAt)}
                  </span>
                </div>
              </div>
            )
          })
        )}

        {/* Typing Bubble */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-800/80 border border-slate-700/50 text-slate-400 italic px-3.5 py-1.5 rounded-2xl rounded-tl-sm text-xs">
              {selectedUser.username} is typing...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      
      </div>
        <form
        onSubmit={handleSend}
        className="p-3 sm:p-4 shrink-0 border-t border-slate-800/80 bg-slate-900/60 mb-10 " 
      >
        <div className="flex items-center gap-2.5 max-w-4xl mx-auto ">
          <input
            type="text"
            value={text}
            onChange={handleChange}
            placeholder={`Message ${selectedUser.username}...`}
            className="flex-1 px-4 py-2.5 rounded-full bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/70 transition"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="w-10 h-10 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 flex items-center justify-center transition shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>


{/* pluse loader */}

{/* <div class="flex animate-pulse space-x-4">
  <div class="h-10 w-10 rounded-full bg-gray-200"></div>
  <div class="flex-1 space-y-3 py-1">
    <div class="h-2 rounded bg-gray-200"></div>
    <div class="h-2 w-2/3 rounded bg-gray-200"></div>
  </div>
</div> */}




    </div>
  )
}

export default ChatWindow
