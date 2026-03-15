import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import api from '../services/api'

const Profile = () => {
  const { user } = useSelector(state => state.auth)
  const [profileData, setProfileData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile')
        setProfileData(response.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [])

  if (loading) return <div className="text-center pt-32 text-slate-400">Loading profile...</div>

  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto pb-12">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20"></div>
        
        <div className="relative z-1 flex flex-col items-center">
          <div className="w-32 h-32 bg-slate-800 rounded-full border-4 border-slate-900 shadow-xl mb-6 flex items-center justify-center text-5xl">
            👤
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">{user?.firstName} {user?.lastName}</h2>
          <p className="text-blue-400 font-medium mb-8">{user?.role}</p>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-2">Email Address</p>
              <p className="text-white text-lg font-medium">{user?.email}</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-2">Account Type</p>
              <p className="text-white text-lg font-medium">{user?.role === 'ADMIN' ? 'Administrator' : 'Standard Customer'}</p>
            </div>
          </div>

          <div className="w-full mt-10 space-y-4">
             <h3 className="text-xl font-bold text-white mb-4">Security Settings</h3>
             <button className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-xl font-bold transition-all border border-slate-700 text-left px-8 flex justify-between items-center">
                <span>Change Password</span>
                <span>→</span>
             </button>
             <button className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-xl font-bold transition-all border border-slate-700 text-left px-8 flex justify-between items-center text-red-400">
                <span>Delete Account</span>
                <span>⚠️</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
