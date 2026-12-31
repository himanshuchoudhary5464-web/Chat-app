import React from 'react'
import { useState } from 'react'
import api from '../api/axios'

import { useRef } from 'react'
import { MessageSquare ,X } from 'lucide-react'
import SideBar from '../components/SideBar'
import ChatWindow from '../components/ChatWindow'
import { useEffect } from 'react'
import { useAuth } from '../context/auth.Context'

import { useSocket } from '../context/Socket.context'
const ChatPage = () => {
  const {user}=useAuth()
  const {socket}=useSocket()

    const [users, setuser] = useState([])

    const [selectedUser, setselectedUser] = useState(null)
    const [unreadCounts, setUnreadCounts] = useState({})
  const [toast, setToast] = useState(null)

  const selectedUserRef = useRef(null)
  const usersRef = useRef([])
  const toastTimerRef = useRef(null)

  selectedUserRef.current = selectedUser
  usersRef.current = users
  const myId = String(user?.id || user?._id || '')

   useEffect(() => {
    async function initChatData() {
      try {
        const [usersRes, unreadRes] = await Promise.all([
          api.get('/users'),
          api.get('/message/unread'),
        ])
        setuser(usersRes.data.allUsers || [])
        setUnreadCounts(unreadRes.data.unreadCounts || {})
      } catch (err) {
   
      }
    }
    initChatData()
  }, [])

  useEffect(() => {
    const totalUnread = Object.values(unreadCounts).reduce((sum, n) => sum + n, 0)
    document.title = totalUnread > 0 ? `(${totalUnread}) PingFlow` : 'PingFlow'
    return () => {
      document.title = 'PingFlow'
    }
  }, [unreadCounts])




  // 3. Global Live Notification Listener
  useEffect(() => {
    if (!socket) return

    const handleIncomingNotification = ({ newmessage }) => {
      const senderId = String(newmessage.SenderID)

      // Khud ka bheja hua message ignore karo
      if (senderId === myId) return

      const currentOpenId = selectedUserRef.current?._id
        ? String(selectedUserRef.current._id)
        : null

      // Case A: Isi bande ki chat abhi khuli hai -> DB mein read mark karo, badge mat badhao
      if (currentOpenId === senderId) {
        socket.emit('mark_read', { senderId })
        return
      }

      // Case B: Koi aur chat khuli hai ya koi chat nahi khuli -> Badge +1 & Toast dikhao
      setUnreadCounts((prev) => ({
        ...prev,
        [senderId]: (prev[senderId] || 0) + 1,
      }))

      const senderObj = usersRef.current.find((u) => String(u._id) === senderId)
      setToast({
        senderId,
        senderName: senderObj?.username || 'New Message',
        text: newmessage.text,
      })

      clearTimeout(toastTimerRef.current)
      toastTimerRef.current = setTimeout(() => setToast(null), 4000)
    }

    socket.on('receiver_message', handleIncomingNotification)
    return () => {
      socket.off('receiver_message', handleIncomingNotification)
      clearTimeout(toastTimerRef.current)
    }
  }, [socket, myId])


  const handleSelectUser = (targetUser) => {
    setselectedUser(targetUser)
    if (targetUser?._id) {
      setUnreadCounts((prev) => {
        if (!prev[targetUser._id]) return prev
        const updated = { ...prev }
        delete updated[targetUser._id]
        return updated
      })
    }
  }

  // Toast pe click karne par seedha us sender ki chat kholo
  const handleToastClick = () => {
    if (!toast) return
    const senderObj = users.find((u) => String(u._id) === toast.senderId)
    if (senderObj) {
      handleSelectUser(senderObj)
    }
    setToast(null)
  }

   
  return (
    <div className="h-screen w-full bg-slate-950 text-slate-100 flex overflow-hidden">
      {toast && (
        <div
          onClick={handleToastClick}
          className="fixed top-4 right-4 z-50 w-72 sm:w-80 rounded-2xl border border-emerald-500/40 bg-slate-900/95 backdrop-blur-md p-3.5 shadow-2xl flex items-start gap-3 cursor-pointer hover:border-emerald-400 transition"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-500 text-slate-950 font-bold text-sm flex items-center justify-center shrink-0">
            {toast.senderName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-emerald-400 truncate">
              {toast.senderName}
            </p>
            <p className="text-sm text-slate-200 truncate mt-0.5">{toast.text}</p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setToast(null)
            }}
            className="text-slate-500 hover:text-white p-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
     <div className={`${
          selectedUser ? 'hidden md:flex' : 'flex'
        } w-full md:w-80 lg:w-96 shrink-0 border-r border-slate-800/80 bg-slate-900/60 flex-col`}>

      <SideBar users={users} selectedUser={selectedUser} onselectUser={handleSelectUser} unreadCounts={unreadCounts}></SideBar>
     </div >
     
     <div className={`${
          selectedUser ? 'flex' : 'hidden md:flex'
        } flex-1 flex-col min-w-0 bg-slate-950`}>
      
      {selectedUser? 
      (<ChatWindow selectedUser={selectedUser} onBack={()=> setselectedUser(null)}></ChatWindow>)
      :
      (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
         <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-semibold text-white">
              Welcome to PingFlow
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-xs">
              Left sidebar se koi contact select karo aur real-time chat shuru karo.
            </p>
        </div>
      )
    }
    </div>
       
      
    </div>
  )
}

export default ChatPage
