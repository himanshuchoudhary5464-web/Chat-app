import React from 'react'
import { useAuth } from '../context/auth.Context'
import { useSocket } from '../context/Socket.context'
import { Settings,  MessageSquare } from 'lucide-react'
import SettingsModal from './Setting'

import { useState } from 'react'
import { LogOut, Search} from 'lucide-react'
const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : '?')

const SideBar = ({users,selectedUser,onselectUser ,unreadCounts}) => {

  const {user,logout}=useAuth()
 const {onlineuser} =useSocket()
 const [search, setSearch] = useState('')
 const [isSettingsOpen, setIsSettingsOpen] = useState(false)
 const myName = user?.username || user?.name || 'User'
 const avatar=user.avatar|| ''


const filteredUsers = users.filter((u) =>
    u.username?.charAt(0).toUpperCase()
  )

  return (
    
      <div className="flex flex-col h-full">
        {/* headers */}
        <div className="px-4 h-16 shrink-0 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">

          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 font-bold flex items-center justify-center shrink-0"> 
            {avatar?<img
    src={user.avatar}
    alt={myName.username}
    className="w-10 h-10 rounded-full object-cover"
  />:getInitial(myName)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {myName}
            </p>
            <p  className="text-[11px] text-emerald-400 flex items-center gap-1">
              active now
            </p>
          </div>
          <button onClick={() => setIsSettingsOpen(true)}
          title="setting"
          className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"><Settings className="w-5 h-5" /></button>
          </div>
        </div>

        {/* searbar */}

        <div className="p-3 shrink-0"> 
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"></Search>
            <input type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 transition"  />

          </div>
        </div>

        {/* contact list */}

        <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
          {filteredUsers.lenght===0?( 
            <div className="text-center py-10 text-slate-500 text-sm flex flex-col items-center gap-2">
              <MessageSquare className="w-5 h-5 opacity-50"></MessageSquare>
              <p>No contacts found</p>
            </div>
          ):(filteredUsers.map((user)=>{
            const isOnline=onlineuser.includes(user._id)
            const isselected=selectedUser?._id===user._id
            return (
              <button key={user._id}
                type="button"
                onClick={() => onselectUser(user)}
                 className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition cursor-pointer ${
                  isselected
                    ? 'bg-emerald-500/15 border border-emerald-500/30'
                    : 'hover:bg-slate-800/60 border border-transparent'
                }`} >
                {/* online status dot */}
                <div className="relative shrink-0">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className="w-11 h-11 rounded-full object-cover border border-slate-700"
                    />
                  ) : (
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center font-semibold text-sm ${
                        isselected
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      {getInitial(user.username)}
                    </div>
                  )}
                  {isOnline&&(<span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-900"></span>)}

                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white truncate">
                    {user.username}
                  </p>
                  <p className={`text-xs truncate ${
                      isOnline ? 'text-emerald-400' : 'text-slate-500'
                    }`}>
                    {isOnline?"online":"offline"}
                  </p>
                </div>
                {(unreadCounts[user._id] || 0) > 0 && (
          <span className="min-w-5 h-5 px-1.5 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-bold flex items-center justify-center shrink-0">
            {unreadCounts[user._id] > 99 ? '99+' : unreadCounts[user._id]}
          </span>
    )}
              </button>
            )
          }))}

        </div>


    <SettingsModal
  isOpen={isSettingsOpen}
  onClose={() => setIsSettingsOpen(false)}
/>
   </div>
  )
}

export default SideBar
