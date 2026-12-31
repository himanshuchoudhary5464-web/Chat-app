import React, { useEffect, useState } from 'react'
import { X, User, Palette, LogOut, Camera, Check } from 'lucide-react'
import { useAuth } from '../context/auth.Context.jsx'
import api from '../api/axios.js'
import { useRef } from 'react'

const SettingsModal = ({ isOpen, onClose }) => {
  const { user, setuser, logout } = useAuth()
  

  const [activeTab, setActiveTab] = useState('profile')
  const [username, setUsername] = useState(user?.username || '')
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState({ type: '', text: '' })

  const [uploading, setUploading] = useState(false)
const fileInputRef = useRef(null)

  // Modal khulne par fresh username sync karo aur purane messages clear karo
  useEffect(() => {
    if (isOpen) {
      setUsername(user?.username || '')
      
      setStatus({ type: '', text: '' })
    }

  }, [ isOpen])

  

  // Escape key se modal close karne ke liye
  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const currentName = user?.username || 'User'
  const hasChanged = username.trim() && username.trim() !== currentName


  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!hasChanged) return

    setSaving(true)
    setStatus({ type: '', text: '' })

    try {
    
      const res = await api.patch("/profile", {
        username: username.trim(),
      })
      setuser(res.data.user)
   
      setStatus({ type: 'success', text: 'Username updated successfully' })
    } catch (err) {
     
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Could not update profile',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleAvatarChange = async (e) => {
  const file = e.target.files?.[0]
  if (!file) return

  if (file.size > 2 * 1024 * 1024) {
    alert('Image 2MB se chhoti honi chahiye')
    return
  }

  const formData = new FormData()
  formData.append('avatar', file) // key name exact 'avatar' (Multer se match)

  try {
    setUploading(true)
    const res = await api.patch('/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    setuser(res.data.user)
  } catch (err) {
 
    alert('Upload failed')
  } finally {
    setUploading(false)
    e.target.value = '' // same file dubara select karne ke liye reset
  }
}
const handleRemoveAvatar = async () => {
  try {
    setUploading(true)
    const res = await api.delete('/users/avatar')
    setuser(res.data.user)
  } catch (err) {
   
  } finally {
    setUploading(false)
  }
}

  const handleLogout = async () => {
    onClose()
    await logout()
  }
  


  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      {/* Modal Box (stopPropagation taaki andar click karne pe modal band na ho) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden flex flex-col sm:flex-row // controllers/user.controller.js
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id
    const { username } = req.body

    if (!username || !username.trim()) {
      return res.status(400).json({ message: 'Username cannot be empty' })
    }

    const trimmedName = username.trim()
    if (trimmedName.length < 2 || trimmedName.length > 30) {
      return res.status(400).json({ message: 'Username must be 2–30 characters' })
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { username: trimmedName },
      { new: true }
    ).select('-password')

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Same exact shape return karo jo /me aur /login bhejte hain
    return res.status(200).json({
      message: 'Profile updated',
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        avatar: updatedUser.avatar || '',
      },
    })
  } catch (err) {
   
    return res.status(500).json({ message: 'Failed to update profile' })
  }
}"
      >
        {/* Left Navigation Column */}
        <aside className="w-full sm:w-52 shrink-0 border-b sm:border-b-0 sm:border-r border-slate-800 bg-slate-950/60 p-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between px-2 pb-3 sm:pb-4">
              <h2 className="text-sm font-semibold text-white tracking-wide">
                Settings
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="sm:hidden p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex sm:flex-col gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                  activeTab === 'profile'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <User className="w-4 h-4" />
                Profile
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('appearance')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                  activeTab === 'appearance'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Palette className="w-4 h-4" />
                Appearance
              </button>
            </nav>
          </div>

          {/* Bottom Logout Button */}
          <div className="pt-3 mt-3 border-t border-slate-800/80">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </aside>

        {/* Right Content Column */}
        <section className="flex-1 p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
            <h3 className="text-base font-semibold text-white">
              {activeTab === 'profile' ? 'Profile Information' : 'Appearance'}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="hidden sm:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <div className="pt-5 space-y-6">
              {/* Avatar Block (Multer + ImageKit ready slot) */}
             <div className="flex items-center gap-4">
  {/* Avatar Circle */}
  {user?.avatar ? (
    <img
      src={user.avatar}
      alt={user.username}
      className="w-16 h-16 rounded-full object-cover border border-slate-700 shrink-0"
    />
  ) : (
    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 text-xl font-bold flex items-center justify-center shrink-0">
      {user?.username?.charAt(0).toUpperCase()}
    </div>
  )}

  {/* Hidden File Input */}
  <input
    type="file"
    accept="image/*"
    ref={fileInputRef}
    onChange={handleAvatarChange}
    className="hidden"
  />

  {/* Buttons */}
  <div className="flex items-center gap-2">
    <button
      type="button"
      disabled={uploading}
      onClick={() => fileInputRef.current?.click()}
      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
    >
      {uploading ? 'Uploading...' : 'Change Photo'}
    </button>

    {user?.avatar && (
      <button
        type="button"
        disabled={uploading}
        onClick={handleRemoveAvatar}
        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-300 text-xs font-medium transition cursor-pointer disabled:opacity-50"
      >
        Remove
      </button>
    )}
  </div>
</div>

              {/* Edit Username Form */}
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) =>   { setStatus({ type: '', text: '' })
                     setUsername(e.target.value)}}
                    placeholder="Enter username"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/50 border border-slate-800/70 text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>

              
                {status.text && (
                  
                  <p
                  className={`text-xs px-3 py-2 rounded-lg border ${
                    
                      status.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    }`}
                  >
                    {status.text}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!hasChanged || saving}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold text-sm transition cursor-pointer disabled:cursor-not-allowed"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: APPEARANCE */}
          {activeTab === 'appearance' && (
            <div className="pt-5 space-y-4">
              <p className="text-xs text-slate-400">
                Choose how PingFlow looks on your device.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {/* Active Dark Card */}
                <div className="p-3.5 rounded-xl border-2 border-emerald-500 bg-slate-950 relative">
                  <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                  <div className="h-12 rounded-lg bg-slate-900 border border-slate-800 mb-2.5 flex items-center px-2 gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="h-2 w-12 rounded bg-slate-700" />
                  </div>
                  <p className="text-sm font-medium text-white">Dark Slate</p>
                  <p className="text-[11px] text-emerald-400">Active</p>
                </div>

                {/* Future Light Card */}
                <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/40 opacity-60 cursor-not-allowed">
                  <div className="h-12 rounded-lg bg-slate-200 mb-2.5 flex items-center px-2 gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="h-2 w-12 rounded bg-slate-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-300">Light Mode</p>
                  <p className="text-[11px] text-slate-500">Coming soon</p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default SettingsModal