import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Search, Filter, Hash, User, DollarSign, Clock, ChevronDown, CheckCircle2, Truck, XCircle, Activity, MoreHorizontal } from 'lucide-react'

const AdminOrderManagement = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders') 
      setOrders(response.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status?status=${newStatus}`)
      fetchOrders()
    } catch (err) {
      console.error(err)
    }
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'DELIVERED': return 'bg-emerald-50 text-emerald-600 border-emerald-100'
      case 'SHIPPED': return 'bg-blue-50 text-blue-600 border-blue-100'
      case 'CANCELLED': return 'bg-red-50 text-red-600 border-red-100'
      default: return 'bg-amber-50 text-amber-600 border-amber-100'
    }
  }

  const filteredOrders = orders.filter(o => 
    o.id.toString().includes(searchTerm) || 
    (o.user?.id || '').toString().includes(searchTerm)
  )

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
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-500 shadow-xl shadow-slate-200/50 border border-slate-100">
                 <ShoppingBag className="w-7 h-7" />
              </div>
              <div>
                 <h2 className="text-3xl font-display font-bold text-text-primary">Order Logistics</h2>
                 <p className="text-text-secondary text-sm">Monitor system fulfillment and manage order lifecycles</p>
              </div>
           </div>
           <div className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <Activity className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold text-text-secondary uppercase tracking-widest">System Active</span>
           </div>
        </div>

        {/* Global Search and Filters */}
        <div className="bg-white border border-slate-100 p-4 rounded-[2rem] shadow-xl shadow-slate-200/50 mb-10 flex flex-wrap items-center gap-4">
           <div className="flex-1 min-w-[300px] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                 type="text"
                 placeholder="Search by Order ID or Client UID..."
                 className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <button className="px-6 py-3 rounded-xl border border-slate-100 text-text-secondary font-bold text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors uppercase tracking-widest">
              <Filter className="w-4 h-4" /> Logistics Filters
           </button>
           <div className="h-8 w-px bg-slate-200 hidden md:block" />
           <p className="text-text-secondary text-xs font-bold uppercase tracking-widest px-4">
              {filteredOrders.length} Records Found
           </p>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100 text-text-secondary text-[10px] uppercase tracking-[0.2em] font-bold">
                <tr>
                  <th className="px-8 py-6">Transaction Ref</th>
                  <th className="px-8 py-6">Identity Profile</th>
                  <th className="px-8 py-6">Valuation</th>
                  <th className="px-8 py-6">Fulfillment State</th>
                  <th className="px-8 py-6 text-right">Directives</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                <AnimatePresence mode="popLayout">
                  {filteredOrders.map(order => (
                    <motion.tr 
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-slate-50/30 transition-colors group"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                              <Hash className="w-4 h-4" />
                           </div>
                           <span className="text-text-primary font-mono font-bold tracking-tight">SHP-{order.id.toString().padStart(6, '0')}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100">
                              <User className="w-4 h-4 text-slate-400" />
                           </div>
                           <div>
                              <p className="font-bold text-text-primary">UID-{order.user?.id || 'GUEST'}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Gold Tier Member</p>
                           </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-1 text-text-primary font-display font-extrabold text-lg">
                           <DollarSign className="w-4 h-4 text-slate-300" />
                           {order.totalAmount.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(order.status)}`}>
                          <Clock className="w-3 h-3" />
                          {order.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="relative group/select">
                             <select 
                               className="appearance-none bg-slate-50 border border-slate-100 rounded-xl pl-4 pr-10 py-2.5 text-[10px] font-extrabold text-text-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all uppercase tracking-widest cursor-pointer"
                               value={order.status}
                               onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                             >
                               <option value="PENDING">Pending Approval</option>
                               <option value="CONFIRMED">Confirmed</option>
                               <option value="SHIPPED">Dispatched</option>
                               <option value="DELIVERED">Delivered</option>
                               <option value="CANCELLED">Void Transaction</option>
                             </select>
                             <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none group-hover/select:text-primary transition-colors" />
                          </div>
                          <button className="p-2.5 bg-slate-50 text-slate-400 hover:text-text-primary rounded-xl transition-all">
                             <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {filteredOrders.length === 0 && (
            <div className="p-20 text-center">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                  <ShoppingBag className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-text-primary mb-2">System idle</h3>
               <p className="text-text-secondary">No logistics records match your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminOrderManagement
