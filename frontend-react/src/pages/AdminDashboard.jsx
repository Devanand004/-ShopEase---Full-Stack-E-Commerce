import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, ShoppingCart, Package, Users, DollarSign, ArrowUpRight, Plus, ExternalLink, Activity, ChevronRight, TicketPercent } from 'lucide-react'

const AdminDashboard = () => {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [p, o] = await Promise.all([
          api.get('/products'),
          api.get('/orders')
        ])
        const rev = o.data.reduce((sum, order) => sum + order.totalAmount, 0)
        setStats({
          products: p.data.length,
          orders: o.data.length,
          users: 2, 
          revenue: rev
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return (
    <div className="pt-32 flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4"
      />
    </div>
  )

  const cardStats = [
    { title: 'Total Revenue', value: `$${stats.revenue.toFixed(2)}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50', trend: '+12.5%' },
    { title: 'Active Orders', value: stats.orders, icon: ShoppingCart, color: 'text-blue-500', bg: 'bg-blue-50', trend: '+3 active' },
    { title: 'Catalog Items', value: stats.products, icon: Package, color: 'text-primary', bg: 'bg-primary/5', trend: 'Updated' },
    { title: 'Total Users', value: stats.users, icon: Users, color: 'text-purple-500', bg: 'bg-purple-50', trend: 'Verified' },
  ]

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-xl shadow-slate-200/50 border border-slate-100">
                 <LayoutDashboard className="w-7 h-7" />
              </div>
              <div>
                 <h2 className="text-3xl font-display font-bold text-text-primary">Operational Hub</h2>
                 <p className="text-text-secondary text-sm">Real-time store performance and management</p>
              </div>
           </div>
           <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center gap-2">
              <Plus className="w-5 h-5" /> Add New Product
           </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {cardStats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 group hover:border-primary/20 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                 <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                    <stat.icon className="w-6 h-6" />
                 </div>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">{stat.trend}</span>
              </div>
              <p className="text-text-secondary font-bold text-xs uppercase tracking-widest mb-1">{stat.title}</p>
              <p className="text-3xl font-display font-extrabold text-text-primary">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Recent Orders Section */}
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white border border-slate-100 p-10 rounded-[3rem] shadow-xl shadow-slate-200/50">
               <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-display font-bold text-text-primary flex items-center gap-3">
                     <Activity className="w-5 h-5 text-primary" /> Management Directives
                  </h3>
                  <Link to="/admin/orders" className="text-primary font-bold text-sm hover:underline flex items-center gap-1 group">
                    View all <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Link to="/admin/products" className="group bg-slate-50 p-8 rounded-[2.5rem] border border-transparent hover:border-primary/10 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all text-left">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-6 group-hover:scale-110 transition-transform">
                        <Package className="w-6 h-6" />
                     </div>
                     <h4 className="font-bold text-text-primary mb-2 text-lg">Product Catalog</h4>
                     <p className="text-xs text-text-secondary leading-relaxed mb-6">Manage inventory, descriptions, and dynamic pricing models.</p>
                     <p className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:underline">Enter Module <ArrowUpRight className="w-4 h-4" /></p>
                  </Link>

                  <Link to="/admin/orders" className="group bg-slate-50 p-8 rounded-[2.5rem] border border-transparent hover:border-blue-500/10 hover:bg-white hover:shadow-2xl hover:shadow-blue-500/5 transition-all text-left">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-500 shadow-sm mb-6 group-hover:scale-110 transition-transform">
                        <ShoppingCart className="w-6 h-6" />
                     </div>
                     <h4 className="font-bold text-text-primary mb-2 text-lg">Order Logistics</h4>
                     <p className="text-xs text-text-secondary leading-relaxed mb-6">Monitor processing status and coordinate global shipping.</p>
                     <p className="text-blue-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:underline">Enter Module <ArrowUpRight className="w-4 h-4" /></p>
                  </Link>

                  <Link to="/admin/coupons" className="group bg-slate-50 p-8 rounded-[2.5rem] border border-transparent hover:border-purple-500/10 hover:bg-white hover:shadow-2xl hover:shadow-purple-500/5 transition-all text-left">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-purple-500 shadow-sm mb-6 group-hover:scale-110 transition-transform">
                        <TicketPercent className="w-6 h-6" />
                     </div>
                     <h4 className="font-bold text-text-primary mb-2 text-lg">Promotions Center</h4>
                     <p className="text-xs text-text-secondary leading-relaxed mb-6">Configure discount strategies and loyalty incentives.</p>
                     <p className="text-purple-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:underline">Enter Module <ArrowUpRight className="w-4 h-4" /></p>
                  </Link>

                  <Link to="/admin/categories" className="group bg-slate-50 p-8 rounded-[2.5rem] border border-transparent hover:border-emerald-500/10 hover:bg-white hover:shadow-2xl hover:shadow-emerald-500/5 transition-all text-left">
                     <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm mb-6 group-hover:scale-110 transition-transform">
                        <ExternalLink className="w-6 h-6" />
                     </div>
                     <h4 className="font-bold text-text-primary mb-2 text-lg">Category Hierarchy</h4>
                     <p className="text-xs text-text-secondary leading-relaxed mb-6">Refine technological classification and taxonomies.</p>
                     <p className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:underline">Enter Module <ArrowUpRight className="w-4 h-4" /></p>
                  </Link>
               </div>
             </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl h-fit sticky top-28">
            <h3 className="text-xl font-display font-bold mb-10 pb-6 border-b border-white/10 flex items-center gap-3">
               <Activity className="w-5 h-5 text-primary-light" /> System pulse
            </h3>
            <div className="space-y-8">
              {[
                { type: 'order', msg: 'New order #SHP-124 authorized', time: '2 mins ago', color: 'bg-blue-500' },
                { type: 'product', msg: 'Catalog updated: VR Headset', time: '1 hour ago', color: 'bg-emerald-500' },
                { type: 'user', msg: 'User verification: adm@shop.com', time: '3 hours ago', color: 'bg-purple-500' },
                { type: 'system', msg: 'API throughput normalized', time: '5 hours ago', color: 'bg-slate-500' }
              ].map((act, i) => (
                <div key={i} className="flex gap-5 group cursor-default">
                  <div className={`w-1.5 h-12 ${act.color} rounded-full flex-shrink-0 group-hover:scale-y-110 transition-transform`} />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">{act.msg}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-white/5 rounded-3xl border border-white/5">
               <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Server Uptime</h4>
               <div className="flex items-end gap-1.5 h-12">
                  {[...Array(12)].map((_, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.random() * 100}%` }}
                      transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', delay: i * 0.1 }}
                      className="flex-1 bg-primary-light/40 rounded-t-sm"
                    />
                  ))}
               </div>
               <p className="text-center text-primary-light text-[10px] font-bold mt-4">99.98% OPS STABILITY</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
