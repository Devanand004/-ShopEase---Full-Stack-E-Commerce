import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import api from '../services/api'
import { clearCart } from '../redux/store'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, CheckCircle, ArrowRight, ShieldCheck, MapPin, Truck, ChevronLeft, Lock } from 'lucide-react'

const Checkout = () => {
  const { items } = useSelector(state => state.cart)
  const [placing, setPlacing] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const handlePlaceOrder = async () => {
    setPlacing(true)
    try {
      await api.post('/orders')
      dispatch(clearCart())
      navigate('/orders')
    } catch (err) {
      console.error(err)
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-10 group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-wider">Review Bag</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Checkout Section */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-100 p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-text-primary">Shipping Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Full Name</label>
                  <input placeholder="Jane Doe" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Email Address</label>
                  <input placeholder="jane@example.com" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Full Address</label>
                  <input placeholder="123 tech street, silicon valley" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">City</label>
                  <input placeholder="San Francisco" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Postal Code</label>
                  <input placeholder="94103" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white border border-slate-100 p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-text-primary">Payment Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <button className="flex flex-col items-center bg-white border-2 border-primary p-6 rounded-3xl shadow-lg shadow-primary/5 transition-all text-left group">
                  <div className="flex justify-between w-full mb-4">
                     <CreditCard className="w-8 h-8 text-primary" />
                     <CheckCircle className="w-5 h-5 text-primary fill-primary/10" />
                  </div>
                  <span className="w-full font-bold text-text-primary">Credit Card</span>
                  <span className="w-full text-xs text-text-secondary italic">Visa, Mastercard, Amex</span>
                </button>
                <button className="flex flex-col items-center bg-slate-50 border-2 border-transparent p-6 rounded-3xl opacity-60 cursor-not-allowed group">
                  <div className="flex justify-between w-full mb-4">
                     <Lock className="w-8 h-8 text-slate-400" />
                  </div>
                  <span className="w-full font-bold text-slate-400">PayPal / Cryptos</span>
                  <span className="w-full text-xs text-slate-400">Coming soon...</span>
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Card Number</label>
                  <div className="relative">
                    <input placeholder="**** **** **** ****" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                    <CreditCard className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">Expiry Date</label>
                      <input placeholder="MM/YY" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">CVV Code</label>
                      <input placeholder="***" type="password" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" />
                   </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sticky Summary */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl text-white h-fit sticky top-28"
            >
              <h3 className="text-xl font-display font-bold mb-8 border-b border-white/10 pb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-8 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm gap-4">
                    <div className="flex gap-3">
                       <span className="text-slate-500 font-bold">{item.quantity}x</span>
                       <span className="text-slate-200 line-clamp-1">{item.product.name}</span>
                    </div>
                    <span className="text-slate-200 font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-10 border-t border-white/10 pt-8">
                <div className="flex justify-between items-center text-slate-400 text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 text-sm">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 text-sm">
                  <span>Shipping</span>
                  <span className="text-secondary font-bold">FREE</span>
                </div>
                <div className="pt-6 flex justify-between items-center">
                  <span className="text-lg font-bold">Total Pay</span>
                  <span className="text-3xl font-display font-extrabold text-primary-light">${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={placing}
                className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 flex items-center justify-center gap-3 group disabled:opacity-50"
              >
                {placing ? 'Authorizing...' : (
                  <>
                    Complete Payment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 mt-8 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SSL Encrypted Transaction</span>
              </div>
            </motion.div>

            <div className="bg-white border border-slate-100 p-8 rounded-[2rem] shadow-xl shadow-slate-200/50">
               <div className="flex items-center gap-4 text-text-primary">
                  <Truck className="w-6 h-6 text-primary" />
                  <div>
                     <h4 className="font-bold text-sm">Priority Delivery</h4>
                     <p className="text-xs text-text-secondary">Expected: Tomorrow, 24th March</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
