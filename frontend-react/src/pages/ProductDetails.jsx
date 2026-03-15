import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useDispatch, useSelector } from 'react-redux'
import { setCart } from '../redux/store'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RefreshCcw, Star, ChevronLeft, Minus, Plus } from 'lucide-react'

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const { isAuthenticated } = useSelector(state => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`)
        setProduct(response.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleAddToCart = async () => {
    if (!isAuthenticated) return navigate('/login')
    setAdding(true)
    try {
      await api.post('/cart/add', { productId: id, quantity })
      const cartResponse = await api.get('/cart')
      dispatch(setCart(cartResponse.data))
    } catch (err) {
      console.error(err)
    } finally {
      setAdding(false)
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

  if (!product) return <div className="text-center pt-32 text-red-500 font-bold">Product not found</div>

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumbs */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-8 group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-wider">Back to Catalog</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 aspect-square shadow-inner">
              <img 
                src={product.imageUrl || 'https://via.placeholder.com/800'} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="inline-flex items-center gap-2 bg-primary/5 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 w-fit">
              {product.category?.name || 'Technology'}
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-display font-extrabold text-text-primary mb-4 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-text-secondary text-sm font-medium">(4.8 / 5.0 based on 120 reviews)</span>
            </div>

            <p className="text-text-secondary text-lg mb-10 leading-relaxed border-l-4 border-slate-100 pl-6">
              {product.description}
            </p>

            <div className="flex items-end gap-4 mb-10">
              <span className="text-4xl lg:text-5xl font-display font-extrabold text-text-primary">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-slate-400 line-through text-lg mb-1.5">${(product.price * 1.25).toFixed(2)}</span>
              <span className="bg-secondary text-white px-2 py-1 rounded-lg text-xs font-bold mb-2">SAVE 20%</span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-6 mb-10">
              <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center gap-4 border border-slate-200">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 bg-white rounded-xl shadow-sm hover:text-primary transition-colors disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-lg min-w-[20px] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2.5 bg-white rounded-xl shadow-sm hover:text-primary transition-colors disabled:opacity-50"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm font-bold text-slate-400">
                {product.stock > 0 ? (
                  <span className="text-secondary">● {product.stock} items in stock</span>
                ) : (
                  <span className="text-red-500">● Out of stock</span>
                )}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-12">
              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0 || adding}
                className="flex-1 bg-primary text-white py-5 rounded-[2rem] font-bold text-lg shadow-2xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {adding ? 'Securing Item...' : (
                  <>
                    <ShoppingCart className="w-6 h-6" /> Add to Cart
                  </>
                )}
              </button>
              <button className="p-5 bg-slate-50 hover:bg-red-50 hover:text-red-500 rounded-[2rem] border border-slate-100 transition-all text-slate-400">
                <Heart className="w-6 h-6" />
              </button>
              <button className="p-5 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-[2rem] border border-slate-100 transition-all text-slate-400">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Shipping Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-10">
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                <Truck className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold text-sm text-text-primary">Free Express Shipping</h4>
                  <p className="text-xs text-text-secondary">Expected delivery within 48 hours.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                <ShieldCheck className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold text-sm text-text-primary">2-Year Warranty</h4>
                  <p className="text-xs text-text-secondary">Comprehensive protection for artifacts.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section Expansion - Optional if structure permits */}
      </div>
    </div>
  )
}

export default ProductDetails
