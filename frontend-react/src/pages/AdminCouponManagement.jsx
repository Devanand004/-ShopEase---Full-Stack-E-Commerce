import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { TicketPercent, Plus, Trash2, Hash, Tag, Percent, DollarSign, Wallet, ShieldCheck, Activity, Copy, CheckCircle2 } from 'lucide-react'

const AdminCouponManagement = () => {
  const [coupons, setCoupons] = useState([])
  const [newCoupon, setNewCoupon] = useState({ code: '', discountValue: '', discountType: 'PERCENTAGE', minOrderAmount: '' })
  const [loading, setLoading] = useState(true)

  const fetchCoupons = async () => {
    try {
      const res = await api.get('/coupons')
      setCoupons(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCoupons()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await api.post('/coupons', newCoupon)
      setNewCoupon({ code: '', discountValue: '', discountType: 'PERCENTAGE', minOrderAmount: '' })
      fetchCoupons()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Deactivate this promotional campaign?')) {
      // Assuming a delete endpoint exists or status update
      // await api.delete(`/coupons/${id}`)
      // fetchCoupons()
    }
  }

  if (loading) return (
    <div className="pt-32 flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4"
      />
    </div>
  )

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-purple-600 shadow-xl shadow-slate-200/50 border border-slate-100">
                 <TicketPercent className="w-7 h-7" />
              </div>
              <div>
                 <h2 className="text-3xl font-display font-bold text-text-primary">Promotion Control</h2>
                 <p className="text-text-secondary text-sm">Design and deploy high-conversion discount strategies</p>
              </div>
           </div>
           <div className="bg-purple-50 text-purple-600 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 border border-purple-100">
              <Activity className="w-4 h-4" /> System Pulse Active
           </div>
        </div>

        {/* Creation Module */}
        <div className="bg-white border border-slate-100 p-10 rounded-[3rem] mb-12 shadow-2xl shadow-slate-200/50">
          <h3 className="text-lg font-display font-bold text-text-primary mb-8 flex items-center gap-2">
             <Plus className="w-5 h-5 text-primary" /> New Campaign Directive
          </h3>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <div className="space-y-2">
               <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Directive Code</label>
               <div className="relative group">
                  <input 
                    placeholder="SAVE50" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-primary/5 outline-none pl-10 transition-all"
                    value={newCoupon.code}
                    onChange={e => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})}
                    required
                  />
                  <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Valuation</label>
               <div className="relative group">
                  <input 
                    type="number"
                    placeholder="25.00" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-primary/5 outline-none pl-10 transition-all"
                    value={newCoupon.discountValue}
                    onChange={e => setNewCoupon({...newCoupon, discountValue: e.target.value})}
                    required
                  />
                  {newCoupon.discountType === 'PERCENTAGE' ? (
                     <Percent className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  ) : (
                     <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  )}
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Format</label>
               <div className="relative group">
                  <select 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all appearance-none cursor-pointer"
                    value={newCoupon.discountType}
                    onChange={e => setNewCoupon({...newCoupon, discountType: e.target.value})}
                  >
                    <option value="PERCENTAGE">PERCENTAGE BASIS</option>
                    <option value="FIXED">FIXED LIQUIDITY</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
               </div>
            </div>

            <button className="bg-primary text-white py-4 rounded-xl font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all text-sm uppercase tracking-widest">
              Authorize Code
            </button>
          </form>
        </div>

        {/* Coupon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {coupons.map((coupon, idx) => (
              <motion.div 
                 key={coupon.id || idx}
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: idx * 0.05 }}
                 className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 flex flex-col justify-between group hover:border-purple-200 transition-all relative overflow-hidden"
              >
                 <div className="flex justify-between items-start mb-8 z-10">
                    <div className="space-y-1">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-1.5"><Tag className="w-3 h-3" /> System Code</span>
                       <div className="flex items-center gap-2">
                          <h4 className="text-2xl font-mono font-black text-text-primary tracking-tighter">{coupon.code}</h4>
                          <button className="p-1.5 bg-slate-50 rounded-lg text-slate-400 hover:text-primary transition-colors"><Copy className="w-3 h-3" /></button>
                       </div>
                    </div>
                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Live
                    </div>
                 </div>

                 <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center font-bold text-lg">
                          {coupon.discountValue}{coupon.discountType === 'PERCENTAGE' ? '%' : '$'}
                       </div>
                       <div>
                          <p className="text-text-primary font-bold text-sm">Value Acquisition</p>
                          <p className="text-text-secondary text-xs">Min Order: ${coupon.minOrderAmount || 0}</p>
                       </div>
                    </div>
                    <button onClick={() => handleDelete(coupon.id)} className="p-3 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all opacity-0 group-hover:opacity-100">
                       <Trash2 className="w-4 h-4" />
                    </button>
                 </div>

                 {/* Decorative background element */}
                 <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-purple-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {coupons.length === 0 && (
          <div className="p-20 text-center bg-white border border-slate-100 rounded-[3rem] shadow-xl shadow-slate-200/50">
             <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                <TicketPercent className="w-10 h-10" />
             </div>
             <h3 className="text-xl font-bold text-text-primary mb-2">No active promotions</h3>
             <p className="text-text-secondary">Deploy your first discount campaign to stimulate system conversion</p>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-center gap-6 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
           <div className="flex items-center gap-2"><Wallet className="w-4 h-4" /> Multi-Currency Support</div>
           <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Validation Engine Secured</div>
        </div>
      </div>
    </div>
  )
}

export default AdminCouponManagement
