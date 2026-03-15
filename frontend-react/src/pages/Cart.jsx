import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import api from '../services/api'
import { setCart } from '../redux/store'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, ShieldCheck, Truck } from 'lucide-react'

const Cart = () => {
  const { items } = useSelector(state => state.cart)
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await api.get('/cart')
        dispatch(setCart(response.data))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchCart()
  }, [dispatch])

  const handleUpdateQuantity = async (productId, currentQty, delta) => {
    const newQty = currentQty + delta
    if (newQty < 1) return
    try {
      await api.put('/cart/update', { productId, quantity: newQty })
      const response = await api.get('/cart')
      dispatch(setCart(response.data))
    } catch (err) {
      console.error(err)
    }
  }

  const handleRemove = async (productId) => {
    try {
      await api.delete(`/cart/remove/${productId}`)
      const response = await api.get('/cart')
      dispatch(setCart(response.data))
    } catch (err) {
      console.error(err)
    }
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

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
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold text-text-primary">Shopping Bag</h2>
            <p className="text-text-secondary text-sm">{items.length} items waiting for you</p>
          </div>
        </div>
        
        {items.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 p-20 rounded-[2.5rem] text-center shadow-xl shadow-slate-200/50"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
               <ShoppingBag className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-2">Bag is looking light</h3>
            <p className="text-text-secondary mb-10 max-w-sm mx-auto">Your shopping cart is currently empty. Explore our catalog and find something special.</p>
            <Link to="/products" className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40">
              Browse Catalog <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map(item => (
                  <motion.div 
                    key={item.id} 
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white border border-slate-100 p-6 rounded-[2rem] flex flex-col sm:flex-row gap-8 items-center shadow-xl shadow-slate-200/50 group"
                  >
                    <div className="w-32 h-32 bg-slate-50 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-100">
                      <img 
                        src={item.product.imageUrl || 'https://via.placeholder.com/150'} 
                        alt={item.product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{item.product.category?.name || 'Gear'}</p>
                      <h3 className="text-lg font-bold text-text-primary mb-2">{item.product.name}</h3>
                      <p className="text-2xl font-display font-extrabold text-primary">${item.product.price.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="bg-slate-50 p-1.5 rounded-2xl flex items-center gap-4 border border-slate-100">
                        <button 
                          onClick={() => handleUpdateQuantity(item.product.id, item.quantity, -1)}
                          className="p-2 bg-white rounded-xl shadow-sm hover:text-primary transition-colors disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-text-primary w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => handleUpdateQuantity(item.product.id, item.quantity, 1)}
                          className="p-2 bg-white rounded-xl shadow-sm hover:text-primary transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => handleRemove(item.product.id)}
                        className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-sm"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Shopping Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
                 <div className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-3xl flex items-center gap-4">
                    <ShieldCheck className="w-8 h-8 text-emerald-500" />
                    <div>
                       <h4 className="font-bold text-emerald-900 text-sm">Secure Checkout</h4>
                       <p className="text-xs text-emerald-600/80">Your data is always protected.</p>
                    </div>
                 </div>
                 <div className="bg-blue-50/50 border border-blue-100 p-6 rounded-3xl flex items-center gap-4">
                    <Truck className="w-8 h-8 text-blue-500" />
                    <div>
                       <h4 className="font-bold text-blue-900 text-sm">Fast Delivery</h4>
                       <p className="text-xs text-blue-600/80">Orders arrive in 2 business days.</p>
                    </div>
                 </div>
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-100 p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/80 h-fit sticky top-28">
                <h3 className="text-xl font-display font-bold text-text-primary mb-8 border-b border-slate-100 pb-6">Summary</h3>
                
                <div className="space-y-4 mb-10">
                  <div className="flex justify-between items-center text-text-secondary">
                    <span className="text-sm">Subtotal</span>
                    <span className="text-lg font-bold text-text-primary">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-text-secondary">
                    <span className="text-sm">Estimated Tax (10%)</span>
                    <span className="text-lg font-bold text-text-primary">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Shipping</span>
                    <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1 rounded-full">Free</span>
                  </div>
                  <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-lg font-bold text-text-primary">Total Amount</span>
                    <span className="text-3xl font-display font-extrabold text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  Checkout Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-[10px] text-text-secondary text-center mt-6 uppercase tracking-widest font-bold">
                  Accepting all major credit cards
                </p>
              </div>

              {/* Newsletter Small */}
              <div className="bg-slate-900 p-8 rounded-[2rem] text-white">
                 <h4 className="font-bold mb-2">Get 10% Off</h4>
                 <p className="text-xs text-slate-400 mb-6">Sign up for our newsletter to receive your discount coupon.</p>
                 <div className="flex gap-2">
                    <input type="text" placeholder="Email" className="flex-1 bg-white/10 border-none rounded-xl px-4 py-2 text-xs" />
                    <button className="bg-primary px-4 py-2 rounded-xl text-xs font-bold">Join</button>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
