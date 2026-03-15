import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/store'
import { ShoppingCart, User, Search, Menu, X, LogOut, Package, Heart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth)
  const { items } = useSelector(state => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
            <Package className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold text-text-primary tracking-tight">
            Shop<span className="text-primary">Ease</span>
          </span>
        </Link>

        {/* Global Search - Tablet/Desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-10 relative">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-slate-100 border-none rounded-2xl px-5 py-2.5 pl-12 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3">
          <Link to="/products" className="hidden lg:block text-sm font-medium text-text-secondary hover:text-primary transition-colors mr-4">
            Catalog
          </Link>
          
          <Link to="/cart" className="relative p-2.5 bg-slate-100 hover:bg-primary hover:text-white rounded-2xl transition-all group">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white"
              >
                {itemCount}
              </motion.span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 ml-2">
              <Link to="/profile" className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all">
                <User className="w-5 h-5 text-text-primary" />
              </Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin" className="hidden sm:block px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors">
                  Admin
                </Link>
              )}
              <button 
                onClick={handleLogout}
                className="p-2.5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="ml-4 px-6 py-2.5 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
            >
              Sign In
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 bg-slate-100 rounded-2xl ml-2"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 space-y-4">
              <Link 
                to="/products" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-text-primary"
              >
                Catalog
              </Link>
              <Link 
                to="/orders" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-text-primary"
              >
                Order History
              </Link>
              <div className="pt-4">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-slate-100 border-none rounded-2xl px-5 py-3 text-sm"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
