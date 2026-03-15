import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Clock, CheckCircle2, Truck, XCircle, ChevronRight, Hash, Calendar, DollarSign } from 'lucide-react'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders')
        setOrders(response.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const getStatusConfig = (status) => {
    switch (status) {
      case 'DELIVERED': return { icon: CheckCircle2, class: 'bg-emerald-50 text-emerald-600 border-emerald-100', text: 'Delivered' }
      case 'SHIPPED': return { icon: Truck, class: 'bg-blue-50 text-blue-600 border-blue-100', text: 'Shipped' }
      case 'CANCELLED': return { icon: XCircle, class: 'bg-red-50 text-red-600 border-red-100', text: 'Cancelled' }
      default: return { icon: Clock, class: 'bg-amber-50 text-amber-600 border-amber-100', text: 'Processing' }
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
    <div className="pt-24 min-h-screen bg-slate-50/50">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold text-text-primary">Order History</h2>
            <p className="text-text-secondary text-sm">Track and manage your premium purchases</p>
          </div>
        </div>
        
        {orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 p-20 rounded-[2.5rem] text-center shadow-xl shadow-slate-200/50"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
               <Package className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-2">No orders found</h3>
            <p className="text-text-secondary mb-10 max-w-sm mx-auto">You haven't placed any orders yet. Start exploring our premium collection.</p>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {orders.map((order, idx) => {
              const status = getStatusConfig(order.status)
              return (
                <motion.div 
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-200/50 group hover:shadow-2xl transition-all"
                >
                  <div className="bg-slate-50/50 px-8 py-6 border-b border-slate-100 flex flex-wrap gap-8 justify-between items-center">
                    <div className="flex items-center gap-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                          <Hash className="w-3 h-3" /> Order Reference
                        </div>
                        <p className="text-text-primary font-mono font-bold">SHP-{order.id.toString().padStart(6, '0')}</p>
                      </div>
                      <div className="h-10 w-px bg-slate-200" />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                          <Calendar className="w-3 h-3" /> Purchase Date
                        </div>
                        <p className="text-text-primary font-bold">{new Date(order.orderDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-bold text-xs uppercase tracking-wider ${status.class}`}>
                        <status.icon className="w-4 h-4" />
                        {status.text}
                      </div>
                      <div className="space-y-1 text-right">
                        <div className="flex items-center justify-end gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                          <DollarSign className="w-3 h-3" /> Grand Total
                        </div>
                        <p className="text-2xl font-display font-extrabold text-text-primary">${order.totalAmount.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="space-y-6">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between items-center group/item">
                          <div className="flex gap-6 items-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 p-2">
                              <img src={item.product.imageUrl || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-contain group-hover/item:scale-110 transition-transform" />
                            </div>
                            <div>
                              <p className="text-text-primary font-bold group-hover/item:text-primary transition-colors">{item.product.name}</p>
                              <p className="text-text-secondary text-sm font-medium">Quantity: {item.quantity} · ${item.price.toFixed(2)} each</p>
                            </div>
                          </div>
                          <div className="text-right">
                             <p className="text-text-primary font-extrabold">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-slate-100 flex justify-end">
                       <button className="flex items-center gap-2 text-primary font-bold text-sm hover:underline group/btn">
                          View Invoice Details <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
