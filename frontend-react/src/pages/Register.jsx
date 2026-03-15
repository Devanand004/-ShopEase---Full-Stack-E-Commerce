import React, { useState } from 'react'
import api from '../services/api'
import { useDispatch } from 'react-redux'
import { login } from '../redux/store'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { UserPlus, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react'

const Register = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await api.post('/auth/register', formData)
      dispatch(login(response.data))
      navigate('/')
    } catch (err) {
      setError('Registration failed. This email might already be registered.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 relative flex items-center justify-center px-6 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl z-10 py-12"
      >
        <div className="bg-white/80 backdrop-blur-3xl border border-white p-12 rounded-[3.5rem] shadow-2xl shadow-slate-200/50">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-secondary/20 mb-6 font-bold">
              <UserPlus className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-display font-extrabold text-text-primary mb-2">Create Account</h2>
            <p className="text-text-secondary">Join ShopEase for an exclusive tech shopping experience</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl mb-8 text-sm font-medium flex items-center gap-3"
            >
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">First Name</label>
                <div className="relative group">
                  <input 
                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                    placeholder="Jane"
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    required
                  />
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Last Name</label>
                <input 
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                  placeholder="Doe"
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <input 
                  type="email"
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                  placeholder="jane@example.com"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative group">
                <input 
                  type="password"
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                  placeholder="••••••••"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 flex items-center justify-center gap-3 disabled:opacity-50 mt-6 group"
            >
              {loading ? 'Creating Account...' : (
                <>
                  Register Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-text-secondary mt-10 text-center text-sm font-medium">
            Already a member? <Link to="/login" className="text-primary hover:underline font-bold">Log In</Link>
          </p>

          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>Encrypted Data Protection</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
